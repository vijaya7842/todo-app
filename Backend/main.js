const express = require('express')
const mongodb=require('./db')
const authrouter=require('./router/auth')
const todo=require('./router/todo')

var cors =require('cors')
const app = express()
const port = 5000
mongodb()

app.use(cors())
app.use(express.json())
app.use('/api',authrouter)
app.use('/api',todo)


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
