import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
//TODAS LAS RUTAS VAN AQUI!!
import logoutRoute from "./src/routes/logout.js";
import paymentRoutes from "./src/routes/payment.js";
import specialtyRoutes from "./src/routes/specialty.js";
import studentRoutes from "./src/routes/students.js";
import studentLoginRoute from "./src/routes/studentLogin.js";
import studentRegisterRoutes from "./src/routes/studentRegister.js";
import subjectRoutes from "./src/routes/subject.js";
import teacherRoutes from "./src/routes/teachers.js";
import teacherLoginRoute from "./src/routes/teacherLogin.js";
import teacherRegisterRoutes from "./src/routes/teacherRegister.js";
import recoveryPasswordRoutes from "./src/routes/recoveryPassword.js";

const app = express();

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}));

app.use(cookieParser());

app.use(express.json());

//TODAS LAS RUTAS VAN AQUI!!
app.use("/api/logout", logoutRoute);

app.use("/api/payment", paymentRoutes);

app.use("/api/specialty", specialtyRoutes);

app.use("/api/student", studentRoutes);

app.use("/api/loginStudent", studentLoginRoute);

app.use("/api/registerStudent", studentRegisterRoutes);

app.use("/api/subject", subjectRoutes);

app.use("/api/teacher", teacherRoutes);

app.use("/api/loginTeacher", teacherLoginRoute);

app.use("/api/registerTeacher", teacherRegisterRoutes);

app.use("/api/recoveryPassword", recoveryPasswordRoutes);

export default app;