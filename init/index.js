const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listings.js");

main().then((res)=>{
    console.log("connection succesfull to db");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDB = async () => {
    await Listing.deleteMany({});
    const categories = ["Trending", "rooms", "iconic Cities", "Mountains", "Castles", "Amazing pools", "camping", "farms", "Arctic", "Domes", "Boats"];
    initData.data = initData.data.map((obj, index)=> ({
        ...obj,
        owner:'68ce656b64cf8d4727177e82',
        category: categories[index % categories.length]
    }));
    await Listing.insertMany(initData.data); 
    console.log("data was initialized");
};

initDB();
