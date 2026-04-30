import connectToDatabase from './app/lib/mongodb';
import Product from './models/Product';

async function inspectProducts() {
  await connectToDatabase();
  const products = await Product.find({ name: /أوركيد/ }).lean();
  for (const p of products) {
    console.log(`Name: ${p.name}`);
    console.log(`  type: '${p.type}'`);
    console.log(`  productType: '${p.productType}'`);
    console.log(`  productLevel: '${p.productLevel}'`);
    console.log(`  productionStockQty: ${p.productionStockQty}`);
    console.log('---');
  }
  process.exit(0);
}

inspectProducts();
