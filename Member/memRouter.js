const express = require("express");
const memRouter = express.Router();
const multer = require("multer");
const path = require("path");
const Member = require("../model/Member");

// ✅ Multer Storage for PDF
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/uploads"); // Make sure this folder exists
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    if (file.mimetype === "application/pdf") cb(null, true);
    else cb(new Error("Only PDF files are allowed!"));
  },
});

// ✅ Route to add a member
memRouter.post("/add", upload.single("pdf"), async (req, res) => {
  try {
    const { name, email, contact, subject, description } = req.body;

    // Basic validation
    if (!name || !email || !contact || !subject || !description) {
      return res.status(400).json({ success: false, error: "All fields are required." });
    }

    if (!/^0\d{9}$/.test(contact)) {
      return res.status(400).json({ success: false, error: "Contact must start with 0 and be exactly 10 digits." });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, error: "PDF file is required." });
    }

    const pdfUrl = req.file.path; // Store file path or URL

    const newMember = new Member({
      name,
      email,
      contact,
      subject,
      description,
      pdfUrl,
    });

    await newMember.save();

    res.json({ success: true, message: "Supplier ticket created successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Server error." });
  }
});

module.exports = memRouter;
