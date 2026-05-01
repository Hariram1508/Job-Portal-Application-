const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploads");
const { applyJob, getApplications } = require("../controllers/applicationController");

/* Apply Job (candidate) */
router.post("/:jobId", auth, upload.single("resume"), applyJob);

/* Recruiter view: list applications (only recruiter/admin) */
router.get("/", auth, getApplications);

module.exports = router;