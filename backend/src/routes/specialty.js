import express from "express";
import specialtyController from "../controller/specialtyController.js";

const router = express.Router();

router.route("/").get(specialtyController.getSpecialties).post(specialtyController.insertSpecialty);

router.route("/:id").delete(specialtyController.deleteSpecialty).put(specialtyController.updateSpecialty);

export default router;