const mongoose = require('mongoose');

async function fixProducts() {
  await mongoose.connect('mongodb+srv://hamza_admin:To7a2015AbTo7amza@cluster0.nnrm8hu.mongodb.net/orcaflow_db?appName=Cluster0');
  const Product = mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({}, { strict: false }));
  
  const products = await Product.find({}).lean();
  let fixedCount = 0;

  for (const p of products) {
    if (typeof p._id === 'string') {
      const oldId = p._id;
      // create a completely new objectid based on the hex string
      let newId;
      try {
         newId = new mongoose.Types.ObjectId(oldId);
      } catch (e) {
         newId = new mongoose.Types.ObjectId();
      }

      // Prepare the new document by removing the string _id
      const newDoc = { ...p, _id: newId };
      
      // Delete the old one
      await Product.collection.deleteOne({ _id: oldId });
      
      // Insert the new one
      await Product.collection.insertOne(newDoc);
      
      console.log(`Migrated ${p.name} from string ID ${oldId} to ObjectId ${newId}`);
      fixedCount++;
    }
  }

  console.log(`Total migrated: ${fixedCount}`);
  process.exit(0);
}

fixProducts().catch(console.error);
