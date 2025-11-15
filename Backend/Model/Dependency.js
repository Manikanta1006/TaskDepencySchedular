const mongoose = require("mongoose");

const dependencySchema = new mongoose.Schema({
  vertices: Number,
  edges: Array,
  order: Array,
  cycle: Boolean,
});

module.exports = mongoose.model("Dependency", dependencySchema);
