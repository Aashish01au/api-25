class ValidationError extends Error{
    constructor({data=null,message="validation Failure!!!"}){
        super()
        this.data = data,
        this.message = message,
        this.code = 422
    }
}

module.exports = ValidationError
