const mongoose = require("mongoose");

const coverLetterSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      default: null,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      default: "Untitled Cover Letter",
    },
    companyName: { type: String, default: "", trim: true },
    hiringManager: { type: String, default: "Hiring Manager", trim: true },
    jobTitle: { type: String, default: "", trim: true },
    jobDescription: { type: String, default: "" },
    tone: {
      type: String,
      enum: ["professional", "enthusiastic", "concise", "executive"],
      default: "professional",
    },
    senderInfo: {
      fullName: { type: String, default: "", trim: true },
      email: { type: String, default: "", trim: true },
      phone: { type: String, default: "", trim: true },
      location: { type: String, default: "", trim: true },
      linkedin: { type: String, default: "", trim: true },
    },
    content: {
      type: String,
      required: true,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CoverLetter", coverLetterSchema);
