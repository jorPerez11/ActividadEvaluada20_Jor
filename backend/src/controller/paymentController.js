import paymentModel from "../models/payment.js";

const paymentController = {};

paymentController.getPayments = async(req, res) => {
    const specialty = await specialtyModel.find();
    res.json(specialty);
};

paymentController.insertPayment = async(req, res) => {
    const {
        student_id,
        amount,
        paymentDate,
        method,
        status,
        referenceNumber
    } = req.body;

    const newPayment = new paymentModel({student_id, amount, paymentDate, method, status, referenceNumber});

    await newPayment.save();

    res.json({message: "Payment Saved Succesfully"});
};

paymentController.deletePayment = async(req, res) => {
    await paymentModel.findByIdAndDelete(req.params.id);
    res.json({message: "Payment Succesfully Deleted"});
};

paymentController.updatePayment = async(req, res) => {
    const {
        student_id,
        amount,
        paymentDate,
        method,
        status,
        referenceNumber
    } = req.body;

    await paymentModel.findByIdAndUpdate(req.params.id, {
        student_id,
        amount,
        paymentDate,
        method,
        status,
        referenceNumber
    });

    res.json({message: "Payment Succesfully Updated"});
};

export default paymentController;