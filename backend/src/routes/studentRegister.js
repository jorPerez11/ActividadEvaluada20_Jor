import express from "express";
import studentRegisterController from "../controller/studentRegistrationController.js";

const router = express.Router();

router.route("/").post(studentRegisterController.register);

router.route("/verifyCodeEmail").post(studentRegisterController.verifyCode);

export default router;