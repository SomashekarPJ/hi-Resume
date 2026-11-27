const CoverLetter = require("../models/CoverLetter");
const { buildCoverLetterHtml } = require("../services/templateHtmlService");
const { renderHtmlToPdfBuffer } = require("../services/pdfService");

const listCoverLetters = async (req, res, next) => {
  try {
    const coverLetters = await CoverLetter.find({ user: req.user._id })
      .populate("resume", "title targetRole")
      .sort({ updatedAt: -1 });
    res.json({ coverLetters });
  } catch (error) {
    next(error);
  }
};

const getCoverLetter = async (req, res, next) => {
  try {
    const coverLetter = await CoverLetter.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!coverLetter) {
      return res.status(404).json({ error: "Cover letter not found." });
    }
    res.json({ coverLetter });
  } catch (error) {
    next(error);
  }
};

const createCoverLetter = async (req, res, next) => {
  try {
    const coverLetter = await CoverLetter.create({
      ...req.body,
      user: req.user._id,
    });
    res.status(201).json({ coverLetter });
  } catch (error) {
    next(error);
  }
};

const updateCoverLetter = async (req, res, next) => {
  try {
    const allowed = [
      "title",
      "resume",
      "companyName",
      "hiringManager",
      "jobTitle",
      "jobDescription",
      "tone",
      "senderInfo",
      "content",
    ];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const coverLetter = await CoverLetter.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: updates },
      { new: true, runValidators: true }
    );
    if (!coverLetter) {
      return res.status(404).json({ error: "Cover letter not found." });
    }
    res.json({ coverLetter });
  } catch (error) {
    next(error);
  }
};

const deleteCoverLetter = async (req, res, next) => {
  try {
    const deleted = await CoverLetter.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!deleted) {
      return res.status(404).json({ error: "Cover letter not found." });
    }
    res.json({ message: "Cover letter deleted successfully." });
  } catch (error) {
    next(error);
  }
};

const exportCoverLetterPdf = async (req, res, next) => {
  try {
    let letterData;
    if (req.params.id) {
      letterData = await CoverLetter.findOne({
        _id: req.params.id,
        user: req.user._id,
      }).lean();
      if (!letterData) {
        return res.status(404).json({ error: "Cover letter not found." });
      }
    } else {
      letterData = req.body;
    }

    const html = buildCoverLetterHtml(letterData);
    const pdfBuffer = await renderHtmlToPdfBuffer(html);
    const baseName = String(letterData.title || letterData.companyName || "cover-letter")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${baseName || "cover-letter"}.pdf"`
    );
    res.send(pdfBuffer);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listCoverLetters,
  getCoverLetter,
  createCoverLetter,
  updateCoverLetter,
  deleteCoverLetter,
  exportCoverLetterPdf,
};
