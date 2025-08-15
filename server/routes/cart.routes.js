import express from "express";
import {
     addProductToCart,
     getCartItems,
     removeProductFromCart,
     incrementCartItem,
     decrementCartItem,
     clearUserCart
} from "../controllers/cart.controller.js";

const router = express.Router();

router.get("/", getCartItems);
router.post("/add", addProductToCart);
router.delete("/remove/:productId", removeProductFromCart);
router.patch("/increment/:productId", incrementCartItem);
router.patch("/decrement/:productId", decrementCartItem);
router.delete("/clear/:userId", clearUserCart);


export default router;
