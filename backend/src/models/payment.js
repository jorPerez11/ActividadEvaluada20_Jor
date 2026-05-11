import mongoose, { Schema, model } from "mongoose";

const paymentSchema = new Schema({
    student_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "student"
    },
    amount: {
        type: Number
    },
    paymentDate: {
        type: Date
    },
    method: {
        type: String
    },
    status: {
        type: String
    },
    referenceNumber: {
        type: Number
    }
}, {
    timestamps: true,
    strict: false
});

export default model("payment", paymentSchema);