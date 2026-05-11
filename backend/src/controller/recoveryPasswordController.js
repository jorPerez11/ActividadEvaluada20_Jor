import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import nodemailer from "nodemailer";
import config from "../../config.js";
import crypto from "crypto";
import studentModel from "../models/student.js";

const recoveryPasswordController = {};

recoveryPasswordController.requestCode = async (req, res) => {
    try {
        const { email } = req.body;
        const userFound = await studentModel.findOne({ email });

        if (!userFound) {
            return res.status(400).json({ message: "User Not Found" });
        };

        const randomCode = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign({
            email,
            randomCode,
            userType: "Estudiante",
            verified: false
        }, config.JWT.secret,
            { expiresIn: "15m" }
        );

        res.cookie("recoveryCookie", token, { maxAge: 15 * 60 * 1000 });

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_pass,
            }
        });

        const mailOptions = ({
            from: config.email.user_email,
            to: email,
            subject: "Código de recuperación",
            text: "El código de recuperación expira en 15 minutos: " + randomCode
        });

        transporter.sendMail(mailOptions, (error, options) => {
            if (error) {
                console.log("error: " + error);
                return res.status(500).json({ message: "Internal Server Error" });
            };
        });

        return res.status(200).json({ message: "Code Sent Succesfully" });

    } catch (error) {
        console.log("error: " + error);
        return res.status(500).json({ message: "Recovery Password Service Error" });
    }
};

recoveryPasswordController.verifyCode = async (req, res) => {
    try {
        const { code } = req.body;
        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if (code !== decoded.randomCode) {
            return res.status(400).json({ message: "Invalid Code" });
        };

        const newToken = jsonwebtoken.sign({
            email: decoded.email,
            userType: decoded.userType,
            verified: true
        }, config.JWT.secret,
            { expiresIn: "15m" });

        res.cookie("newRecoveryCookie", newToken, { maxAge: 15 * 60 * 1000 });
        return res.status(200).json({ message: "Code Verified Succesfully" });

    } catch (error) {
        console.log("error: " + error);
        return res.status(500).json({ message: "Verify Code Service Error" });
    }
};

recoveryPasswordController.newPassword = async (req, res) => {
    try {
        const {
            newPassword,
            confirmPassword
        } = req.body;

        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: "Password Doesnt Match" });
        };

        const token = req.cookies.newRecoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if (!decoded.verified) {
            return res.status(400).json({ message: "Code Not Found" });
        };

        const passwordHash = await bcryptjs.hash(newPassword, 10);

        await studentModel.findOneAndUpdate({
            email: decoded.email
        }, { password: passwordHash }, { new: true });

        res.clearCookie("newRecoveryCookie");

        return res.status(200).json({message: "Password Updated Succesfully"});

    } catch (error) {
        console.log("error: " + error);
        return res.status(500).json({ message: "Password Restablishment Service Error" });
    };
};

export default recoveryPasswordController;
