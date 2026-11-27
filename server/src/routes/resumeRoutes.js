const express = require("express");
const {
  listResumes,
  getResume,
  createResume,
  updateResume,
  duplicateResume,
  deleteResume,
  exportResumePdf,
} = require("../controllers/resumeController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", listResumes);
router.post("/", createResume);
router.post("/export-pdf", exportResumePdf);
router.get("/:id", getResume);
router.put("/:id", updateResume);
router.delete("/:id", deleteResume);
router.post("/:id/duplicate", duplicateResume);
router.get("/:id/pdf", exportResumePdf);

module.exports = router;
