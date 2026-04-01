'use client'

import React, { useState, useTransition } from 'react'
import { 
  X, 
  Plus, 
  Package, 
  Loader2, 
  CheckCircle2, 
  Hash,
  Layers,
  Banknote,
  Users,
  Target,
  Pencil,
  TrendingUp,
  ShoppingBag
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { updateProduct, addProduct } from '@/app/lib/actions/products'
import { getCategories } from '@/app/lib/actions/categories'

interface ProductModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  product?: any // For editing
  activeTabType: 'manufactured' | 'traded'
}

export default function ProductModal({ isOpen, onClose, onSuccess, product, activeTabType }: ProductModalProps) {
  const [isPending, startTransition] = useTransition()
  const [productType, setProductType] = useState(activeTabType)
  const [isUploading, setIsUploading] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [categories, setCategories] = useState<any[]>([])
  const [loadingCategories, setLoadingCategories] = useState(false)

  // SURGICAL FIX: Reset modal state on open to prevent "LUBIA" effect (state leakage)
  React.useEffect(() => {
    if (isOpen) {
      setProductType(product?.productType || activeTabType)
      setImageUrl(product?.imageUrl || '')
      
      // Fetch dynamic categories
      setLoadingCategories(true)
      getCategories('product').then(data => {
        setCategories(data)
        setLoadingCategories(false)
      })
    }
  }, [isOpen, product, activeTabType])

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    const uploadFormData = new FormData()
    uploadFormData.append('image', file)

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData
      })

      const result = await response.json()
      if (result.success) {
        setImageUrl(result.url)
      } else {
        alert(result.error || 'فشل رفع الصورة')
      }
    } catch (error) {
      console.error('Upload error:', error)
      alert('حدث خطأ أثناء رفع الصورة')
    } finally {
      setIsUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    // Validate if image is still uploading
    if (isUploading) {
      return alert('الرجاء الانتظار حتى ينتهي رفع الصورة')
    }

    const form = e.currentTarget
    const formData = new FormData(form)
    
    // CRITICAL: Explicitly append to ensure no loss of data in pipe
    if (imageUrl) formData.append('imageUrl', imageUrl) 
    formData.append('productType', String(productType)) // ID GUARD: Secure Identity Guard 🛡️
    
    console.log("📤 Submitting Product Data...", Object.fromEntries(formData.entries()))

    startTransition(async () => {
      try {
        const result = product?._id 
          ? await updateProduct(product._id, formData)
          : await addProduct(formData)

        if (result.success) {
          onSuccess()
          onClose()
        } else {
          // Visible error reporting
          console.error("❌ Server Action Failed:", result.error)
          alert(`خطأ في الحفظ: ${result.error}`)
        }
      } catch (err: any) {
        console.error("❌ Unexpected Submission Error:", err)
        alert("حدث خطأ غير متوقع أثناء الاتصال بالخادم. يرجى المحاولة مرة أخرى.")
      }
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 overflow-hidden flex flex-col max-h-[95vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8 shrink-0">
          <div className="flex items-center gap-4">
            <div className={`h-14 w-14 ${product ? 'bg-[#001F3F]' : 'bg-[#FF9900]'} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
              {product ? <Pencil size={32} /> : <Package size={32} />}
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-800 brand-text">{product ? 'تعديل بيانات الصنف' : 'تسجيل منتج / صنف جديد'}</h3>
              <p className="text-gray-400 font-bold italic">{product ? `تعديل: ${product.name}` : 'إضافة صنف جديد إلى قاعدة بيانات المخزون'}</p>
            </div>
          </div>
          <button onClick={onClose} className="h-10 w-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        <form 
          key={product?._id || `new-${activeTabType}`} // Force re-render to clear fields
          onSubmit={handleSubmit} 
          className="flex-1 flex flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto pr-2 space-y-8 scrollbar-thin scrollbar-thumb-gray-100">
            
            {/* Product Type (Hidden Context) */}
            <input type="hidden" name="productType" value={productType || ""} />

            {/* Image Upload Integration */}
            <div className="space-y-4 bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
               <div className="flex flex-col gap-4">
                <label className="text-[10px] font-black text-gray-400 pl-2 uppercase italic tracking-widest">صورة المنتج</label>
                <div className="relative group flex items-center justify-center bg-white border-2 border-dashed border-gray-200 rounded-[2rem] p-4 transition-all hover:border-[#FF9900] h-48 overflow-hidden">
                   {imageUrl ? (
                     <>
                       <img src={imageUrl} alt="Preview" className="absolute inset-0 w-full h-full object-cover rounded-[2rem]" />
                       <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <label className="cursor-pointer bg-white text-gray-800 px-6 py-2 rounded-xl font-black text-xs shadow-lg">تغيير الصورة</label>
                       </div>
                     </>
                   ) : isUploading ? (
                     <div className="flex flex-col items-center gap-2">
                        <Loader2 className="animate-spin text-[#FF9900]" size={32} />
                        <span className="text-xs font-black text-gray-400 uppercase italic">جاري الرفع...</span>
                     </div>
                   ) : (
                     <div className="flex flex-col items-center justify-center text-gray-300 group-hover:text-[#FF9900] transition-colors">
                        <Plus size={48} />
                        <span className="text-xs font-black uppercase italic mt-2">اضغط لرفع صورة</span>
                     </div>
                   )}
                   <input 
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isUploading}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <input type="hidden" name="imageUrl" value={imageUrl || ""} />
                </div>
              </div>
            </div>

            {/* Basic Info */}
            <div className="space-y-6 bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 pl-2 uppercase">اسم المنتج / الصنف</label>
                <div className="relative">
                  <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input 
                    name="name"
                    required
                    defaultValue={product?.name || ''}
                    placeholder="مثال: طقم أنتريه مودرن"
                    className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-6 outline-none focus:ring-2 focus:ring-[#001F3F]/20 focus:border-[#001F3F] transition-all font-black text-gray-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 pl-2 uppercase">كود الصنف (SKU)</label>
                  <div className="relative">
                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                    <input 
                      name="sku"
                      required
                      defaultValue={product?.sku || ''}
                      placeholder="NX-XXXX"
                      className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-6 outline-none focus:ring-2 focus:ring-[#001F3F]/20 focus:border-[#001F3F] transition-all font-black text-gray-800"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 pl-2 uppercase">التصنيف</label>
                  <div className="relative">
                    <Layers className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                    <select 
                      name="category"
                      required
                      defaultValue={product?.category?._id || product?.category || ""}
                      className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-6 outline-none focus:ring-2 focus:ring-[#001F3F]/20 focus:border-[#001F3F] transition-all font-black appearance-none text-gray-800"
                    >
                      <option value="" disabled>{loadingCategories ? "جاري التحميل..." : "اختر التصنيف"}</option>
                      {categories.map((cat: any) => (
                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#FF9900] pl-2 uppercase flex items-center gap-1">
                      <Package size={12} />
                      كثافة التعبئة (وحدة لكل صندوق)
                    </label>
                    <input 
                      name="packagingSize"
                      type="number"
                      required
                      defaultValue={product?.packagingSize || 1}
                      className="w-full bg-white border border-gray-100 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-[#FF9900]/20 focus:border-[#FF9900] transition-all font-black text-center text-gray-800"
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 pl-2 uppercase flex items-center gap-1">
                      وحدة القياس الأساسية
                    </label>
                    <input 
                      name="baseUnitName"
                      required
                      defaultValue={product?.baseUnitName || 'قطعة'}
                      placeholder="مثال: قطعة، زجاجة، كرتونة"
                      className="w-full bg-white border border-gray-100 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-[#FF9900]/20 focus:border-[#FF9900] transition-all font-black text-center text-gray-800"
                    />
                 </div>
              </div>
            </div>

            {/* Pricing Tiers */}
            <div className="space-y-6">
               <h4 className="text-lg font-black text-gray-800 flex items-center gap-2 px-2 brand-text">
                  <Banknote size={20} className="text-[#FF9900]" />
                  مصفوفة الأسعار (ج.م)
               </h4>
               
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Wholesale - Always Shown */}
                  <div className="space-y-2 bg-emerald-50/30 p-4 rounded-2xl border border-emerald-100">
                    <label className="text-[10px] font-black text-emerald-600 pl-2 uppercase flex items-center gap-1">
                      <Target size={12} />
                      سعر الجملة
                    </label>
                    <input 
                      name="wholesale"
                      type="number"
                      required
                      defaultValue={Number(product?.prices?.wholesale || 0)}
                      placeholder="0.00"
                      className="w-full bg-white border border-emerald-100 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-emerald-500/20 font-black text-center text-lg text-gray-800"
                    />
                  </div>

                  {/* Retail - Always Shown */}
                  <div className="space-y-2 bg-purple-50/30 p-4 rounded-2xl border border-purple-100">
                    <label className="text-[10px] font-black text-purple-600 pl-2 uppercase flex items-center gap-1">
                      <Plus size={12} />
                      سعر التجزئة
                    </label>
                    <input 
                      name="retail"
                      type="number"
                      required
                      defaultValue={Number(product?.prices?.retail || 0)}
                      placeholder="0.00"
                      className="w-full bg-white border border-purple-100 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-purple-500/20 font-black text-center text-lg text-gray-800"
                    />
                  </div>

                  {/* Manufactured Only Prices - Strict Condition */}
                  {productType === 'manufactured' && (
                    <>
                      <div className="space-y-2 bg-blue-50/30 p-4 rounded-2xl border border-blue-100">
                        <label className="text-[10px] font-black text-blue-600 pl-2 uppercase flex items-center gap-1">
                          <Users size={12} />
                          سعر الموزع
                        </label>
                        <input 
                          name="distributor"
                          type="number"
                          required={productType === 'manufactured'}
                          defaultValue={Number(product?.prices?.distributor || 0)}
                          placeholder="0.00"
                          className="w-full bg-white border border-blue-100 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-blue-500/20 font-black text-center text-lg text-gray-800"
                        />
                      </div>
                      <div className="space-y-2 bg-amber-50/30 p-4 rounded-2xl border border-amber-100">
                        <label className="text-[10px] font-black text-amber-600 pl-2 uppercase flex items-center gap-1">
                          <Users size={12} />
                          سعر المندوب
                        </label>
                        <input 
                          name="representative"
                          type="number"
                          required={productType === 'manufactured'}
                          defaultValue={Number(product?.prices?.representative || 0)}
                          placeholder="0.00"
                          className="w-full bg-white border-amber-100 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-amber-500/20 font-black text-center text-lg text-gray-800"
                        />
                      </div>
                    </>
                  )}
               </div>
            </div>

            {/* Industrial Settings (Conditional) */}
            <AnimatePresence mode="wait">
               {productType === 'manufactured' ? (
                  <motion.div 
                     key="manufactured"
                     initial={{ opacity: 0, height: 0 }}
                     animate={{ opacity: 1, height: 'auto' }}
                     exit={{ opacity: 0, height: 0 }}
                     className="space-y-6 bg-amber-50/20 p-6 rounded-3xl border border-amber-100/50 overflow-hidden"
                  >
                     <h4 className="text-lg font-black text-gray-800 flex items-center gap-2 px-2 brand-text">
                        <Target size={20} className="text-amber-500" />
                        المصاريف الصناعية غير المباشرة (لكل صندوق)
                     </h4>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-amber-600 pl-2 uppercase">تكلفة التعبئة والتغليف</label>
                           <div className="relative">
                           <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-300" size={18} />
                           <input 
                              name="packagingCost"
                              type="number"
                              step="0.01"
                              required={productType === 'manufactured'}
                              defaultValue={Number(product?.costs?.packagingCost || 0)}
                              placeholder="0.00"
                              className="w-full bg-white border border-amber-100 rounded-xl py-4 pl-12 pr-6 outline-none focus:ring-2 focus:ring-amber-500/20 font-black text-gray-800"
                           />
                           </div>
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-amber-600 pl-2 uppercase">نسبة المصاريف التشغيلية المتغيرة %</label>
                           <div className="relative">
                           <TrendingUp className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-300" size={18} />
                           <input 
                              name="overheadPercentage"
                              type="number"
                              step="0.1"
                              required={productType === 'manufactured'}
                              defaultValue={Number(product?.costs?.overheadPercentage || 0)}
                              placeholder="0 %"
                              className="w-full bg-white border border-amber-100 rounded-xl py-4 pl-12 pr-6 outline-none focus:ring-2 focus:ring-amber-500/20 font-black text-gray-800"
                           />
                           </div>
                        </div>
                     </div>
                  </motion.div>
               ) : (
                  <motion.div 
                     key="traded"
                     initial={{ opacity: 0, height: 0 }}
                     animate={{ opacity: 1, height: 'auto' }}
                     exit={{ opacity: 0, height: 0 }}
                     className="space-y-6 bg-blue-50/20 p-6 rounded-3xl border border-blue-100/50 overflow-hidden"
                  >
                     <h4 className="text-lg font-black text-gray-800 flex items-center gap-2 px-2 brand-text">
                        <ShoppingBag size={20} className="text-blue-500" />
                        تقييم التوريدات
                     </h4>
                     
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-blue-600 pl-2 uppercase flex items-center gap-1">
                           <Banknote size={12} />
                           متوسط تكلفة الشراء المرجح (ج.م)
                        </label>
                        <div className="w-full bg-white border border-blue-100 rounded-2xl py-4 px-6 flex items-center justify-center bg-blue-50/30">
                           <span className="text-2xl font-black text-blue-600">
                              {(product?.avgCost || product?.purchaseCost || 0).toLocaleString()} ج.م
                           </span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-bold italic text-center">
                           يتم إعادة حساب هذا التقييم في الوقت الفعلي بناءً على فواتير المشتريات لضمان سلامة الميزانية العمومية.
                        </p>
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="mt-10 pt-8 border-t border-gray-100 shrink-0">
            <button 
              type="submit"
              disabled={isPending}
              className={`w-full ${product ? 'bg-[#001F3F] shadow-blue-900/20' : 'bg-[#FF9900] shadow-[#FF9900]/20'} text-white py-5 rounded-2xl text-xl font-black shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3 border border-white/5 hover:border-[#FF9900]/50`}
            >
              {isPending ? (
                <>
                  <Loader2 className="animate-spin" size={28} />
                  <span>جاري الحفظ في القاعدة...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={28} />
                  <span className="brand-text">{product ? 'تحديث بيانات الصنف' : 'حفظ المنتج بالمخزن'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
