const mongoose = require('mongoose');

async function checkStock() {
  await mongoose.connect('mongodb://localhost:27017/almaz-sys');
  const Product = mongoose.model('Product', new mongoose.Schema({
    name: String,
    stockQty: Number,
    productionStockQty: Number,
    origin: String,
    productLevel: String,
    type: String
  }, { collection: 'products' }));

  const products = await Product.find({}).lean();
  console.log('--- All Products ---');
  for (const p of products) {
    if (p.productionStockQty > 0 || p.stockQty > 0 || p.name.includes('أوركيد')) {
      console.log(`Name: ${p.name}`);
      console.log(`  type: ${p.type}, level: ${p.productLevel}, origin: ${p.origin}`);
      console.log(`  stockQty (جاهز): ${p.stockQty}`);
      console.log(`  productionStockQty (إنتاج): ${p.productionStockQty}`);
      console.log('---');
    }
  }
  process.exit(0);
}

checkStock();
