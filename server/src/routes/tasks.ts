import { Router } from "express";
import { getTasks, createTask, updateTaskStatus, updateTaskAmount, deleteTask } from "../controllers/taskController.js";

const router = Router();

router.get("/", getTasks);
router.post("/", createTask);
router.patch("/:id/status", updateTaskStatus);
router.patch("/:id/amount", updateTaskAmount);
router.delete("/:id", deleteTask);

export default router;
