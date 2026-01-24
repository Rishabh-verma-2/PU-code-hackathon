const Subscription = require("../models/Subscription");
const User = require("../models/User");

// Helper to calculate end date
const calculateEndDate = (startDate, cycle) => {
    const date = new Date(startDate);
    if (cycle === 'monthly') {
        date.setMonth(date.getMonth() + 1);
    } else {
        date.setFullYear(date.getFullYear() + 1);
    }
    return date;
};

// Create New Subscription
exports.createSubscription = async (req, res) => {
    try {
        const { plan, billingCycle, amount } = req.body;
        const userId = req.user.id;

        // 1. Check if active subscription exists
        const existing = await Subscription.findOne({
            user: userId,
            status: 'active',
            endDate: { $gt: new Date() }
        });

        if (existing) {
            // Logic for upgrade/downgrade could go here. For now, just error.
            // Or maybe we cancel the old one and start new?
            // Let's assume we cancel the old one for simplicty or just return message
            // return res.status(400).json({ success: false, message: "You already have an active subscription." });

            // Auto-cancel previous for demo purposes
            existing.status = 'cancelled';
            await existing.save();
        }

        // 2. Mock Payment
        const paymentId = `PAY_${Date.now()}_${Math.random().toString(36).substring(7)}`;

        // 3. Create Subscription
        const startDate = new Date();
        const endDate = calculateEndDate(startDate, billingCycle);

        const subscription = new Subscription({
            user: userId,
            plan,
            billingCycle,
            amount,
            startDate,
            endDate,
            paymentId,
            status: 'active'
        });

        await subscription.save();

        res.status(201).json({
            success: true,
            message: `Successfully subscribed to ${plan} plan!`,
            subscription
        });

    } catch (error) {
        console.error("Create Subscription Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Get My Current Subscription
exports.getMySubscription = async (req, res) => {
    try {
        const userId = req.user.id;

        const subscription = await Subscription.findOne({
            user: userId,
            status: 'active',
            endDate: { $gt: new Date() }
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            subscription
        });
    } catch (error) {
        console.error("Get Subscription Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Cancel Subscription
exports.cancelSubscription = async (req, res) => {
    try {
        const userId = req.user.id;
        const subscription = await Subscription.findOne({
            user: userId,
            status: 'active'
        });

        if (!subscription) {
            return res.status(404).json({ success: false, message: "No active subscription found" });
        }

        subscription.status = 'cancelled';
        await subscription.save();

        res.status(200).json({
            success: true,
            message: "Subscription cancelled successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
