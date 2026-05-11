import mongoose, { Schema, model } from "mongoose";

const studentSchema = new Schema({
    name: {
        type: String
    },
    lastName: {
        type: String
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    birthdate: {
        type: Date
    },
    specialty_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "specialty"
    },
    carnet: {
        type: Number
    },
    phone: {
        type: String
    },
    isVerifified: {
        type: Boolean
    },
    loginAttempts: {
        type: Number
    },
    timeOut: {
        type: Date
    }
}, {
    timestamps: true,
    strict: false
}
);

export default model("student", studentSchema);