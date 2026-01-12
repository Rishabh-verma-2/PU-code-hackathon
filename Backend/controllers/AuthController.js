const axios = require('axios');
const Otp = require("../models/Otp");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");




// Generate a random 6-digit OTP
const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP
exports.sendOtp = async (req, res) => {
    try {
        const { mobileNumber } = req.body;

        if (!mobileNumber) {
            return res.status(400).json({ message: "Mobile number is required" });
        }

        // Development Backdoor: Bypass SMS and DB for specific number
        if (mobileNumber === '1234567890') {
            return res.status(200).json({
                message: "OTP sent successfully (DEV BACKDOOR)",
                sessionId: "dev-session-id"
            });
        }

        // 2factor.in works best with 10 digit numbers for Indian routes.
        // We strip +91 or 91 if present to ensure reliable delivery and API behavior.
        let cleanNumber = mobileNumber.replace(/[^0-9]/g, '');  

        if (cleanNumber.length > 10 && (cleanNumber.startsWith('91'))) {
            cleanNumber = cleanNumber.slice(-10);
        }

        // DEVELOPMENT MODE: Skip actual SMS if configured
        let otp;
        if (process.env.SKIP_OTP_SMS === 'true') {
            otp = '123456'; // Default Dev OTP
            console.log(`[DEV MODE] Skipping SMS for ${mobileNumber}. Using OTP: ${otp}`);
        } else {
            otp = generateOtp();
        }

        // Save or update OTP in database
        await Otp.findOneAndUpdate(
            { mobileNumber },
            { mobileNumber, otp, expiresAt: new Date(Date.now() + 10 * 60 * 1000) }, // 10 minutes expiry
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );

        if (process.env.SKIP_OTP_SMS === 'true') {
            return res.status(200).json({
                message: "OTP sent successfully (DEV MODE)",
                sessionId: "dev-session-id"
            });
        }

        // Send OTP via 2factor.in
        console.log(`Sending OTP to ${mobileNumber} via 2factor.in...`);
        const token = process.env.TWO_FACTOR_TOKEN;

        if (!token) {
            console.error("Missing TWO_FACTOR_TOKEN");
            return res.status(500).json({ message: "Server misconfiguration: Missing SMS API Token" });
        }

        const url = `https://2factor.in/API/V1/${token}/SMS/${cleanNumber}/${otp}`;
        const response = await axios.get(url);

        console.log("2factor API Result:", response.data);

        if (response.data.Status === 'Success') {
            console.log(`OTP sent to ${mobileNumber} via 2factor.`);
            return res.status(200).json({
                message: "OTP sent successfully",
                sessionId: response.data.Details
            });
        } else {
            console.error("2factor Error:", response.data);
            return res.status(500).json({ message: "Failed to send OTP via SMS provider." });
        }

    } catch (error) {
        console.error("Error sending OTP:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

// Verify OTP
exports.verifyOtp = async (req, res) => {
    try {
        const { mobileNumber, otp } = req.body;

        if (!mobileNumber || !otp) {
            return res.status(400).json({ message: "Mobile number and OTP are required" });
        }

        // Development Backdoor: Bypass DB for specific number and OTP
        if (mobileNumber === '1234567890' && otp === '123456') {
            const token = jwt.sign(
                { userId: "dev_user_id_123", role: "farmer" },
                process.env.JWT_SECRET || "your-secret-key",
                { expiresIn: "7d" }
            );

            return res.status(200).json({
                message: "Login successful (DEV BACKDOOR)",
                token,
                user: {
                    _id: "dev_user_id_123",
                    name: "Developer",
                    role: "farmer",
                    mobileNumber: "1234567890",
                    email: "dev@local.com"
                },
                isNewUser: false
            });
        }

        // Verify OTP - LOCAL CHECK
        // Find the OTP record
        const otpRecord = await Otp.findOne({ mobileNumber, otp });

        if (!otpRecord) {
            return res.status(400).json({ message: "Invalid OTP or expired" });
        }

        // Check verification (can be removed if relying on database expiry, but good double check)
        if (otpRecord.expiresAt < new Date()) {
            return res.status(400).json({ message: "OTP has expired" });
        }


        // OTP is valid. Now check if user exists.
        const user = await User.findOne({ mobileNumber });

        if (user) {
            // User exists, generate token and login
            const token = jwt.sign(
                { userId: user._id, role: user.role },
                process.env.JWT_SECRET || "your-secret-key",
                { expiresIn: "7d" }
            );

            // Optional: Delete OTP after successful use
            await Otp.deleteOne({ _id: otpRecord._id });

            return res.status(200).json({
                message: "Login successful",
                token,
                user,
                isNewUser: false
            });
        } else {
            // User does not exist, prompt for registration
            // We verify the OTP was correct, so we can allow registration.
            // Client should now call registration endpoint.
            return res.status(200).json({
                message: "OTP verified. User not found, please register.",
                isNewUser: true
            });
        }

    } catch (error) {
        console.error("Error verifying OTP:", error);
        // Special handling if the SDK throws for invalid OTP
        if (error.message && (error.message.includes('Invalid') || error.message.includes('expired'))) {
            return res.status(400).json({ message: "Invalid OTP or expired" });
        }
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

// Register User
exports.register = async (req, res) => {
    try {
        const { name, role, mobileNumber, email, password, farmLocation, crops, companyName } = req.body;

        // Basic validation
        if (!name || !role || !mobileNumber || !password) {
            return res.status(400).json({ message: "Name, role, mobile number, and password are required" });
        }

        // Check if user already exists
        let existingUser = await User.findOne({ $or: [{ mobileNumber }, { email }] });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this mobile number or email" });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        const newUser = new User({
            name,
            role,
            mobileNumber,
            email,
            password: hashedPassword,
            farmLocation,
            crops,
            companyName,
            isVerified: role === 'farmer' // Auto-verify farmers for now, or based on requirement
        });

        await newUser.save();

        // Generate Token
        const token = jwt.sign(
            { userId: newUser._id, role: newUser.role },
            process.env.JWT_SECRET || "your-secret-key",
            { expiresIn: "7d" }
        );

        return res.status(201).json({
            message: "User registered successfully",
            token,
            user: {
                _id: newUser._id,
                name: newUser.name,
                role: newUser.role,
                mobileNumber: newUser.mobileNumber,
                email: newUser.email
            }
        });

    } catch (error) {
        console.error("Error in registration:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

// Login with Password
exports.login = async (req, res) => {
    try {
        // identifier can be email or mobileNumber
        const { identifier, password } = req.body;

        if (!identifier || !password) {
            return res.status(400).json({ message: "Mobile/Email and password are required" });
        }

        // Find user by email or mobile number
        const user = await User.findOne({
            $or: [{ mobileNumber: identifier }, { email: identifier }]
        }).select("+password"); // Explicitly select password

        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Generate Token
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET || "your-secret-key",
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                _id: user._id,
                name: user.name,
                role: user.role,
                mobileNumber: user.mobileNumber,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Error in login:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};
