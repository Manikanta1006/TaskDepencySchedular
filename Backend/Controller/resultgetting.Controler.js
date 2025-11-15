const resultService = require("../Service/getresultService")

const getallresultController = async (req, res) => {

    try {
        const result = await resultService.getresult()
        res.status(201).json(result)
    } catch (err) {
        res.status(500).json({ message: err.message });
    }


}

module.exports = {
    getallresultController
}