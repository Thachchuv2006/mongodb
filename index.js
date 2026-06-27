const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017/";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("onnected to MongoDB");

    const db = client.db('EmpDetails');
    const collection = db.collection('Employee');

    const first = await collection.findOne();
    console.log("First document:", first);
    
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await client.close();
    console.log("🔌 Connection closed");
  }
}

run();
