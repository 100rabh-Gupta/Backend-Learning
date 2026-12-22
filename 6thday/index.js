const express= require('express');
const path= require('path');
const app= express();
 const fs= require("fs");

app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended: true}));
app.set("view engine","ejs");


app.get('/',function(req,res){
    fs.readdir(`./files`,function(err,files){
         res.render("index",{files: files});
    })
   
})

app.post('/create', function(req, res){
  fs.writeFile(
    `./files/${req.body.title.split(' ').join('')}.txt`,
    req.body.details,
    function(err){
             if (err) {
                console.log(err);
                return res.status(500).send("File creation failed");
            }
     res.redirect("/");
    }
);
});

app.listen(3000,function(){
    console.log("sab badhiya chal raha h !");
})