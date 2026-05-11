import express from "express";
import teacherLoginController from "../controller/teacherloginController.js";

const router = express.Router();

router.route("/").post(teacherLoginController.login);

export default router;