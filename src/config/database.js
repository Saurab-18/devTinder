const mongoose = require("mongoose");

const connectDb = async () => {
  await mongoose.connect(
    "mongodb+srv://saurabyadravakar8010_db_user:LJkRGQs37twTrS7K@namastenode.juaedzc.mongodb.net/devTinder"
  );
};

module.exports = connectDb;
