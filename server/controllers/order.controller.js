import Order from "../models/order.model.js";

// Create new order
export const createOrder = async (req, res) => {
     try {
          const {
               userId,
               items,
               totalPoints,
               deliverySlot,
               address,
               notes,
               deliveryFee,
               processingFee,
          } = req.body;

          const newOrder = await Order.create({
               user: userId,
               items,
               totalPoints,
               deliverySlot,
               address,
               notes,
               deliveryFee,
               processingFee,
          });

          res.status(201).json({ success: true, order: newOrder });
     } catch (err) {
          console.log(err)
          res.status(500).json({ success: false, message: "Failed to create order", error: err.message });
     }
};

export const getUserOrders = async (req, res) => {
     try {
          const { userId } = req.params;

          const orders = await Order.find({ user: userId })
               .sort({ createdAt: -1 })
               .populate({
                    path: "items.product", // access nested product inside items
                    model: "Product", // replace with actual model name if different
                    select: "-__v",   // you can exclude fields if needed
               });

          res.status(200).json({ success: true, orders });
     } catch (err) {
          res.status(500).json({
               success: false,
               message: "Failed to fetch orders",
               error: err.message,
          });
     }
};


// Get specific order by ID
export const getSpecificOrder = async (req, res) => {
     try {
          const order = await Order.findOne({
               _id: req.params.id,
               user: req.user._id,
          }).populate("items.product");

          if (!order) return res.status(404).json({ success: false, message: "Order not found" });

          res.status(200).json({ success: true, order });
     } catch (err) {
          res.status(500).json({ success: false, message: "Error fetching order", error: err.message });
     }
};

// Update order status or address (admin or editable status only)
export const updateOrder = async (req, res) => {
     try {
          const updatedOrder = await Order.findByIdAndUpdate(req.params.id, req.body, {
               new: true,
          });

          if (!updatedOrder) return res.status(404).json({ success: false, message: "Order not found" });

          res.status(200).json({ success: true, order: updatedOrder });
     } catch (err) {
          res.status(500).json({ success: false, message: "Failed to update order", error: err.message });
     }
};

// Delete order (if allowed)
export const deleteOrder = async (req, res) => {
     try {
          const deleted = await Order.findOneAndDelete({
               _id: req.params.id,
               user: req.user._id,
          });

          if (!deleted) return res.status(404).json({ success: false, message: "Order not found or unauthorized" });

          res.status(200).json({ success: true, message: "Order deleted successfully" });
     } catch (err) {
          res.status(500).json({ success: false, message: "Failed to delete order", error: err.message });
     }
};

