const express = require("express");
const {
  getAiStatus,
  generateSummary,
  enhanceBullets,
  suggestSkills,
  generateDraft,
  matchJobDescription,
  scoreResume,
  generateCoverLetter,
} = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/status", getAiStatus);

router.use(protect);
router.post("/summary", generateSummary);
router.post("/bullets", enhanceBullets);
router.post("/skills", suggestSkills);
router.post("/draft", generateDraft);
router.post("/job-match", matchJobDescription);
router.post("/score", scoreResume);
router.post("/cover-letter", generateCoverLetter);

module.exports = router;
