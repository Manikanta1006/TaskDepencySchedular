const express = require("express")
const router = express.Router()

const resultController = require("../Controller/resultgetting.Controler")

router.get("/getresult",resultController.getallresultController)

module.exports= router