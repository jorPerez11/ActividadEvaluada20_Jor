import express from "express";
import studentController from "../controller/studentController.js";

const router = express.Router();

router.route("/").get(studentController.getStudents).post(studentController.insertStudent);

router.route("/:id").delete(studentController.deleteStudent).put(studentController.updateStudent);

export default router;