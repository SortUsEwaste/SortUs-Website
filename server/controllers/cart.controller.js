import { Cart } from "../models/cart.model.js";
import { Product } from "../models/product.model.js";

export const addProductToCart = async (req, res, next) => {
     try {
          const { userId, productId, quantity } = req.body;

          const product = await Product.findById(productId);
          if (!product) {
               return res.status(404).json({ status: "fail", message: "Product not found" });
          }

          const cartItem = await Cart.findOne({ product: productId, userId });

          if (cartItem) {
               cartItem.quantity += quantity;
               await cartItem.save();
          } else {
               await Cart.create({
                    userId,
                    product: productId,
                    quantity,
               });
          }

          const updatedCartItem = await Cart.findOne({ product: productId, userId }).populate("product");

          res.status(201).json(updatedCartItem);
     } catch (error) {
          next(error);
     }
};

export const getCartItems = async (req, res, next) => {
     try {
          const { userId } = req.query;
          const cartItems = await Cart.find({ userId }).populate({
               path: "product",
               model: Product,
               select: "-password",
          });

          res.status(200).json({
               status: "success",
               results: cartItems.length,
               data: cartItems,
          });
     } catch (error) {
          res.status(500).json({
               status: "error",
               message: "Failed to retrieve cart items",
               error: error.message,
          });
     }
};

export const removeProductFromCart = async (req, res, next) => {
     try {
          const { productId } = req.params;
          const { userId } = req.query;

          const cartItem = await Cart.findOne({ product: productId, userId });
          if (!cartItem) {
               return res.status(404).json({ status: "fail", message: "Item not found in cart" });
          }

          await Cart.deleteOne({ product: productId, userId });

          res.status(200).json({ status: "success", message: "Product removed from cart", productId });
     } catch (error) {
          next(error);
     }
};

export const incrementCartItem = async (req, res, next) => {
     const { productId } = req.params;
     const { userId } = req.query;
     try {
          const item = await Cart.findOne({ product: productId, userId });
          if (!item) return res.status(404).json({ message: "Item not found" });
          if (item.quantity >= 5) {
               return res.status(400).json({ message: "You reached the maximum product quantity" });
          }
          item.quantity += 1;
          await item.save();
          res.status(200).json(item);
     } catch (error) {
          next(error);
     }
};

export const decrementCartItem = async (req, res, next) => {
     const { productId } = req.params;
     const { userId } = req.query;
     try {
          const item = await Cart.findOne({ product: productId, userId });
          if (!item) return res.status(404).json({ message: "Item not found" });

          if (item.quantity <= 1) {
               await Cart.findOneAndDelete({ product: productId, userId });
               return res.status(200).json({ message: "Item removed from cart" });
          }

          item.quantity -= 1;
          await item.save();
          res.status(200).json(item);
     } catch (error) {
          next(error);
     }
};

export const clearUserCart = async (req, res) => {
     try {
          const { userId } = req.params;
          await Cart.deleteMany({ user: userId });
          res.status(200).json({ message: "Cart cleared successfully" });
     } catch (error) {
          res.status(500).json({ error: "Failed to clear cart" });
     }
};

