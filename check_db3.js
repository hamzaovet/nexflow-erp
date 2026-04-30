const mongoose = require('mongoose');
const { Schema } = mongoose;

const ProductSchema = new Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category' },
  isSellable: { type: Boolean },
}, { strict: false });

const CategorySchema = new Schema({
  name: { type: String, required: true },
  type: { type: String, required: true, enum: ['product', 'material'] }
}, { strict: false });

async function check() {
  await mongoose.connect('mongodb+srv://hamza_admin:To7a2015AbTo7amza@cluster0.nnrm8hu.mongodb.net/orcaflow_db?appName=Cluster0');
  const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
  const CategoryModel = mongoose.models.Category || mongoose.model('Category', CategorySchema);
  
  const products = await Product.find({ isSellable: true })
      .populate('category', 'name type')
      .lean();
  
  console.log("\nProducts in DB:");
  products.forEach(p => {
    console.log(`- ${p.name}`);
    console.log(`  Category:`, p.category ? p.category.name : 'null');
  });
  
  process.exit(0);
}
check();
