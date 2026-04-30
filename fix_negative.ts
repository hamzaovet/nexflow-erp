import connectToDatabase from './lib/mongodb';
import Product from './models/Product';
import Customer from './models/Customer';

async function fixNegativeStock() {
    await connectToDatabase();
    
    // Fix negative stock
    const result = await Product.updateMany({ stockQty: { $lt: 0 } }, { $set: { stockQty: 0 } });
    console.log("Fixed negative stockQty:", result);
    
    const resultProd = await Product.updateMany({ productionStockQty: { $lt: 0 } }, { $set: { productionStockQty: 0 } });
    console.log("Fixed negative productionStockQty:", resultProd);
    
    // Also log customer balances
    const customers = await Customer.find({});
    console.log("Customers:");
    customers.forEach(c => console.log(`${c.name}: ${c.currentBalance}`));
    
    process.exit(0);
}

fixNegativeStock().catch(console.error);
