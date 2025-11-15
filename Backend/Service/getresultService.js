const topomodel = require("../Model/Dependency")

const getresult = async () => {
    try {
        const result = await topomodel.find()
        console.log(result,"rrrrrrrrr")
        return result
    } catch (error) {
        console.log(error,"result getting error")
    }

}
module.exports ={
    getresult
}