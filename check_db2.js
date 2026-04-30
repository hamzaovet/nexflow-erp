const mongoose = require('mongoose');

async function check() {
  await mongoose.connect('mongodb+srv://hamza_admin:To7a2015AbTo7amza@cluster0.nnrm8hu.mongodb.net/orcaflow_db?appName=Cluster0');
  const Product = mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({}, { strict: false }));
  const CategoryModel = mongoose.models.Category || mongoose.model('Category', new mongoose.Schema({}, { strict: false }));
  
    const allCategories = await CategoryModel.find({ type: { $ne: 'material' } }).lean();

    // Build lookups
    const categoryByName = new Map();
    for (const cat of allCategories) {
      categoryByName.set(cat.name.trim().toLowerCase(), cat);
    }
    const validIds = new Set(allCategories.map(c => c._id.toString()));

    const keywordMap = [
      [/سرير|نوم|مرتبة|bedroom/i,        'سراير'],
      [/دولاب|خزانة|تسريحة/i,            'غرف نوم'],
      [/سفرة|طعام|dining|مطبخ/i,         'غرف سفرة'],
      [/صالون|معيشة|كنبة|انتريه|living/i, 'أثاث معيشة'],
      [/مكتب|كرسي.*مكتب|office|اجتماع/i, 'أثاث مكتبي'],
      [/أطفال|children|kids/i,            'غرف أطفال'],
      [/ديكور|إكسسوار|decor/i,           'ديكور وإكسسوارات'],
    ];

    const findBestCategory = (productName) => {
      for (const [regex, catName] of keywordMap) {
        if (regex.test(productName)) {
          const cat = categoryByName.get(catName.toLowerCase());
          if (cat) return cat;
        }
      }
      return allCategories[0] || null;
    };

    const allProducts = await Product.find({}).lean();
    let fixed = 0;

    for (const product of allProducts) {
      const rawCat = product.category;
      let needsFix = false;
      let targetCatId = null;

      if (!rawCat) {
        needsFix = true;
      } else if (typeof rawCat === 'string' && rawCat.length < 24) {
        const found = categoryByName.get(rawCat.trim().toLowerCase());
        if (found) {
          targetCatId = found._id.toString();
          needsFix = true;
        }
      } else {
        const idStr = rawCat.toString();
        if (!validIds.has(idStr)) {
          needsFix = true;
          console.log(`Product ${product.name} has ORPHANED ID: ${idStr}`);
        }
      }

      if (needsFix) {
        if (!targetCatId) {
          const best = findBestCategory(product.name || '');
          targetCatId = best?._id?.toString() || null;
        }
        if (targetCatId) {
          console.log(`Would fix ${product.name} to cat ID ${targetCatId}`);
          await Product.findByIdAndUpdate(product._id, { category: targetCatId });
          fixed++;
        } else {
            console.log(`NO MATCH FOUND FOR ${product.name}`);
        }
      }
    }
    console.log(`Fixed: ${fixed}`);
    process.exit(0);
}
check();
