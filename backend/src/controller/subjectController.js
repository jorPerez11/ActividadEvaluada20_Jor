import subjectModel from "../models/subject.js";

const subjectController = {};

subjectController.getSubjects = async(req, res) => {
    const subject = await subjectModel.find();
    res.json(subject)
};

subjectController.insertSubject = async(req, res) => {
    const {
        subjectName,
        teacher_id,
        isAvailable
    } = req.body;

    const newSubject = new subjectModel({subjectName, teacher_id, isAvailable});
    
        await newSubject.save();
    
        res.json({message: "Subject Saved Succesfully"});
};

subjectController.deleteSubject = async(req, res) => {
    await subjectModel.findByIdAndDelete(req.params.id);
    res.json({message: "Subject Succesfully Deleted"});
};

subjectController.updateSubject = async(req, res) => {
    const {
        subjectName,
        teacher_id,
        isAvailable
    } = req.body;

    await subjectModel.findByIdAndUpdate(req.params.id, {
        subjectName,
        teacher_id,
        isAvailable
    });

    res.json({message: "Subject Succesfully Updated"});
};

export default subjectController;