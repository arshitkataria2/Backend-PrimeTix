const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);
const dbName = 'primetix_backend';

async function insertData(collection, data) {
    try {
        await client.connect();
        const db = client.db(dbName);
        data.createdAt = new Date();
        await db.collection(collection).insertOne(data);
    } catch (err) {
        console.error('MongoDB Insert Error:', err);
    } finally {
        await client.close();
    }
}

module.exports = { insertData };
