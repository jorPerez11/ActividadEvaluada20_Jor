import express from "express";
import teacherRegisterController from "../controller/teacherRegistrationController.js";

const router = express.Router();

router.route("/").post(teacherRegisterController.register);

router.route("/verifyCodeEmail").post(teacherRegisterController.verifyCode);

export default router;