class GeneralValidationError extends Error{
    constructor({message="validation Failed!!!"}){
        super()
        this.data = null,
        this.message = message,
        this.code = 400
    }
}

module.exports = GeneralValidationError
