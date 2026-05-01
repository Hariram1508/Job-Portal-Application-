const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { createJob, getJobs } = require("../controllers/jobController");

router.post("/", auth, (req, res, next) => {
  if (req.user.role !== "recruiter") {
    return res.status(403).json({ msg: "Only recruiters can post jobs" });
  }
  next();
}, createJob);
router.get("/", getJobs);

module.exports = router;