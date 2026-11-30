const { MongoClient } = require('mongodb');
require('dotenv').config();

const port = process.env.PORT || 3000;
const host = process.env.HOST || 'localhost';

const MONGO_USER = process.env.MONGODB_USER;
const MONGO_PASS = process.env.MONGODB_PASS;
const MONGO_DB = process.env.MONGO_DB || 'test';

const index = process.env.MONGODB_COLLECTION || 'test';
console.log (port, host)
let client = null;

async function getConn() {
  try {
    if (!client) {
      const uri = `mongodb+srv://${MONGO_USER}:${MONGO_PASS}R@finalprojectawsdb.jjumh8h.mongodb.net/${MONGO_DB}?retryWrites=true&w=majority`;
      client = new MongoClient(uri);
      await client.connect();
      console.log("Connected to MongoDB")
    }
    return client;
  } catch (error) {
    console.log(error);
  }
}

module.exports = {
port,
host,
index,
getConn
}
