const express=require('express')
const app=express()
const port=3500
const userRoutes=require('./routes/userRoutes')

app.use('/basic',userRoutes)


app.listen(port,()=>{
    console.log(`App is listening at: ${port}`)
})