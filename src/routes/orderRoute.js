import express from "express";
import {
  verifyStripe,
  placeOrderStripe,
  allOrders,
  userOrders,
  updateStatus,
  getStripeStats,
} from "../controllers/orderController.js";
import { authAdmin, authUser } from "../middlewares/authMiddleware.js";

const orderRouter = express.Router();
// order routes
orderRouter.post("/place-order-stripe", authUser, placeOrderStripe);
orderRouter.post("/verify-stripe", authUser, verifyStripe);
orderRouter.get("/user-orders", authUser, userOrders);
// admin routes
// authUser ต้องมาก่อน authAdmin เพราะ authAdmin ใช้ req.user ที่ authUser ตั้งไว้
orderRouter.get("/all-orders", authUser, authAdmin, allOrders);
orderRouter.get("/stripe-stats", authUser, authAdmin, getStripeStats);
orderRouter.post("/update-status", authUser, authAdmin, updateStatus);

export default orderRouter;
