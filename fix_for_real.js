const mongoose = require('mongoose');

async function fixForReal() {
  await mongoose.connect('mongodb+srv://hamza_admin:To7a2015AbTo7amza@cluster0.nnrm8hu.mongodb.net/orcaflow_db?appName=Cluster0');
  const Product = mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({}, { strict: false }));
  const Category = mongoose.models.Category || mongoose.model('Category', new mongoose.Schema({}, { strict: false }));

  const homeCat = await Category.findOne({ name: 'أثاث منزلي' });
  const officeCat = await Category.findOne({ name: 'أثاث مكتبي' });
  const bedsCat = await Category.findOne({ name: 'سراير' });

  const products = await Product.find({});
  for (const p of products) {
    const name = (p.name || '').toLowerCase();
    let targetCatId = homeCat._id;
    if (name.includes('مكتب') || name.includes('اجتماعات') || name.includes('office') || name.includes('boardroom')) {
      targetCatId = officeCat._id;
    } else if (name.includes('سرير') || name.includes('مرتبة') || name.includes('bed')) {
      targetCatId = bedsCat._id;
    }

    const res = await Product.collection.updateOne(
      { _id: p._id },
      { $set: { category: targetCatId } }
    );
    console.log(`Saved ${p.name} with category ${targetCatId} - matched: ${res.matchedCount}, modified: ${res.modifiedCount}`);
  }
  
  console.log("Done");
  process.exit(0);
}
fixForReal();
