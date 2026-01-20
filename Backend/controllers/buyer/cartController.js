const Cart = require("../../models/Cart");
const Listing = require("../../models/farmer/Listing");

// Get User Cart
exports.getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user.id })
            .populate({
                path: 'items.listing',
                select: 'commodity variety pricePerUnit unit images farmer',
                populate: { path: 'farmer', select: 'name' }
            });

        if (!cart) {
            cart = await Cart.create({ user: req.user.id, items: [] });
        }

        // Filter out items where listing is null (deleted listings)
        if (cart.items.some(item => item.listing === null)) {
            cart.items = cart.items.filter(item => item.listing !== null);
            await cart.save();
        }

        res.status(200).json({ success: true, data: cart });
    } catch (error) {
        console.error("Get Cart Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Add Item to Cart
exports.addToCart = async (req, res) => {
    try {
        const { listingId, quantity } = req.body;

        if (!listingId || !quantity) {
            return res.status(400).json({ success: false, message: "Listing ID and quantity are required" });
        }

        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            cart = await Cart.create({ user: req.user.id, items: [] });
        }

        // Check availability
        const listing = await Listing.findById(listingId);
        if (!listing) {
            return res.status(404).json({ success: false, message: "Listing not found" });
        }

        // Check if item exists in cart
        const itemIndex = cart.items.findIndex(item => item.listing.toString() === listingId);

        if (itemIndex > -1) {
            // Update quantity
            cart.items[itemIndex].quantity += Number(quantity);
        } else {
            // Add new item
            cart.items.push({ listing: listingId, quantity: Number(quantity) });
        }

        await cart.save();

        // Return full cart to update UI
        const updatedCart = await Cart.findById(cart._id).populate('items.listing');

        res.status(200).json({ success: true, message: "Added to cart", data: updatedCart });
    } catch (error) {
        console.error("Add to Cart Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Remove Item from Cart
exports.removeFromCart = async (req, res) => {
    try {
        const { itemId } = req.params;

        const cart = await Cart.findOne({ user: req.user.id });
        if (!cart) {
            return res.status(404).json({ success: false, message: "Cart not found" });
        }

        cart.items = cart.items.filter(item => item._id.toString() !== itemId);
        await cart.save();

        res.status(200).json({ success: true, message: "Item removed", data: cart });
    } catch (error) {
        console.error("Remove Cart Item Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Clear Cart
exports.clearCart = async (req, res) => {
    try {
        await Cart.findOneAndDelete({ user: req.user.id });
        res.status(200).json({ success: true, message: "Cart cleared" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
