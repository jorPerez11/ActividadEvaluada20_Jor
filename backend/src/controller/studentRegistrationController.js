import studentModel from "../models/student.js";
import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import { config } from "../../config.js"

const studentController = {};

studentController.register = async (req, res) => {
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

    try {
        const existingStudent = await studentModel.findOne({ email });

        if (existingStudent) {
            return res.status(400).json({ message: "Student (email) Already Registered" });
        };

        const passwordHash = await bcryptjs.hash(password, 10);
        console.log("passwordHash: " + passwordHash)
        const randomNumber = crypto.randomBytes(3).toString("hex");
        const token = jsonwebtoken.sign({
            randomNumber,
            password: passwordHash,
            name,
            lastName,
            email,
            birthdate,
            specialty_id,
            carnet,
            phone
        },
            config.JWT.secret,
            { expiresIn: "15m" },
        );

        res.cookie("registrationCookie", token, { maxAge: 15 * 60 * 1000 });

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_pass,
            },
        });

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificación de Contraseña",
            text: "Su código de verificación es " + randomNumber + ". Expira en 15 minutos."
        };

        transporter.sendMail(mailOptions, (error) => {
            if (error) {
                console.log("error" + error);
                return res.status(500).json({ message: "Mail Service Error" });
            }

            return res.status(200).json({ message: "Mail Sent Succesfully" });
        });

    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Registration Service Error" })
    }
};

studentController.verifyCode = async (req, res) => {
    try {
        const { verificationCodeRequest } = req.body;

        const token = req.cookies.registrationCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        const {
            randomNumber: storedCode,
            name,
            lastName,
            email,
            password,
            birthdate,
            specialty_id,
            carnet,
            phone
        } = decoded;

        if (verificationCodeRequest !== storedCode) {
            return res.status(400).json({ message: "Invalid Code" });
        };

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
        res.clearCookie("registrationCookie");
        return res.status(200).json({ message: "Student Registered Succesfully" });

    } catch (error) {
        console.log("Error " + error);
        return res.status(500).json({ message: "Verification Service Error" })
    }
}

export default studentController;