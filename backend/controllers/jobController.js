const Job = require("../models/Job");

/* Create Job */
exports.createJob = async (req, res) => {
  const job = await Job.create({
    ...req.body,
    createdBy: req.user.id
  });

  res.json(job);
};

/* Get All Jobs */
exports.getJobs = async (req, res) => {
  const jobs = await Job.find().populate("createdBy", "name");
  res.json(jobs);
};