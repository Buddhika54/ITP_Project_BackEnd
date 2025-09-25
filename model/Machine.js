const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const MachineSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
  },
  location: {
    type: String,
  },
  status: {
    type: String,
    required: true,
  },
});

// 👇 This prevents OverwriteModelError
module.exports = mongoose.models.Machine || mongoose.model("Machine", MachineSchema);
