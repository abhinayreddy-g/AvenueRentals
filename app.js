const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/avenuerentals";

main()
  .then(() => {
    console.log("DB connected succesfully");
  })
  .catch((e) => {
    console.log(e);
  });
async function main() {
  mongoose.connect(MONGO_URL);
}

app.get("/", (req, res) => {
  res.send("hiiiiiiiiii");
});

app.get("/samplelistings", async (req,res)=>{
    let samplelistings = new Listing({
        title:'String',
    description:'String',
    image:"vnv",
    price: 5,
    location:'String',
    country:'String',
});
 await samplelistings.save();
 console.log("listings saved");
 res.send("saving sucess");

})

app.listen(8080, () => {
  console.log("app is listening");
});
