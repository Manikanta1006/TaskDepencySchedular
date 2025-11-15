const { performTopologicalSort } = require("../Service/topoService");

exports.topoSortController = async (req, res) => {
  try {
    const { vertices, edges } = req.body;

    const result = await performTopologicalSort(vertices, edges);

    return res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
