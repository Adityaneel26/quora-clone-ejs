const express= require("express")
const app=express();
const port = 3000
const path = require("path")
const {v4:uuidv4}= require("uuid")
const methodoverride = require("method-override")

// console.log(uuidv4())
let posts=[
    {
        id : uuidv4(),
        username:"Aditya",
        content:"i Love Coding"
    },
    {
        id : uuidv4(),
        username:"yash",
        content:"hello i got 4lpa job"
    },
    {
        id : uuidv4(),
        username:"rohit",
        content:"i am a hard worker"
    }
    {
        id : uuidv4(),
        username:"Rishi",
        content:"i am good coder"
    }
]

app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))
app.use(express.static(path.join(__dirname,"public")))
app.use(express.urlencoded({extended:true})) 
app.use(methodoverride("_method"))
app.listen(port,()=>{
    console.log(`server listend on ${port} `)
})

app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    let id=uuidv4()

    posts.push({id, username,content})
    console.log(req.body)
    // res.send("post request is workin")
    // res.render("index.ejs",{posts})
    res.redirect("/posts")
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs")
})

app.get("/posts",(req,res)=>{
    // res.send("hello this page is working ")
    res.render("index.ejs",{posts})
})

app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params
    let newcontent = req.body.content
        let post= posts.find((p)=> id === p.id) 
    post.content=newcontent;
    res.redirect("/posts")
})

app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params
            let post= posts.find((p)=> id === p.id) 
            res.render("edit.ejs",{post})

})

app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post= posts.find((p)=> id === p.id) 
    // console.log(post)
    res.render("show.ejs",{post})
})

app.delete("/post/:id",(req,res)=>{
    let {id}=req.params;
    posts= posts.filter((p)=> id !== p.id) 
    res.redirect("/posts")
})
