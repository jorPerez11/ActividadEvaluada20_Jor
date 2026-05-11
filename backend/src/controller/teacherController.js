import teacherModel from "../models/teacher.js";

const teacherController = {};

teacherController.getTeachers = async (req, res) => {
    const teachers = teacherModel.find();
    return res.json(teachers);
};

teacherController.insertTeacher = async (req, res) => {
    const {
        name,
        lastName,
        email,
        password,
        birthdate,
        specialty_id,
        carnet,
        phone
    } = req.body;

    const newTeacher = new teacherModel({
        name,
        lastName,
        email,
        password,
        birthdate,
        specialty_id,
        carnet,
        phone
    });

    await newTeacher.save();
    res.json({ message: "Teacher Saved Succesfully" });
};

teacherController.deleteTeacher = async (req, res) => {
    await teacherModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Teacher Deleted Succesfully" });
};

teacherController.updateTeacher = async (req, res) => {
    const {
        name,
        lastName,
        email,
        password,
        birthdate,
        specialty_id,
        carnet,
        phone
    } = req.body;

    await teacherModel.findByIdAndUpdate(req.params.id, {
        name,
        lastName,
        email,
        password,
        birthdate,
        specialty_id,
        carnet,
        phone
    });

    res.json({ message: "Teacher Updated Succesfully" });
};

export default teacherController;