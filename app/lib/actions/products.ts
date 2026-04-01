'use server'
import mongoose from 'mongoose';
import Category from '@/models/Category'; // TOP-LEVEL FORCE REGISTRATION
import RawMaterial from '@/models/RawMaterial'; // TOP-LEVEL FORCE REGISTRATION
import connectToDatabase from '@/lib/mongodb';
import Product from '@/models/Product';
import { updateProductProductionCost } from './production';
import { revalidatePath } from 'next/cache';
import { checkLicenseStatus } from './license';

export async function getProducts() {
  await connectToDatabase();
  
  const { isLicensed, trialExpired } = await checkLicenseStatus();
  if (trialExpired) {
    console.error("🛡️ [NexFlow-License] API Blocked: Trial Expired.");
    return [];
  }

  // FORCE-USE TO PREVENT TREE SHAKING REGISTRATION BUG
  const _forceCategory = Category.modelName; 
  const _forceRawMaterial = RawMaterial.modelName;
  
  console.log("🛠️ [NextFlow-Registry] Mounted Models:", mongoose.modelNames());
  
  try {
    const products = await Product.find({})
      .populate('category', 'name')
      .populate('formula.materialId', 'name')
      .sort({ name: 1 })
      .lean();
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    return [];
  }
}

export async function getTradedProducts() {
  await connectToDatabase();
  
  // FORCE-USE TO PREVENT TREE SHAKING REGISTRATION BUG
  const _forceCategory = Category.modelName; 
  
  try {
    const products = await Product.find({ productType: 'traded' })
      .populate('category', 'name')
      .sort({ name: 1 })
      .lean();
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error("❌ Error fetching traded products:", error);
    return [];
  }
}

export async function addProduct(formData: FormData) {
  await connectToDatabase();
  
  const name = formData.get('name') as string;
  const sku = formData.get('sku') as string;
  const category = formData.get('category') as string; // ObjectId
  const productType = (formData.get('productType') as string) || 'manufactured';
  const purchaseCost = Number(formData.get('purchaseCost')) || 0;
  const imageUrl = (formData.get('imageUrl') as string) || "";
  const packagingSize = Number(formData.get('packagingSize')) || 1;
  const baseUnitName = formData.get('baseUnitName')?.toString() || 'Unit';
  
  console.log(`📥 Adding ${productType} Product: ${name} | SKU: ${sku}`);

  const wholesale = Number(formData.get('wholesale')) || 0;
  const retail = Number(formData.get('retail')) || 0;
  const distributor = Number(formData.get('distributor')) || 0;
  const representative = Number(formData.get('representative')) || 0;

  const packagingCost = Number(formData.get('packagingCost')) || 0;
  const overheadPercentage = Number(formData.get('overheadPercentage')) || 0;

  try {
    const existing = await Product.findOne({ sku });
    if (existing) return { success: false, error: "SKU is already registered." };

    const newProduct = new Product({
      name,
      sku,
      category,
      productType,
      purchaseCost: productType === 'traded' ? purchaseCost : 0,
      avgCost: productType === 'traded' ? purchaseCost : 0,
      imageUrl,
      stockQty: 0,
      packagingSize,
      baseUnitName,
      prices: {
        wholesale,
        retail,
        distributor: productType === 'manufactured' ? distributor : 0,
        representative: productType === 'manufactured' ? representative : 0,
      },
      costs: {
        packagingCost: productType === 'manufactured' ? packagingCost : 0,
        overheadPercentage: productType === 'manufactured' ? overheadPercentage : 0,
        manufacturing: 0
      },
      formula: []
    });

    await newProduct.save();
    
    if (productType === 'manufactured') {
      await updateProductProductionCost(newProduct._id.toString());
    }
    
    revalidatePath('/dashboard/products');
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    console.error("❌ Error adding product:", error);
    return { success: false, error: error.message || "An error occurred while adding the product." };
  }
}

export async function updateProduct(id: string, formData: FormData) {
  await connectToDatabase();
  
  const name = formData.get('name') as string;
  const sku = formData.get('sku') as string;
  const category = formData.get('category') as string; // ObjectId
  const productType = (formData.get('productType') as string) || 'manufactured';
  const purchaseCost = Number(formData.get('purchaseCost')) || 0;
  const imageUrl = (formData.get('imageUrl') as string) || "";
  const packagingSize = Number(formData.get('packagingSize')) || 1;
  const baseUnitName = formData.get('baseUnitName')?.toString() || 'Unit';
  
  console.log(`📥 Updating ${productType} Product: ${sku} | Image: ${imageUrl}`);

  const wholesale = Number(formData.get('wholesale')) || 0;
  const retail = Number(formData.get('retail')) || 0;
  const distributor = Number(formData.get('distributor')) || 0;
  const representative = Number(formData.get('representative')) || 0;

  const packagingCost = Number(formData.get('packagingCost')) || 0;
  const overheadPercentage = Number(formData.get('overheadPercentage')) || 0;

  try {
    const updateData: any = {
      name,
      sku,
      category,
      productType,
      imageUrl,
      packagingSize,
      baseUnitName,
      'prices.wholesale': wholesale,
      'prices.retail': retail,
    };

    if (productType === 'manufactured') {
      updateData['prices.distributor'] = distributor;
      updateData['prices.representative'] = representative;
      updateData['costs.packagingCost'] = packagingCost;
      updateData['costs.overheadPercentage'] = overheadPercentage;
      updateData.purchaseCost = 0;
    } else {
      updateData['prices.distributor'] = 0;
      updateData['prices.representative'] = 0;
      updateData['costs.packagingCost'] = 0;
      updateData['costs.overheadPercentage'] = 0;
      updateData['costs.manufacturing'] = 0;
      updateData.formula = [];
      if (purchaseCost > 0) updateData.purchaseCost = purchaseCost;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id, 
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) return { success: false, error: "Product not found." };
    
    if (productType === 'manufactured') {
      await updateProductProductionCost(id);
    }

    revalidatePath('/dashboard/products');
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    console.error("❌ Error updating product:", error);
    return { success: false, error: error.message || "An error occurred while updating the product data." };
  }
}

export async function deleteProduct(id: string) {
  await connectToDatabase();
  try {
    await Product.findByIdAndDelete(id);
    revalidatePath('/dashboard/products');
    return { success: true };
  } catch (error) {
    console.error("❌ Error deleting product:", error);
    return { success: false, error: "An error occurred while deleting the product." };
  }
}

export async function seedInitialProducts() {
  await connectToDatabase();
  const Category = (await import('@/models/Category')).default;
  const RawMaterial = (await import('@/models/RawMaterial')).default;
  const WorkOrder = (await import('@/models/WorkOrder')).default;
  const SalesInvoice = (await import('@/models/SalesInvoice')).default;
  const PurchaseInvoice = (await import('@/models/PurchaseInvoice')).default;
  const Customer = (await import('@/models/Customer')).default;
  const Supplier = (await import('@/models/Supplier')).default;
  const TreasuryTransaction = (await import('@/models/TreasuryTransaction')).default;
  const Expense = (await import('@/models/Expense')).default;
  const Payment = (await import('@/models/Payment')).default;
  const Transaction = (await import('@/models/Transaction')).default;

  try {
    console.log("☢️ NUCLEAR PURGE INITIATED: Wiping all business data...");
    
    // Wipe everything to ensure no legacy remnants
    await Product.deleteMany({});
    await Category.deleteMany({});
    await RawMaterial.deleteMany({});
    await WorkOrder.deleteMany({});
    await SalesInvoice.deleteMany({});
    await PurchaseInvoice.deleteMany({});
    await Customer.deleteMany({});
    await Supplier.deleteMany({});
    await TreasuryTransaction.deleteMany({});
    await Expense.deleteMany({});
    await Payment.deleteMany({});
    await Transaction.deleteMany({});

    console.log("🌱 SEEDING GENERIC SAAS MODULES...");
    
    const finishedGoodsCat = await Category.create({ 
      name: "المنتجات النهائية", 
      description: "المخزون الجاهز للتوزيع والبيع.", 
      type: "product" 
    });
    
    const rawMaterialsCat = await Category.create({ 
      name: "المواد الخام", 
      description: "المكونات والمواد الأولية اللازمة لعمليات التصنيع.", 
      type: "material" 
    });
    
    const generalSuppliesCat = await Category.create({ 
      name: "مستلزمات عامة", 
      description: "الأصول التشغيلية والمستهلكات غير الإنتاجية.", 
      type: "product" 
    });
    
    const placeholderProducts = [
      { name: "المنتج النموذجي A (SaaS Product)", category: finishedGoodsCat._id, price: 0, type: 'traded' },
    ];

    for (const p of placeholderProducts) {
      await Product.create({
        name: p.name,
        category: p.category,
        sku: "NX-001",
        productType: p.type,
        prices: { retail: 0, wholesale: 0, distributor: 0, representative: 0 },
        stockQty: 0,
        baseUnitName: "وحدة",
        costs: { manufacturing: 0, purchase: 0, packagingCost: 0, overheadPercentage: 0 },
        imageUrl: ""
      });
    }

    // Insert the Material B into RawMaterial collection
    await RawMaterial.create({
      name: "المادة الخام النموذجية B (Base Material)",
      category: rawMaterialsCat._id,
      code: "NX-MAT-01",
      unit: "كيلو",
      stockQty: 0,
      minLevel: 0,
      avgCost: 0
    });

    revalidatePath('/dashboard/products');
    revalidatePath('/dashboard/manufacturing');
    revalidatePath('/dashboard/treasury');
    revalidatePath('/dashboard/reports');
    revalidatePath('/');
    
    return { 
      success: true, 
      message: "✅ تم الانتهاء من تطهير النظام بنجاح. تم مسح كافة البيانات السابقة وتحميل القوالب الافتراضية للشركة." 
    };
  } catch (error: any) {
    console.error("❌ Error during Nuclear Seed:", error);
    return { success: false, error: "An emergency occurred during data purge: " + error.message };
  }
}
