import express, {urlencoded} from 'express';
import cors from 'cors';
import {ensureUploadsDirs} from "./scripts/create-upload-folder";
import {health} from "./app/health/infrastructure/controller/health";
import 'dotenv/config'
import {loginRouter} from "./app/user/infrastructure/controller/login";
import './instances'
import {employeeRouter} from "./app/employee/infrastructure/controller/employee";
import {attendanceRouter} from "./app/employee/infrastructure/controller/attendance";

const app = express();
app.use(cors());
app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use('/uploads',express.static('uploads'));
ensureUploadsDirs();
app.use(health);
app.use(loginRouter);
app.use('/api',employeeRouter);
app.use('/api',attendanceRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('API on :' + port));
