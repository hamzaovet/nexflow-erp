import mongoose from 'mongoose';
import connectToDatabase from './app/lib/mongodb';
import Product from './models/Product';

async function updateProductProductionCost(productId) {
  const product = await Product.findById(productId);
  if (!product) return;

  const pkg = Number(product.costs?.packagingCost) || 0;
  const ovh = Number(product.costs?.overheadPercentage) || 0;

  let baseMaterialCost = 0;
  if (product.manufacturingRecipe && product.manufacturingRecipe.length > 0) {
    for (const item of product.manufacturingRecipe) {
      const material = await Product.findById(item.materialId);
      if (material) {
        const matCost = Number(material.avgCost) || Number(material.openingCost) || Number(material.purchaseCost) || 0;
        baseMaterialCost += item.quantity * matCost;
      }
    }
  }

  const batchMaterialCost = baseMaterialCost * (product.packagingSize || 1);
  const totalCost = (batchMaterialCost + pkg) * (1 + (ovh / 100));
  
  if (!product.costs) product.costs = {};
  product.costs.manufacturing = totalCost;
  await product.save();
  console.log(`Updated ${product.name} - Cost: ${totalCost}`);
}

async function run() {
  await connectToDatabase();
  const products = await Product.find({ origin: 'مُصنع', productLevel: 'قطعة' });
  console.log(`Found ${products.length} manufactured pieces to recalculate.`);
  for (const p of products) {
    await updateProductProductionCost(p._id);
  }
  console.log("Done!");
  process.exit(0);
}

run();
