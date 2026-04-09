const { getProcesses } = require("../services/cService");

const getProcessData = async (req, res) => {
  try {
    const data = await getProcesses();
    res.json({ output: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getProcessData };