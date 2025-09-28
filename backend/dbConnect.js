


const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { collection: collectionName });

const User = mongoose.model('User', userSchema);

const findAndLogAllDocumentsAsJson = async () => {
    try {
        const documents = await User.find({});
        console.log(`\nFound ${documents.length} document(s) in the '${collectionName}' collection.`);
        if (documents.length > 0) {
            console.log(`\n✅ Here is the data in JSON format:`);
            const jsonData = JSON.stringify(documents, null, 2);
            console.log(jsonData);
        } else {
            console.log(`\n🔍 No documents to display.`);
        }
    } catch (err) {
        console.error('\n❌ Error retrieving data:', err);
    } finally {
        setTimeout(() => {
            mongoose.disconnect();
            console.log('\nDisconnected from MongoDB.');
        }, 2000);
    }
};
connectToDB().then(() => {
    setTimeout(findAndLogAllDocumentsAsJson, 1000);
});
