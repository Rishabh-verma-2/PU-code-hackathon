const Order = require("../../models/farmer/Order");
const Listing = require("../../models/farmer/Listing");
const { createNotification } = require("../../controllers/notificationController");

// Create a new order (Buy Now)
exports.createOrder = async (req, res) => {
    try {
        const { items, address, paymentMethod, totalAmount } = req.body;
        const buyerId = req.user.id;

        // Note: Currently handling single item "Buy Now". 
        // For cart checkout with multiple sellers, we would need to create multiple orders.
        // Assuming 'items' is an array, but for Buy Now it usually has 1 item.

        const createdOrders = [];

        for (const item of items) {
            // 1. Verify Listing
            const listing = await Listing.findById(item.id || item._id); // Handle both naming conventions
            if (!listing) {
                return res.status(404).json({ success: false, message: `Listing not found for ${item.name}` });
            }

            // 2. Check Availability (Optional: strict check)
            // if (listing.quantity < item.quantity) { ... }

            // 3. Create Order
            const newOrder = new Order({
                buyer: buyerId,
                seller: listing.farmer,
                listing: listing._id,
                commodityName: listing.commodity,
                variety: listing.variety,
                quantity: item.quantity,
                pricePerUnit: listing.pricePerUnit,

                // Costs
                totalAmount: item.quantity * listing.pricePerUnit,
                platformFee: item.platformFee || 0,
                transportCost: item.transportCost || 0,
                taxes: item.taxes || 0,
                payableAmount: item.payableAmount || (item.quantity * listing.pricePerUnit),

                // Delivery
                deliveryAddress: typeof address === 'string' ? address : `${address.address}, ${address.phone}`,
                deliveryDate: item.deliveryDate,
                transportOption: item.transportOption || "Platform Transport",
                deliveryType: item.transportOption === "Self Pickup" ? "Self Pickup" : "Platform Transport",

                paymentMethod: paymentMethod,
                paymentStatus: "Pending",
                status: "New", // Initially New (Locked)
                isLocked: true,
                lockExpiresAt: Date.now() + 15 * 60 * 1000 // 15 mins
            });

            await newOrder.save();
            createdOrders.push(newOrder);

            // Notify Farmer
            await createNotification(
                listing.farmer,
                "ORDER_PLACED",
                `New Order Received! Quantity: ${item.quantity} Quintal of ${listing.commodity}`,
                newOrder._id
            );
        }

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            orderId: createdOrders[0]._id, // Return ID for redirection
            orders: createdOrders
        });

    } catch (error) {
        console.error("Create Order Error:", error);
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

// Confirm Order (After Payment)
exports.confirmOrder = async (req, res) => {
    try {
        const orderId = req.params.id;
        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        // Check if locked time expired (Optional logic: if expired, check if stock still exists)
        if (order.paymentStatus === 'Paid') {
            return res.status(400).json({ success: false, message: "Order already confirmed" });
        }

        // 1. Update Payment Status
        order.paymentStatus = 'Paid';
        order.status = 'New'; // Officially confirmed as New order
        order.isLocked = false; // Release lock flag as now it's permanent
        await order.save();

        // 2. Reduce Stock
        const listing = await Listing.findById(order.listing);
        if (listing) {
            listing.quantity = Math.max(0, listing.quantity - order.quantity);
            if (listing.quantity === 0) {
                listing.status = 'sold';
            }
            await listing.save();
        }

        res.status(200).json({
            success: true,
            message: "Order confirmed and stock updated",
            order
        });

    } catch (error) {
        console.error("Confirm Order Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Get My Orders (Buyer)
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ buyer: req.user.id })
            .populate("seller", "name mobileNumber") // Populate farmer details
            .populate("listing", "images")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });
    } catch (error) {
        console.error("Get My Orders Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Get Single Order (Buyer)
exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate("seller", "name mobileNumber isVerified")
            .populate("listing");

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        // Ensure ownership
        if (order.buyer.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: "Not authorized" });
        }

        res.status(200).json({
            success: true,
            order
        });
    } catch (error) {
        console.error("Get Order Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
