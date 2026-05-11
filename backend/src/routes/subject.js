import express from "express";
import subjectController from "../controller/subjectController.js";

const router = express.Router();

router.route("/").get(subjectController.getSubjects).post(subjectController.insertSubject);

router.route("/:id").delete(subjectController.deleteSubject).put(subjectController.updateSubject);

export default router;