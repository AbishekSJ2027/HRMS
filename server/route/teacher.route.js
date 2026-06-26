import express from "express";

import {createTeacher,
getAllTeachers,
getTeacherById,
deleteTeacher,
updateTeacher,
} from "../controller/teacher.controller.js"

const router =express.Router()

router.post("/create-Teacher",createTeacher);
router.get("/get-teacher",getAllTeachers);
router.get(`/get/:id`,getTeacherById);
router.delete(`/delete/:id`,deleteTeacher);
router.put(`update/:id`,updateTeacher);

export default router;
