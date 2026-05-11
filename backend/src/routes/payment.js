import express from "express";
import paymentController from "../controller/paymentController.js";

const router = express.Router();

router.route("/").get(paymentController.getPayments).post(paymentController.insertPayment);

router.route("/:id").delete(paymentController.deletePayment).put(paymentController.updatePayment);

export default router;