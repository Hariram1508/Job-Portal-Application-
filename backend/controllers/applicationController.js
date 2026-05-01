const Application = require("../models/Application");
const Job = require("../models/Job");

/* Apply Job */
exports.applyJob = async (req, res) => {
  try {
    if (!req.user || !req.user.id) return res.status(401).json({ msg: "Unauthorized" });
    if (!req.file || !req.file.filename) return res.status(400).json({ msg: "Resume file is required" });

    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ msg: "Job not found" });

    const application = await Application.create({
      userId: req.user.id,
      jobId: req.params.jobId,
      resume: req.file.filename
    });

    res.json({ msg: "Applied Successfully", application });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

/* Get Applications (Recruiter) */
exports.getApplications = async (req, res) => {
  // only recruiters or admins should fetch all applications
  if (!req.user || (req.user.role !== "recruiter" && req.user.role !== "admin")) {
    return res.status(403).json({ msg: "Forbidden" });
  }

  const apps = await Application.find()
    .populate("userId", "name email")
    .populate("jobId", "title");

  res.json(apps);
};