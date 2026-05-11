import teacherModel from "../models/teacher.js";
import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import { config } from "../../config.js"

const teacherController = {};

teacherController.register = async (req, res) => {
    const {
        name,
        lastName,
        password,
        email,
        phone,
        hireDate
    } = req.body;

    try {
        const existingTeacher = await teacherModel.findOne({ email });

        if (existingTeacher) {
            return res.status(400).json({ message: "Teacher (email) Already Registered" });
        }

        const passwordHash = await bcryptjs.hash(password, 10);
        const randomNumber = crypto.randomBytes(3).toString("hex");
        const token = jsonwebtoken.sign({
            randomNumber,
            password: passwordHash,
            name,
            lastName,
            email,
            phone,
            hireDate
        },
            config.JWT.secret,
            {
                expiresIn: "15m"
            });

        res.cookie("registrationCookie", token, { maxAge: 15 * 60 * 1000 });
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_pass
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
        console.log("error " + error);
        return res.status(500).json({ message: "Register Service Error" });
    };
};

teacherController.verifyCode = async (req, res) => {
    try {
        const { verificationCodeRequest } = req.body;

        const token = req.cookies.registrationCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        const {
            randomNumber: storedCode,
            password,
            name,
            lastName,
            email,
            phone,
            hireDate
        } = decoded;

        if (verificationCodeRequest !== storedCode) {
            return res.status(400).json({ message: "Invalid Code" })
        };

        const newTeacher = new teacherModel({
            name,
            password,
            lastName,
            email,
            phone,
            hireDate
        });

        await newTeacher.save();
        res.clearCookie("registrationCookie");
        return res.status(200).json({ message: "Teacher Registered Succesfully" });

    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Verification Service Error" })
    }
};

export default teacherController;
