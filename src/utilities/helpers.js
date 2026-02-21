const randomString = (length=100) =>{
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const len = chars.length
    let random = ""
    
    for(let i=1; i<=length; i++){
        const position = Math.round(Math.random()*(len-1)) 
        random +=chars[position]
    }
    return random
}

module.exports = randomString