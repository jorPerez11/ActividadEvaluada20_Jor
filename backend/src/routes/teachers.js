import express from "express";
import teacherController from "../controller/teacherController.js";

const router = express.Router();

router.route("/").get(teacherController.getTeachers).post(teacherController.insertTeacher);

router.route("/:id").delete(teacherController.deleteTeacher).put(teacherController.updateTeacher);

export default router;