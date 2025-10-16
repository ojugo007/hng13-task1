const axios  = require("axios")
const express = require("express")
require("dotenv").config()
const {rateLimit} = require("express-rate-limit")

const app = express()
const PORT = process.env.PORT || 3000

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, 
	limit: 30, 
	standardHeaders: 'draft-8', 
	legacyHeaders: false, 
	ipv6Subnet: 56,
})


const getCurrentTime =()=>{
    return new Date().toISOString()
}

app.get('/', (req, res) =>{
    res.status(200).send("welcome to my HNG13 task-1")
})

app.get('/me', limiter, async(req, res) => {

    try{
        const response = await axios.get("https://catfact.ninja/fact");

        if(response.status === 200){
            res.json({
                status: "success",
                user: {
                    email: "silasojugo@gmail.com",
                    name: "Silas Ojugo",
                    stack: "Node/Express JS"
                },
                timestamps: getCurrentTime(),
                fact: response.data.fact
            })
        }else{
            res.json({
                status: "failed",
                user: {
                    email: "silasojugo@gmail.com",
                    name: "Silas Ojugo",
                    stack: "Node/Express JS"
                },
                timestamps: getCurrentTime(),
                fact: "unable to get fact at this time"
            })

        }
    }catch(error){
        res.json({
            status : "error",
            mesage : error.message

        })

    }
})


app.use('/*splat', (req, res) => {
  res.status(404).json({
    code :404,
    status: "error",
    message: "The endpoint you are trying to access was not found"
  });
});

app.use((error, req, res, next)=>{
    console.log(req.path)
    console.log(error)
    const statusCode = error.status || 500;
    const message = error.message || "internal server error"
    res.status(statusCode).json({
        code : statusCode,
        status: error,
        message
    })
    next()
})

app.listen(PORT, () => {
    console.log(`server is running on ${PORT} `)
})