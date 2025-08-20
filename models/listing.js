const mongoose = require("mongoose");
const Schema= mongoose.Schema;

const listingSchema = new Schema({
    title:String,
    description:String,
    image:{
        type :String,
        default:"EgZjaHJvbWUqDwgAECMYJxjjAhiABBiKBTIPCAAQIxgnGOMCGIAEGIoFMgwIARAuGCcYgAQYigUyBggCEEUYOTIKCAMQABixAxiABDIKCAQQABixAxiABDIKCAUQABixAxiABDIKCAYQABixAxiABDIKCAcQLhixAxiABDIKCAgQLhixAxiABDIHCAkQABiPAtIBCTc3NDBqMGoxNagCDLACAfEFlw8u6wWgM6jxBZcPLusFoDOo",
        set: (v) => v === "" ? "default link" : v,
    },
    price:Number,
    location:String,
    country:String,


});
const Listing = mongoose.model('listing', listingSchema);


module.exports =Listing;