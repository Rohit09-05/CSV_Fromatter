const express = require('express')
const cors = require('cors')
const csvRoutes = require('./routes/csvRoutes')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/csv', csvRoutes)


app.get("/",(req, res)=>{
    res.send(`<h1>App is Running</h1>`)
})

module.exports = app
