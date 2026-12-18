// express. js ek npm package h
// is a framework  it doent just makes the api and route 
// it will manages everything from receiving the request and  to sending back the response 
console.log("saurabh");
const express = require('express');
const app= express();


// app.use(function (req, res, next){
//     console.log("middleware chala");
//     next();
// })


app.get("/",function(req,res){
    res.send("champion h meraaa lauda  aa");
    
})
// error handling as middleware

// app.get("/profile",function(req,res,next){
//     return next (new Error ("something went wrong!"))
// });

// app.use(function(err, req,res,next){
//     console.error(err.stack);

//     res.status(500).send('something broken!');
// })
app.listen(3000);