const express = require("express");
const {
  listCoverLetters,
  getCoverLetter,
  createCoverLetter,
  updateCoverLetter,
  deleteCoverLetter,
  exportCoverLetterPdf,
} = require("../controllers/coverLetterController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", listCoverLetters);
router.post("/", createCoverLetter);
router.post("/export-pdf", exportCoverLetterPdf);
router.get("/:id", getCoverLetter);
router.put("/:id", updateCoverLetter);
router.delete("/:id", deleteCoverLetter);
router.get("/:id/pdf", exportCoverLetterPdf);

module.exports = router;
