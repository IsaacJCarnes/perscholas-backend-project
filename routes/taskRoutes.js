import express from "express";
import Project from "../models/Project.js";
import Task from "../models/Task.js";
import { ownsProject } from "../utils/common.js";
import { authMiddleware } from "../utils/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/projects/:id/tasks", ownsProject, async (req, res) => {
  try {
    const tasks = await Task.find({ project: req.params.id });
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.post("/projects/:id/tasks", ownsProject, async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      project: req.params.id,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json(err);
  }
});

const ownsTaskAndProject = async (req, res, next) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ message: "Unable to find task." });
  }

  const project = await Project.findById(task.project);
  if (!project) {
    return res.status(404).json({ message: "Unable to find project." });
  } else if (project.user != req.user._id) {
    return res
      .status(403)
      .json({ message: "Not authorized for this project." });
  }
  next();
};

router.put("/tasks/:id", ownsTaskAndProject, async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
    });
    res.json(task);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/tasks/:id", ownsTaskAndProject, async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted!" });
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
