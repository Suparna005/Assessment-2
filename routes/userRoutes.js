const express=require('express')
const app=express()
const router=express.Router()
router.use(express.json())
const data=[{"id":0,Image_Name:"Nature.png",Image_URL:"naturecover@uilj52671h",Image_Details:"Its a nature Image"},
    {"id":1,Image_Name:"paris.png",Image_URL:"pariscover@uiljgtt371h",Image_Details:"Its a paris cover Image"},
    {"id":2,Image_Name:"londonbridge.png",Image_URL:"londoncover@uilj52345h",Image_Details:"Its a london bridge Image"},
]
router.get('/',(req,res)=>{
    res.send(data)
})
router.post('/insert',(req,res)=>{
    const newuser=(req.body)
    data.push(req.body)
    res.send("success")
})
router.put('/update/:id',(req,res)=>{
    const id=req.params.id
    data.splice(id,4,req.body)
    res.send(data)
})
router.delete('/delete/:id',(req,res)=>{
    const id=req.params.id
    data.pop()
    res.send(data)
})
module.exports=router