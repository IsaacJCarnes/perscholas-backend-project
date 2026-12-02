import Project from "../models/Project.js";


export const ownsProject = async (req, res, next) => {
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