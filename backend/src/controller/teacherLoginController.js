import teacherModel from "../models/teacher.js";
import bcryptjs from "bcryptjs";
import config from "../../config.js";
import jsonwebtoken from "jsonwebtoken";

const teacherLogin = {};

teacherLogin.login = async (req, res) => {
    const {
        email,
        password
    } = req.body;

    console.log("Correo: " + email);
    console.log("Password: " + password );

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid Email" });
    };

    try {
        const foundTeacher = await teacherModel.findOne({ email });

        console.log("FoundTeacher: " + foundTeacher);
        if (!foundTeacher) {
            return res.staus(400).json({ message: "Teacher Not Found" });
        };

        if (foundTeacher.timeOut && foundTeacher.timeOut > Date.now()) {
            return res.status(403).json({ message: "Exceeded Login Attemtps" });
        };


        const isMatch = await bcryptjs.compare(password, foundTeacher.password);

        if (!isMatch) {
            foundTeacher.loginAttempts = (foundTeacher.loginAttempts || 0) + 1;
            if (foundTeacher.loginAttempts >= 5) {
                foundTeacher.timeOut = Date.now() + 15 * 60 * 1000;
                foundTeacher.loginAttempts = 0;
                await foundTeacher.save();
                return res.status(400).json({ message: "Exceeded Login Attempts" });
            };
        };

        foundTeacher.loginAttempts = 0;
        foundTeacher.timeOut = null;
        await foundTeacher.save();
        const token = jsonwebtoken.sign({
            id: foundTeacher._id,
            userType: "Profesor", 
            email: foundTeacher.email
        }, 
        config.JWT.secret,
        {expiresIn: "30d"}
    );
        res.cookie("authCookie", token);
        return res.status(200).json({message: "Login Succesful"});

    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Login Service Error" })
    }

};

export default teacherLogin;