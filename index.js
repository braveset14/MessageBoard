const express=require('express');
const path=require('path');
const {body,validationResult}=require('express-validator');
const app=express();
const db=require('./db');
const setUpDatabase=require('./set-up');

setUpDatabase();
app.set('views',path.join(__dirname,'views'));
app.set('view engine', 'ejs'); 
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// route #1
app.get("/", async(req, res) => {
  try{
  const messages=await db.getAllMessages();
  res.render('home',{ title: "Mini Messageboard", messages: messages })
  }catch(error){
    console.error(error);
    res.status(500).send("Server error");
  }
});

//route #2
app.get("/new",(req,res)=>{
    res.render('form',{
      errors: [], 
        oldUser: "", 
        oldText: ""
    });
});



// route #3
app.post("/new",[
  body('authorName')
  .trim()
  .isLength({min:1,max:100}).withMessage('Name must be between 1 and 100 characters')
  .notEmpty().withMessage('Name can not be empty.')
  .isAlpha()
  .withMessage("Name must only contain alphabet letters."),
  body('messageText')
   .trim()
   .isLength({min:1,max:500}).withMessage('Text must be between 1 and 500 characters')
   .notEmpty().withMessage('Text can not be empty.')
],async(req,res)=>{
  const error=validationResult(req);
  if(!error.isEmpty()){
    return res.render('form', { 
        errors: error.array(),
        oldText: req.body.messageText,
        oldUser: req.body.authorName
      });
  }
    const {messageText:text,authorName:userName}=req.body;
   try{
    await db.addMessage(text.trim(),userName.trim());
    res.redirect('/');
   } catch(error){
    console.error('Error adding message:', error);
    res.status(500).send("Server error");
   }
});
// route #4
app.get('/shows/:id',async(req,res)=>{
  try{
    const message=await db.getMessageById(req.params.id);
    if(!message){
      return res.status(404).send('Message not found');
    }
  
    res.render('show',{message:message});
  } catch(error){
    console.error('Error fetching message:', error);
    res.status(500).send('Server error');
  }
});

// Static files

const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});