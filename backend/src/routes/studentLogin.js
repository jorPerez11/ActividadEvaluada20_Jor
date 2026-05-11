import express from "express";
import studentLoginController from "../controller/studentLoginController.js";

const router = express.Router();

router.route("/").post(studentLoginController.login);

export default router;