import express from "express";
import {
  registerUser,
  loginUser,
  getProfile,
  logoutUser,
  getAllUsers,deleteUser,updateUser,
} from "../controller/auth.controller.js";

import verifyToken from "../middleware/authmiddleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile", verifyToken, getProfile);

router.post("/logout", logoutUser);

router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);
router.put("/users/:id", updateUser);

export default router;