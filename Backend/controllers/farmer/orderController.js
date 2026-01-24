const Order = require("../../models/farmer/Order");
const Listing = require("../../models/farmer/Listing");
const { createNotification } = require("../../controllers/notificationController");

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
        const { status, logisticsDetails } = req.body;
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

        // Save logistics details if provided (for In Transit)
        if (status === "In Transit" && logisticsDetails) {
            order.logisticsDetails = {
                driverName: logisticsDetails.driver,
                driverContact: logisticsDetails.contact,
                vehicleNumber: logisticsDetails.vehicle,
                dispatchedAt: new Date()
            };
        }

        await order.save();

        // Notify Buyer
        let msg = `Your order for ${order.commodityName} has been ${status}`;
        let type = "SYSTEM";
        if (status === "Accepted") {
            msg = `Your order for ${order.commodityName} is accepted and ready to ship`;
            type = "ORDER_ACCEPTED";
        } else if (status === "Rejected") {
            msg = `Update: Your order for ${order.commodityName} was Rejected.`;
            type = "ORDER_REJECTED";
        } else if (status === "In Transit") {
            msg = `Your order for ${order.commodityName} is now In Transit!`;
            type = "ORDER_SHIPPED";
        } else if (status === "Completed") {
            msg = `Order Delivered! Your order for ${order.commodityName} is Completed.`;
            type = "ORDER_COMPLETED";
        }

        await createNotification(
            order.buyer,
            type,
            msg,
            order._id
        );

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
