class UnAuthorized extends Error{
    constructor(){
        super()
        this.data = null,
        this.message = "UnAuthotrized",
        this.code = 401
    }
}

module.exports = UnAuthorized
