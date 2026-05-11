import studentModel from "../models/student.js";

const studentController = {};

studentController.getStudents = async (req, res) => {
    const students = await studentModel.find();
    return res.json(students);
};

studentController.insertStudent = async (req, res) => {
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

    const newStudent = new studentModel({
        name,
        lastName,
        email,
        password,
        birthdate,
        specialty_id,
        carnet,
        phone
    });

    await newStudent.save();
    res.json({ message: "Student Saved Succesfully" });
};

studentController.deleteStudent = async (req, res) => {
    await studentModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Student Deleted Succesfully" });
};

studentController.updateStudent = async (req, res) => {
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

    await studentModel.findByIdAndUpdate(req.params.id, {
        name,
        lastName,
        email,
        password,
        birthdate,
        specialty_id,
        carnet,
        phone
    });

    res.json({ message: "Student Updated Succesfully" });
};

export default studentController;