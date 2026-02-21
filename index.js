const http = require("http")
const app = require("./src/config/express.config")
const server = http.createServer(app)
server.listen(9005,"localhost",(error)=>{
    if(!error){
        console.log("Server is running on port number 9005")
        console.log("Browse server at http://localhost:9005/")
        console.log("Press CTRL + C to disconnect the server")
    }
})
