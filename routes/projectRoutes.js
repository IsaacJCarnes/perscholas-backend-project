import express from "express";
import Project from "../models/Project.js";
import { authMiddleware } from "../utils/auth.js";

const ownsProject = async (req, res, next) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    return res.status(404).json({ message: "Unable to find project." });
  } else if (project.user != req.user._id) {
    return res
      .status(403)
      .json({ message: "Not authorized for this project." });
  }
  next();
};

const router = express.Router();

router.use(authMiddleware);

router.get("/", async (req, res) => {
  try {
    const projects = await Project.find({ user: req.user._id });
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.post("/", async (req, res) => {
  try {
    const project = await Project.create({
      ...req.body,
      user: req.user._id,
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json(err);
  }
});

router.get("/:id", ownsProject, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    res.status(201).json(project);
  } catch (err) {
    console.error(err);
  }
});

router.put("/:id", ownsProject, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
    });
    res.json(project);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/:id", ownsProject, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted!" });
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
