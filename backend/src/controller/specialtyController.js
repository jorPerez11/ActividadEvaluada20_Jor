import specialtyModel from "../models/specialty.js";

const specialtyController = {};

specialtyController.getSpecialties = async(req, res) => {
    const specialty = await specialtyModel.find();
    res.json(specialty);
};

specialtyController.insertSpecialty = async(req, res) => {
    const {
        specialtyName,
        isAvailable
    } = req.body;

    const newSpecialty = new specialtyModel({specialtyName, isAvailable});

    await newSpecialty.save();

    res.json({message: "Speciality Saved Succesfully"});
};

specialtyController.deleteSpecialty = async(req, res) => {
    await specialtyModel.findByIdAndDelete(req.params.id);
    res.json({message: "Specialty Succesfully Deleted"});
};

specialtyController.updateSpecialty = async(req, res) => {
    const {
        specialtyName,
        isAvailable
    } = req.body;

    await specialtyModel.findByIdAndUpdate(req.params.id, {
        specialtyName,
        isAvailable
    });

    res.json({message: "Specialty Succesfully Updated"});
};

export default specialtyController;