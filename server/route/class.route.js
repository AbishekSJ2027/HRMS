import express from "express"

import {createClass,
    getAllClasses,
getClassById,
deleteClass,
updateClass
} from "../controller/class.controller.js"

const router = express.Router()

router.post("/create-class",createClass);

router.get("/get-all-class",getAllClasses);
router.get(`/byid/:id`,getClassById);
router.delete(`delete/:id`,deleteClass);
router.put(`update/:id`,updateClass);

export default router;