const mongoose = require('mongoose');
async function check() { 
  await mongoose.connect('mongodb+srv://hamza_admin:To7a2015AbTo7amza@cluster0.nnrm8hu.mongodb.net/orcaflow_db?appName=Cluster0'); 
  const Product = mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({}, { strict: false })); 
  await Product.updateOne({ sku: 'NX-2001' }, { $set: { openingStockQty: 1, openingCost: 60000, avgCost: 60000 } }); 
  console.log('Updated NX-2001'); 
  process.exit(0); 
} 
check();
