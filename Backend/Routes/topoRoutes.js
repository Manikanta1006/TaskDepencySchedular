const express = require("express");
const router = express.Router();
const { topoSortController } = require("../Controller/topoController");

router.post("/topological-sort", topoSortController);

module.exports = router;
