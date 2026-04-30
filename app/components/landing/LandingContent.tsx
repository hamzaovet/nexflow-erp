'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ShoppingCart, 
  LayoutDashboard, 
  Send, 
  ArrowRight, 
  Zap, 
  Droplets, 
  Sparkles, 
  ShieldCheck, 
  Phone, 
  MapPin, 
  History, 
  Factory as FactoryIcon,
  AlertTriangle,
  Package,
  Activity,
  BarChart3,
  ChevronRight,
  Globe,
  Share2,
  MessageSquare,
  Mail,
  X
} from 'lucide-react'

// Constants
const BRAND_NAVY = "#001F3F"
const BRAND_ORANGE = "#FF9900"
const WHATSAPP_SALES = "https://wa.me/201551190990"

interface LandingContentProps {
  products: any[];
  settings: any;
}

const Bubbles = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: "110%", x: `${Math.random() * 100}%` }}
          animate={{ 
            opacity: [0, 0.4, 0.4, 0],
            y: "-10%", 
            x: [`${Math.random() * 100}%`, `${Math.random() * 100}%`]
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear"
          }}
          style={{ width: Math.random() * 80 + 20, height: Math.random() * 80 + 20 }}
          className="absolute rounded-full border border-white/40 bg-white/20 backdrop-blur-sm"
        />
      ))}
    </div>
  )
}

export default function LandingContent({ products, settings }: LandingContentProps) {
  // 1. Dynamic Identity Resolution (The Heart of the Storefront)
  // 🛠️ INTEGRATION READY: Wired to CompanySettings API fallbacks
  const companyName = settings?.companyName || "مجموعة الفخامة للأثاث";
  const shortName = companyName.replace(" للأثاث", "");
  const companyDescription = settings?.companyDescription || (settings?.address ? `نصنع الفخامة بأعلى معايير الجودة لتناسب ذوقك الرفيع. تفضل بزيارتنا في ${settings.address}` : "نصنع الفخامة بأعلى معايير الجودة لتناسب ذوقك الرفيع.");

  // 2. Dynamic Category Extraction — key by _id to prevent merging distinct categories
  const dynamicCategories: { _id: string; name: string }[] = Array.from(
    products.reduce((map: Map<string, any>, p: any) => {
      const cat = p.category;
      if (cat?._id && cat?.name && !map.has(cat._id)) {
        map.set(cat._id, { _id: cat._id, name: cat.name });
      }
      return map;
    }, new Map()).values()
  ).sort((a: any, b: any) => a.name.localeCompare(b.name, 'ar'));
  
  const [activeTab, setActiveTab] = useState<string>('الكل')
  const [selectedProduct, setSelectedProduct] = useState<any>(null)

  const filteredProducts = activeTab === 'الكل' 
    ? products 
    : products.filter((p: any) => p.category?._id === activeTab || p.category?.name === activeTab);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-sans text-gray-900 scroll-smooth bg-[#0a0a0c]">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between px-6 py-4 md:px-12 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center">
          <Link href="/" className="brand-text text-white text-2xl md:text-3xl whitespace-nowrap transition-transform hover:scale-105 active:scale-95 py-2 font-black uppercase tracking-tighter">
            {shortName}
          </Link>
        </div>
        <div className="hidden items-center gap-10 md:flex">
          <Link href="#products" className="text-sm font-black uppercase tracking-widest text-white/70 transition-colors hover:text-[#FF9900]">المنتجات</Link>
          <Link href="#why-us" className="text-sm font-black uppercase tracking-widest text-white/70 transition-colors hover:text-[#FF9900]">لماذا نحن؟</Link>
          <Link href="#contact" className="text-sm font-black uppercase tracking-widest text-white/70 transition-colors hover:text-[#FF9900]">اتصل بنا</Link>
        </div>
        <Link href="/login">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full border border-[#FF9900]/30 bg-[#FF9900]/5 px-6 py-2.5 text-xs font-black uppercase tracking-widest text-[#FF9900] shadow-lg shadow-[#FF9900]/10 transition-all hover:bg-[#FF9900] hover:text-white"
          >
            دخول الإدارة
          </motion.button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/assets/showroom_hero.png" 
            alt="Luxury Showroom" 
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#0a0a0c]" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 container mx-auto px-6 text-center text-white"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-[#FF9900]/10 border border-[#FF9900]/20 text-[#FF9900] text-[10px] font-black uppercase tracking-[0.3em] mb-6"
          >
            التميز في التصميم والتنفيذ
          </motion.span>
          <h1 className="brand-text text-5xl md:text-8xl lg:text-9xl tracking-tighter leading-none mb-8 drop-shadow-2xl font-black">
            {companyName}
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl font-medium">
            {companyDescription}
          </p>
        </motion.div>
      </section>

      {/* Dynamic Product Catalog Section */}
      <section id="products" className="relative overflow-hidden bg-[#0a0a0c] py-24 min-h-[600px]">
        <Bubbles />
        <div className="relative z-10 container mx-auto px-6">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-16"
           >
              <h2 className="mb-4 text-4xl font-black md:text-6xl text-white brand-text">
                كتالوج <span className="text-[#FF9900]">المعروضات</span>
              </h2>
              <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-transparent via-[#FF9900] to-transparent mb-8" />
              
              {/* Category Filter Tabs */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
                 <button
                    onClick={() => setActiveTab('الكل')}
                    className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                      activeTab === 'الكل' 
                      ? 'bg-[#FF9900] text-white shadow-lg shadow-[#FF9900]/20' 
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/5'
                    }`}
                 >
                   الكل
                 </button>
                 {dynamicCategories.map((cat) => (
                   <button
                    key={cat._id}
                    onClick={() => setActiveTab(cat._id)}
                    className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                      activeTab === cat._id 
                      ? 'bg-[#FF9900] text-white shadow-lg shadow-[#FF9900]/20' 
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/5'
                    }`}
                   >
                     {cat.name}
                   </button>
                 ))}
              </div>
           </motion.div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14">
              {filteredProducts.map((product: any, idx: number) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -15 }}
                  onClick={() => setSelectedProduct(product)}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl group flex flex-col transition-all duration-500 hover:border-[#FF9900]/30 cursor-pointer"
                >
                  {/* Product Image */}
                  <div className="relative h-80 w-full bg-black/40 overflow-hidden flex items-center justify-center">
                    {(product.mainImage || product.imageUrl) ? (
                      <img 
                        src={product.mainImage || product.imageUrl} 
                        alt={product.name} 
                        className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-4 text-white/10 group-hover:text-[#FF9900]/20 transition-colors duration-500">
                        <div className="relative">
                          <Package size={80} strokeWidth={1} />
                          <motion.div 
                            animate={{ opacity: [0.2, 0.5, 0.2] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 bg-[#FF9900] blur-[40px] opacity-20 rounded-full"
                          />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Premium Selection</span>
                      </div>
                    )}
                    <div className="absolute top-6 right-6">
                       <span className="bg-[#FF9900] text-white px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                         {product.category?.name || "Premium"}
                       </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-10 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-black text-white brand-text pr-4">{product.name}</h3>
                      <div className="h-12 w-12 bg-[#FF9900]/10 rounded-2xl flex items-center justify-center text-[#FF9900] border border-[#FF9900]/20">
                         <Sparkles size={22} />
                      </div>
                    </div>
                    
                    <p className="text-gray-500 font-bold text-sm mb-8 flex-1 line-clamp-2 text-right">
                       {product.description || `كود المنتج: ${product.sku} | جودة تصنيع فائقة ومعايير عالمية`}
                    </p>

                    <div className="flex items-center justify-between pt-8 border-t border-white/5">
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">السعر التقريبي</span>
                          <span suppressHydrationWarning className="text-3xl font-black text-[#FF9900]">
                             {product.prices?.retail?.toLocaleString('en-US')} <span className="text-xs text-white/50">ج.م</span>
                          </span>
                       </div>
                       <div className="h-14 w-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white transition-all group-hover:bg-[#FF9900] group-hover:scale-110 shadow-lg group-hover:border-[#FF9900]/50">
                          <ChevronRight size={28} />
                       </div>
                    </div>
                  </div>
                </motion.div>
              ))}
           </div>

           {filteredProducts.length === 0 && (
              <div className="text-center py-32 bg-white/5 backdrop-blur-md rounded-[3rem] border border-dashed border-white/10">
                 <div className="h-24 w-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Package size={48} className="text-gray-600" />
                 </div>
                 <p className="text-2xl font-black text-gray-500 uppercase tracking-widest">قريباً.. مجموعتنا الجديدة</p>
                 <p className="text-gray-600 mt-2">نحن نجهز الكتالوج بأحدث الموديلات العالمية لهذه الفئة.</p>
              </div>
           )}
        </div>
      </section>

      {/* Product Breakdown Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-6xl max-h-[90vh] bg-[#0a0a0c] rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-8 left-8 z-10 h-12 w-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-red-500 transition-all"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                 {/* Left: Product Hero */}
                 <div className="h-[400px] lg:h-auto relative flex items-center justify-center bg-black/60">
                    {(selectedProduct.mainImage || selectedProduct.imageUrl) ? (
                       <img src={selectedProduct.mainImage || selectedProduct.imageUrl} className="h-full w-full object-cover" alt={selectedProduct.name} />
                    ) : (
                       <div className="flex flex-col items-center justify-center gap-6 text-white/5">
                          <Package size={120} strokeWidth={0.5} />
                          <span className="text-xs font-black uppercase tracking-[0.5em] opacity-20 italic">Studio Showcase</span>
                       </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent" />
                    <div className="absolute bottom-12 right-12 text-right">
                       <h2 className="text-4xl md:text-6xl font-black text-white brand-text mb-4">{selectedProduct.name}</h2>
                       <p className="text-gray-400 font-bold max-w-md">{selectedProduct.description}</p>
                    </div>
                 </div>

                 {/* Right: Component Breakdown */}
                 <div className="p-8 md:p-16">
                    <h3 className="text-2xl font-black text-[#FF9900] mb-12 flex items-center gap-4">
                       <Package size={28} />
                       تفاصيل المكونات
                    </h3>

                    <div className="space-y-10">
                       {selectedProduct.components?.map((comp: any, idx: number) => (
                         <motion.div 
                           key={idx}
                           initial={{ opacity: 0, x: 20 }}
                           animate={{ opacity: 1, x: 0 }}
                           transition={{ delay: idx * 0.1 }}
                           className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/5 hover:border-[#FF9900]/20 transition-all group"
                         >
                            <div className="h-24 w-24 rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                               <img src={comp.image} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" alt={comp.name} />
                            </div>
                            <div className="flex-1">
                               <h4 className="text-xl font-black text-white mb-2">{comp.name}</h4>
                               <div className="flex flex-wrap gap-4">
                                  <span className="px-3 py-1 bg-white/5 rounded-lg text-[10px] font-black text-gray-400 uppercase tracking-widest border border-white/5">الأبعاد: {comp.dimensions}</span>
                                  <span className="px-3 py-1 bg-white/5 rounded-lg text-[10px] font-black text-[#FF9900] uppercase tracking-widest border border-[#FF9900]/10">الخامة: {comp.material}</span>
                               </div>
                            </div>
                         </motion.div>
                       ))}

                       {!selectedProduct.components?.length && (
                         <p className="text-gray-500 italic">لا توجد تفاصيل مكونات متاحة حالياً.</p>
                       )}
                    </div>

                    <div className="mt-16 pt-8 border-t border-white/5 flex items-center justify-between">
                       <div className="text-right">
                          <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">السعر التقريبي للمجموعة</p>
                          <p className="text-4xl font-black text-[#FF9900]">{selectedProduct.prices?.retail?.toLocaleString()} ج.م</p>
                       </div>
                       <Link href={WHATSAPP_SALES} target="_blank">
                         <button className="bg-[#FF9900] text-white px-10 py-5 rounded-full font-black text-lg shadow-xl shadow-[#FF9900]/20 hover:scale-105 active:scale-95 transition-all">اطلب الآن عبر واتساب</button>
                       </Link>
                    </div>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Why Choose Us Section */}
      <section id="why-us" className="relative py-24 bg-[#0a0a0c] border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "جودة الخامات", desc: "نستخدم أجود أنواع الأخشاب والأقمشة العالمية لضمان استدامة وفخامة منتجاتنا.", icon: ShieldCheck },
              { title: "تصنيع حسب الطلب", desc: "نحول رؤيتك إلى واقع من خلال ورشنا المتخصصة في تنفيذ التصاميم المخصصة.", icon: FactoryIcon },
              { title: "زيارة المعرض", desc: "تفضل بزيارة معرضنا الرئيسي لتجربة المنتجات على أرض الواقع ومعاينة الجودة بنفسك.", icon: MapPin }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group p-10 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:border-[#FF9900]/20 transition-all text-center"
              >
                <div className="h-20 w-20 mx-auto bg-[#FF9900]/10 rounded-[2rem] flex items-center justify-center text-[#FF9900] mb-8 group-hover:scale-110 transition-transform">
                  <feature.icon size={40} />
                </div>
                <h3 className="text-2xl font-black text-white mb-4 brand-text">{feature.title}</h3>
                <p className="text-gray-400 font-bold text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative py-24 bg-black border-t border-white/5 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF9900] to-transparent opacity-20" />
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
            <div className="space-y-8">
              <h2 className="brand-text text-4xl font-black text-white">{shortName}</h2>
              <p className="text-gray-500 font-bold leading-relaxed">
                رؤيتنا هي تقديم أثاث يجمع بين الفن والوظيفة، لنجعل من كل زاوية في منزلك أو مكتبك قصة فخر واعتزاز.
              </p>
              <div className="flex items-center gap-4">
                 {[Globe, Share2, MessageSquare].map((Icon, idx) => (
                   <Link key={idx} href="#" className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#FF9900] hover:bg-white/10 transition-all">
                     <Icon size={20} />
                   </Link>
                 ))}
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-xs font-black text-white uppercase tracking-[0.3em] border-b border-white/10 pb-4 inline-block">روابط سريعة</h3>
              <ul className="space-y-4 text-gray-500 font-bold text-sm">
                <li><Link href="#products" className="hover:text-white transition-colors">كتالوج المنتجات</Link></li>
                <li><Link href="#why-us" className="hover:text-white transition-colors">من نحن</Link></li>
                <li><Link href="/login" className="hover:text-white transition-colors">بوابة الإدارة</Link></li>
              </ul>
            </div>

            <div className="space-y-8">
              <h3 className="text-xs font-black text-white uppercase tracking-[0.3em] border-b border-white/10 pb-4 inline-block">تواصل مباشر</h3>
              <ul className="space-y-6">
                 <li className="flex items-center gap-4 group cursor-pointer">
                    <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FF9900] group-hover:bg-[#FF9900] group-hover:text-white transition-all">
                       <Phone size={20} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">اتصل بنا</p>
                       <p className="text-white font-bold">{settings?.contactPhone || "+20 155 119 0990"}</p>
                    </div>
                 </li>
                 <li className="flex items-center gap-4 group cursor-pointer">
                    <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FF9900] group-hover:bg-[#FF9900] group-hover:text-white transition-all">
                       <Mail size={20} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">البريد الإلكتروني</p>
                       <p className="text-white font-bold">{settings?.contactEmail || "info@luxuryfurniture.com"}</p>
                    </div>
                 </li>
              </ul>
            </div>
          </div>

          <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6 text-gray-600 text-xs font-black uppercase tracking-widest">
              <Link href="#" className="hover:text-white transition-colors">سياسة الخصوصية</Link>
              <Link href="#" className="hover:text-white transition-colors">الشروط والأحكام</Link>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2 text-sm font-medium">
              <div dir="ltr" className="flex items-center gap-3 bg-white/[0.03] px-4 py-2 rounded-xl border border-white/5 hover:bg-white/5 transition-colors cursor-default">
                 <span className="text-[10px] text-white/20 font-black uppercase tracking-[0.2em]">⚡ Powered By</span>
                 <span className="font-black text-[#FF9900] uppercase tracking-[0.1em] text-[10px]">ORCA FLOW</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
