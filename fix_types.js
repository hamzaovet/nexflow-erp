const mongoose = require('mongoose');
async function fixTypes() {
  await mongoose.connect('mongodb+srv://hamza_admin:To7a2015AbTo7amza@cluster0.nnrm8hu.mongodb.net/orcaflow_db?appName=Cluster0');
  const Category = mongoose.models.Category || mongoose.model('Category', new mongoose.Schema({}, { strict: false }));
  
  await Category.updateMany(
    { name: { $in: ['أثاث منزلي', 'أثاث مكتبي', 'سراير', 'غرف نوم', 'غرف سفرة', 'أثاث معيشة', 'غرف أطفال'] } },
    { $set: { type: 'product' } }
  );
  
  console.log("Types fixed.");
  process.exit(0);
}
fixTypes();
