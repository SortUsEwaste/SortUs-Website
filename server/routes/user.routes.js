import express from 'express';
import { getUserByEmail, updateUser } from '../controllers/user.controller.js';

const router = express.Router();

router.get("/get/email/:email", getUserByEmail)
router.put("/update/:userId", updateUser);

export default router;