'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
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
  ChevronRight
} from 'lucide-react'

// Constants
const BRAND_NAVY = "#001F3F"
const BRAND_ORANGE = "#FF9900"
const WHATSAPP_SALES = "https://wa.me/201551190990"

interface LandingContentProps {
  products: any[]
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

export default function LandingContent({ products }: LandingContentProps) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-sans text-gray-900 scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between px-6 py-4 md:px-12 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center">
          <Link href="/" className="brand-text text-white text-3xl md:text-4xl whitespace-nowrap transition-transform hover:scale-105 active:scale-95 py-2">
            NexFlow <span className="text-[#FF9900]">ERP</span>
          </Link>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          {[
            { name: 'الرئيسية', href: '#hero' },
            { name: 'منتجاتنا', href: '#products' },
            { name: 'المصنع', href: '#factory' },
            { name: 'تواصل معنا', href: '#contact' }
          ].map((item) => (
            <Link key={item.name} href={item.href} className="text-lg font-bold text-white transition-colors duration-300 hover:text-[#FF9900]">
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={WHATSAPP_SALES}
            target="_blank"
            className="flex items-center gap-2 rounded-full bg-[#FF9900] px-6 py-2.5 font-bold text-white transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-[#FF9900]/30"
          >
            <ShoppingCart size={20} />
            <span>ابدأ الآن</span>
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full border-2 border-white/20 px-6 py-2 font-bold text-white transition-all hover:bg-white/10 active:scale-95 backdrop-blur-sm"
          >
            <LayoutDashboard size={20} />
            <span>دخول الإدارة</span>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover -z-30">
          <source src="/assets/trailer.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60 -z-20" />

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: "easeOut" }}
           className="relative z-10 px-6 text-center text-white md:max-w-4xl"
        >
          <h1 className="brand-text text-6xl md:text-8xl lg:text-9xl tracking-tighter leading-none drop-shadow-2xl">
            <span className="text-[#FF9900]">NexFlow</span> <br className="md:hidden" />
            <span className="text-white">ERP</span>
          </h1>
          <p className="mx-auto mb-10 max-w-4xl text-lg leading-relaxed text-gray-200 md:text-xl font-medium">
            نظام NexFlow السحابي مصمم للتعامل مع ملايين العمليات بكفاءة عالية. نوفر لك بيئة معزولة تماماً تضمن سرية بياناتك المالية وسرعة فائقة في إدارة خطوط إنتاجك.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link href={WHATSAPP_SALES} target="_blank" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-xl font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
                >
                  تواصل معنا
                  <Send size={24} />
                </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Dynamic Product Catalog Section */}
      <section id="products" className="relative overflow-hidden bg-white py-24 min-h-[600px]">
        <Bubbles />
        <div className="relative z-10 container mx-auto px-6">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-20"
           >
              <h2 className="mb-4 text-4xl font-black md:text-6xl text-gray-900 brand-text">
                تصفح <span className="text-[#FF9900]">منتجاتنا</span>
              </h2>
              <div className="mx-auto h-1.5 w-32 rounded-full bg-[#FF9900] mb-8" />
              <p className="max-w-2xl mx-auto text-gray-500 font-bold text-xl px-4">
                أحدث الموديلات المصنعة بأعلى معايير الجودة
              </p>
           </motion.div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {products.map((product, idx) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-gray-100 border border-gray-100 group flex flex-col"
                >
                  {/* Product Image */}
                  <div className="relative h-72 w-full bg-gray-50 overflow-hidden">
                    <img 
                      src={product.imageUrl || "/assets/placeholder-product.png"} 
                      alt={product.name} 
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-6 right-6">
                       <span className="bg-[#001F3F] text-[#FF9900] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                         {product.category?.name || "عام"}
                       </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-black text-gray-800 brand-text pr-4">{product.name}</h3>
                      <div className="h-10 w-10 bg-[#FF9900]/10 rounded-xl flex items-center justify-center text-[#FF9900]">
                         <Package size={20} />
                      </div>
                    </div>
                    
                    <p className="text-gray-400 font-bold text-sm mb-6 flex-1 line-clamp-2 text-right">
                       كود: {product.sku} | {product.productType === 'manufactured' ? 'صناعة نكس فلو' : 'منتج تجاري'}
                    </p>

                    <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">سعر البيع</span>
                          <span suppressHydrationWarning className="text-2xl font-black text-[#001F3F]">
                             {product.prices?.retail?.toLocaleString('en-US')} <span className="text-xs text-[#FF9900]">ج.م</span>
                          </span>
                       </div>
                       <Link 
                          href={WHATSAPP_SALES}
                          target="_blank"
                          className="h-12 w-12 bg-[#001F3F] rounded-2xl flex items-center justify-center text-white transition-all hover:bg-[#FF9900] hover:scale-110 shadow-lg"
                       >
                          <ChevronRight size={24} />
                       </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
           </div>

           {products.length === 0 && (
              <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
                 <Package size={64} className="mx-auto text-gray-300 mb-4" />
                 <p className="text-xl font-bold text-gray-400">لا يوجد منتجات متاحة حالياً في الكتالوج.</p>
              </div>
           )}
        </div>
      </section>

      {/* Manufacturing Tone Features Section */}
      <section className="relative overflow-hidden bg-[#001F3F] py-24 md:py-32">
        <Bubbles />
        <div className="relative z-10 container mx-auto px-6">
          <div className="flex flex-col items-center gap-12 md:flex-row">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative flex h-[400px] w-full items-center justify-center md:w-1/2">
              <div className="relative h-80 w-80 rounded-[3rem] bg-gradient-to-br from-[#FF9900] to-[#FF6600] shadow-2xl shadow-[#FF9900]/20 flex items-center justify-center overflow-hidden">
                 <Zap size={140} className="text-white/20 absolute -right-4 -bottom-4 rotate-12" />
                 <LayoutDashboard size={120} className="text-white" />
                 <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full md:w-1/2 text-white">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-[#FF9900] backdrop-blur-md">
                 <ShieldCheck size={16} />
                 المعيار الذهبي لإدارة المصانع
              </div>
              <h2 className="mb-6 text-4xl font-black md:text-5xl brand-text">ذكاء فوري.. <br /><span className="text-[#00D1FF]">سيطرة كاملة.</span></h2>
              <p className="mb-8 text-lg leading-relaxed text-gray-300">نظام متكامل صمم لخدمة المصانع الحديثة. من أتمتة خطوط الإنتاج إلى التحليلات المالية المتقدمة، يوفر لك NexFlow الأدوات اللازمة للتفوق على المنافسين.</p>
              <div className="flex items-center gap-4">
                 <div className="h-1 bg-[#FF9900] w-20 rounded-full" />
                 <span className="text-[#FF9900] font-black text-xl italic uppercase tracking-widest">NexFlow ERP SYSTEMS</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scalability Section */}
      <section id="factory" className="relative overflow-hidden bg-[#1D1D1F] py-24 text-white">
        <div className="container relative mx-auto px-6">
          <div className="flex flex-col items-center gap-16 md:flex-row">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="w-full md:w-1/2">
               <div className="grid grid-cols-2 gap-4">
                  <div className="h-48 rounded-2xl bg-white/5 p-6 flex flex-col justify-end border border-white/10">
                     <History size={32} className="text-[#FF9900] mb-4" />
                     <div className="text-3xl font-black">99.9%</div>
                     <div className="text-gray-400">جاهزية النظام</div>
                  </div>
                  <div className="h-48 rounded-2xl bg-[#FF9900]/20 p-6 flex flex-col justify-end border border-[#FF9900]/30 mt-8">
                     <FactoryIcon size={32} className="text-[#FF9900] mb-4" />
                     <div className="text-3xl font-black text-[#FF9900]">توسع تلقائي</div>
                  </div>
               </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full md:w-1/2">
              <h2 className="mb-6 text-4xl font-black md:text-5xl brand-text">مصمم لإدارة المصانع الكبرى</h2>
              <p className="mb-8 text-xl leading-relaxed text-gray-400 text-right">نظام NexFlow السحابي مصمم للتعامل مع ملايين العمليات بكفاءة عالية. نوفر لك بيئة معزولة تماماً تضمن سرية بياناتك المالية وسرعة فائقة في إدارة خطوط إنتاجك.</p>
              <div className="space-y-4 text-gray-300">
                {[
                  "عزل وحماية تامة لبيانات شركتك",
                  "أتمتة كاملة لدورة التصنيع والإنتاج",
                  "أعلى معايير الأمان والتشفير العالمي"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 justify-end">
                    <span className="text-lg font-bold">{item}</span>
                    <div className="h-2 w-2 rounded-full bg-[#FF9900]" />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 flex flex-col items-center gap-6 rounded-3xl bg-[#FF9900]/10 border-2 border-[#FF9900]/30 p-8 text-center md:flex-row-reverse md:text-right"
          >
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF9900] shadow-lg shadow-[#FF9900]/20">
              <Zap size={32} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-[#FF9900] brand-text">بنية سحابية قابلة للتوسع</h3>
              <p className="text-lg font-bold">شغل مصنعك بالكامل على NexFlow. نظامنا يضمن لكل قسم في مؤسستك أداءً فائقاً وتجربة استخدام سلسة ومترابطة.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#001F3F] py-20 px-6 text-white text-right">
        <div className="container mx-auto">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="md:col-span-1">
              <div className="brand-text text-white text-3xl mb-6">NexFlow <span className="text-[#FF9900]">ERP</span></div>
              <p className="text-gray-400 leading-relaxed">الجيل الجديد من أنظمة تخطيط موارد المؤسسات. صمم للتوسع، وبني من أجل التميز.</p>
            </div>
            <div>
               <h4 className="mb-6 text-xl font-black brand-text">الروابط</h4>
               <ul className="space-y-4 font-bold text-gray-400">
                  <li><Link href="#hero">الرئيسية</Link></li>
                  <li><Link href="#products">الكتالوج</Link></li>
                  <li><Link href="#contact">الدعم الفني</Link></li>
               </ul>
            </div>
          </div>
          <div className="mt-20 border-t border-white/10 pt-8 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2 text-sm font-medium">
              <span className="text-gray-500">صمم للتوسع</span>
              <span className="font-black text-white">Powered by <b>Nexara FMW</b> <span className="text-[#FF9900]">⚡</span></span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
