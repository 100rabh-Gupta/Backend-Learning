const express= require('express');
const path = require('path');
const app=express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use (express.static (path.join(__dirname,'public')));
app.set ('view engine','ejs');

app.get("/",function(req,res){
    res.render("index");// not need to write full name index.ejs beacuse alredy set
});
app.get("/profile/:username",function(req,res){ //colon ke baad ka jo bhi vo dyanmic h sabkr liyr chalega uske  sauabh ki jaagah kuch bhi hoo 
    //req.param matlab jo bhi colon ke baad likha h usse lene ke liye 
   
    res.send(`Welcome, ${req.params.username}`);
});
app.get("/profile/:username/:age",function(req,res){ //colon ke baad ka jo bhi vo dyanmic h sabkr liyr chalega uske  sauabh ki jaagah kuch bhi hoo 
    //print as object 
   
    res.send(req.params);
});

app.listen(3000,function(){
    console.log("its running");

})