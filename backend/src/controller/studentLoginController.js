import studentModel from "../models/student.js";
import bcryptjs from "bcryptjs";
import config from "../../config.js";
import jsonwebtoken from "jsonwebtoken";

const studentLogin = {};

studentLogin.login = async (req, res) => {
    const {
        email,
        password
    } = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid Email" });
    };

    try {
        const foundStudent = await studentModel.findOne({ email });
        if (!foundStudent) {
            return res.staus(400).json({ message: "Student Not Found" });
        };

        if (foundStudent.timeOut && foundStudent.timeOut > Date.now()) {
            return res.status(403).json({ message: "Exceeded Login Attemtps" });
        };


        const isMatch = await bcryptjs.compare(password, foundStudent.password);

        if (!isMatch) {
            foundStudent.loginAttempts = (foundStudent.loginAttempts || 0) + 1;
            if (foundStudent.loginAttempts >= 5) {
                foundStudent.timeOut = Date.now() + 15 * 60 * 1000;
                foundStudent.loginAttempts = 0;
                await foundStudent.save();
                return res.status(400).json({ message: "Exceeded Login Attempts" });
            };
        };

        foundStudent.loginAttempts = 0;
        foundStudent.timeOut = null;
        await foundStudent.save();
        const token = jsonwebtoken.sign({
            id: foundStudent._id,
            userType: "Estudiante", 
            email: foundStudent.email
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

export default studentLogin;