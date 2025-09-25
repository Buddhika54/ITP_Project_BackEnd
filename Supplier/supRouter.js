const express = require('express');
const supRouter = express.Router();
const Suplier = require("../model/Suplier")

supRouter.post("/add", async (req, res) => {
  try {
    const { name, email, subject, description } = req.body;

    // Basic validation
    if (!name || !email || !subject || !description) {
      return res.status(400).json({ success: false, error: "All fields are required" });
    }

    const newSupplier = new Suplier({ name, email, subject, description });
    await newSupplier.save();

    res.status(201).json({ success: true, message: "Ticket submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Server Error" });
  }
});


module.exports = supRouter;