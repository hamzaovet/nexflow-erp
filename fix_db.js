
const mongoose = require('mongoose');

const MONGODB_URI = "mongodb+srv://hamza_admin:To7a2015AbTo7amza@cluster0.nnrm8hu.mongodb.net/orca_db?appName=Cluster0";

async function fixData() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected.");

    const db = mongoose.connection.db;
    const productsCollection = db.collection('products');
    const categoriesCollection = db.collection('categories');

    // Find products where category is not an ObjectId
    const allProducts = await productsCollection.find({}).toArray();
    console.log(`Found ${allProducts.length} products.`);

    for (const product of allProducts) {
      if (typeof product.category === 'string') {
        console.log(`Product "${product.name}" has string category: "${product.category}"`);
        
        // Try to find a category with this name
        let category = await categoriesCollection.findOne({ name: product.category });
        
        if (!category) {
          console.log(`Category "${product.category}" not found. Creating it...`);
          const result = await categoriesCollection.insertOne({
            name: product.category,
            type: 'product',
            createdAt: new Date(),
            updatedAt: new Date()
          });
          category = { _id: result.insertedId };
        }
        
        console.log(`Updating product "${product.name}" to use category ID: ${category._id}`);
        await productsCollection.updateOne(
          { _id: product._id },
          { $set: { category: category._id } }
        );
      }
    }

    console.log("Fix complete.");
    process.exit(0);
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
}

fixData();
