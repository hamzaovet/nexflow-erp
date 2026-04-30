const mongoose = require('mongoose');

async function fixStringIds() {
  await mongoose.connect('mongodb+srv://hamza_admin:To7a2015AbTo7amza@cluster0.nnrm8hu.mongodb.net/orcaflow_db?appName=Cluster0');
  const Product = mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({}, { strict: false }));
  const Category = mongoose.models.Category || mongoose.model('Category', new mongoose.Schema({}, { strict: false }));

  const homeCat = await Category.findOne({ name: 'أثاث منزلي' });
  const officeCat = await Category.findOne({ name: 'أثاث مكتبي' });
  const bedsCat = await Category.findOne({ name: 'سراير' });

  const products = await Product.find({}).lean();
  for (const p of products) {
    if (typeof p._id === 'string') {
      const name = (p.name || '').toLowerCase();
      let targetCatId = homeCat._id;
      if (name.includes('مكتب') || name.includes('اجتماعات')) {
        targetCatId = officeCat._id;
      }
      
      const res = await Product.collection.updateOne(
        { _id: p._id }, // match exact string
        { $set: { category: new mongoose.Types.ObjectId(targetCatId.toString()) } }
      );
      console.log(`Updated string-ID product ${p.name} category to ObjectId. Matched: ${res.matchedCount}`);
    }
  }
  process.exit(0);
}
fixStringIds();
