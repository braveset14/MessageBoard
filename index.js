const express=require('express');
const path=require('path');
const app=express();


app.set('views',path.join(__dirname,'views'));
app.set('view engine', 'ejs'); 

// Messages Array
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];



// route #1
app.get("/", (req, res) => {
    res.render('home',{ title: "Mini Messageboard", messages: messages })
});

//route #2
app.get("/new",(req,res)=>{
    res.render('form');
});

app.use(express.urlencoded({ extended: true }));

// route #3
app.post("/new",(req,res)=>{
    const messageText=req.body.messageText;
    const user=req.body.authorName;
    messages.push({text:messageText, user:user, added:new Date()});
    res.redirect("/");
});
// route #4
app.get('/shows/:id',(req,res)=>{
    res.render('show',{message:messages,id:req.params.id});
});

// Static files
app.use(express.static('public'));


const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});