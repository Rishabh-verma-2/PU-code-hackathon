const Order = require("../../models/farmer/Order");
const Listing = require("../../models/farmer/Listing");

// Get orders received by the farmer (Seller)
exports.getIncomingOrders = async (req, res) => {
    try {
        const orders = await Order.find({ seller: req.user.id })
            .populate("buyer", "name location mobileNumber")
            .populate("listing", "images")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        console.error("Get orders error:", error);
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

// Update Order Status (Accept, Reject, In Transit, etc.)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ["Accepted", "Rejected", "In Transit", "Completed"];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid status update" });
        }

        let order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        // Verify seller ownership
        if (order.seller.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: "Not authorized to update this order" });
        }

        order.status = status;
        await order.save();

        // Potential: If order is completed, maybe update Listing status to 'sold' if it was a single item listing?
        // Or decrement quantity. This is future logic.

        res.status(200).json({
            success: true,
            data: order,
            message: `Order marked as ${status}`
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

// Get single order details
exports.getOrderDetails = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate("buyer", "name location mobileNumber email")
            .populate("listing");

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        if (order.seller.toString() !== req.user.id && order.buyer.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: "Not authorized to view this order" });
        }

        res.status(200).json({
            success: true,
            data: order
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};
