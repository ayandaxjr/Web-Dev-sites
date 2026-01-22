// jshint esversion:6
const express = require("express");
const https = require("https");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({extended: true}));

app.get("/", function(req, res)
{
    res.sendFile(__dirname + "/index.html");
})

app.post("/", function(req, res){
    
    console.log("Post request recieved.");
    const query = req.body.cityName;
    const apiKey = "";
    const url = "";
    const unit = "";
    https.get("/", function(response)
    {
        console.log("response.statusCode");
        response.on("data", function(data)
        {
            const weatherData = JSON.parse(data);
            const temp = weatherData.main.temp;
            const weatherDescription = weatherData.weather[0].description;
            const icon = weatherData.weather[0].icon;
            const imageURL = "";
            res.write("<p>The weather is currently " + weatherDescription + "<p>");
            res.write("<h1>The temperature in " + query + " is " + temp + " degrees Celcius.</h1>");
            res.write("<img src = " + imageURL + ">");
            res.send();
        })
    })
})

app.listen(3000, function(){
    console.log("Server is running on port 3000");
});