const mongoose = require('mongoose');
const dbName = 'e-com';
const collectionName = 'user';
const uri = `mongodb://localhost:27017/${dbName}`;


const connectToDB = async () => {
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`\n✅ Database connection successful!`);
    const db = mongoose.connection.db;
    console.log(`\nConnected to database: ${db.databaseName}`);
    const collections = await db.listCollections({ name: collectionName }).toArray();
    if (collections.length > 0) {
        console.log(`\n✅ Found and connected to the collection: '${collectionName}'`);
    } else {
        console.warn(`\n⚠️ Warning: Collection '${collectionName}' not found. It will be created when data is inserted.`);
    }

  } catch (err) {
    console.error('\n❌ Database connection error:', err);
    process.exit(1);
  }
};
connectToDB();