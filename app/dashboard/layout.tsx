'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { 
  Home, 
  Factory, 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  LogOut, 
  User,
  Users,
  Bell,
  Search,
  Menu,
  Wallet,
  Settings,
  Layers,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  X
} from 'lucide-react'
import { getCompanySettings } from '@/app/lib/actions/settings'
import GlobalTrialBanner from '@/components/GlobalTrialBanner'

// Constants
const BRAND_NAVY = "#001F3F"
const BRAND_ORANGE = "#FF9900"
const SIDEBAR_BG = "#001F3F"

const navLinks = [
  { name: "الرئيسية", href: "/dashboard", icon: Home },
  { name: "التصنيع والخامات", href: "/dashboard/manufacturing", icon: Factory },
  { name: "المنتجات والمخزون", href: "/dashboard/products", icon: Package },
  { name: "فواتير المبيعات", href: "/dashboard/sales", icon: ShoppingCart },
  { name: "فواتير المشتريات", href: "/dashboard/purchases", icon: ShoppingCart },
  { name: "إدارة الموردين", href: "/dashboard/suppliers", icon: Users },
  { name: "إدارة العملاء والفروع", href: "/dashboard/customers", icon: Users },
  { name: "الخزينة والمصروفات", href: "/dashboard/treasury", icon: Wallet },
  { name: "التقارير والماليات", href: "/dashboard/reports", icon: TrendingUp },
  { name: "إدارة التصنيفات", href: "/dashboard/settings/categories", icon: Layers },
  { name: "إعدادات المنصة", href: "/dashboard/settings/company", icon: Settings },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [settings, setSettings] = React.useState<any>(null)

  React.useEffect(() => {
    getCompanySettings().then(data => {
      setSettings(data)
      
      // LICENSE & TRIAL PROTECTION ENGINE
      if (data) {
        const isLicensed = data.isLicensed || false
        const installationDate = data.installationDate || data.createdAt
        
        const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000
        const isTrialExpired = !isLicensed && (Date.now() - new Date(installationDate).getTime() > sevenDaysInMs)

        if (isTrialExpired) {
          console.warn("🛡️ [NexFlow-License] Trial Expired. Redirecting to Activation Hub.")
          router.push('/activate')
        }
      }
    })
  }, [router])

  return (
    <div className="flex h-screen w-full bg-gray-50 font-sans" dir="rtl">
      {/* Sidebar (Right) */}
      <aside 
        className="hidden md:flex flex-col w-72 h-full text-white shrink-0 border-l border-white/5 print:hidden"
        style={{ backgroundColor: SIDEBAR_BG }}
      >
        {/* Sidebar Header */}
        <div className="p-8 border-b border-white/5">
          <Link href="/dashboard" className="flex items-center gap-3 group">
             <div className="relative h-10 w-10 flex-shrink-0 bg-white rounded-lg p-1 group-hover:scale-105 transition-transform overflow-hidden">
                {settings?.companyLogoUrl ? (
                  <img 
                    src={settings.companyLogoUrl} 
                    alt="Company Logo" 
                    className="w-full h-full object-contain" 
                  />
                ) : (
                  <Image 
                      src="/assets/logo.png" 
                      alt="NexFlow ERP Logo" 
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain" 
                  />
                )}
             </div>
             <div className="flex flex-col overflow-hidden">
                <span className="text-xl font-black text-white brand-text whitespace-nowrap tracking-tighter truncate max-w-[150px]">
                  {settings?.companyName || "NexFlow"} {!settings?.companyLogoUrl && <span className="text-[#FF9900]">ERP</span>}
                </span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest leading-none font-bold">Cloud Management</span>
             </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {navLinks.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive 
                    ? "bg-[#FF9900] text-white shadow-lg shadow-[#FF9900]/20" 
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon 
                  size={22} 
                  className={isActive ? "text-white" : "text-gray-500 group-hover:text-[#FF9900] transition-colors"} 
                />
                <span className="font-bold">{link.name}</span>
              </Link>
            )
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-6 border-t border-white/5 space-y-4">
          {settings?.isLicensed && (
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck size={14} />
              <span>System Activated ✓</span>
            </div>
          )}
          <button 
             onClick={() => signOut({ callbackUrl: '/' })}
             className="flex w-full items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors font-bold group"
          >
            <LogOut size={22} className="group-hover:translate-x-1 transition-transform" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area (Left) */}
      <div className={`flex flex-col flex-1 h-full relative transition-all duration-500 ${settings?.installationDate ? "pt-24" : ""}`}>
        {/* Trial Countdown Banner (Fixed Force-Visibility) */}
        <GlobalTrialBanner isLicensed={false} installationDate={settings?.installationDate || new Date()} />

        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 relative z-40 print:hidden shrink-0">
          <div className="flex items-center gap-4">
             <button className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors">
                <Menu size={24} />
             </button>
             <h2 className="text-xl font-bold text-gray-800">
               {navLinks.find(link => pathname === link.href)?.name || "لوحة التحكم الرئيسية"}
             </h2>
          </div>

          <div className="flex items-center gap-6">
             {/* Search Bar - Hidden on small screens */}
             <div className="hidden lg:flex items-center bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 gap-3 w-72 focus-within:ring-2 focus-within:ring-[#D4AF37]/20 transition-all">
                <Search size={18} className="text-gray-400" />
                <input 
                   type="text" 
                   placeholder="ابحث هنا..." 
                   className="bg-transparent border-none outline-none text-sm w-full font-bold placeholder:text-gray-400"
                />
             </div>

             {/* Notifications */}
             <button className="relative p-2.5 text-gray-400 hover:bg-gray-50 hover:text-[#FF9900] rounded-xl transition-all">
                <Bell size={22} />
                <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-red-500 border-2 border-white rounded-full"></span>
             </button>

             {/* User Profile */}
             <div className="flex items-center gap-3 pr-6 border-r border-gray-200">
                <div className="hidden md:flex flex-col items-start translate-y-0.5">
                   <span className="text-sm font-black text-gray-800 uppercase">System Administrator</span>
                   <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Root Access</span>
                 </div>
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#001F3F] to-[#003366] flex items-center justify-center text-white shadow-md shadow-blue-900/20">
                   <User size={24} />
                </div>
             </div>
          </div>
        </header>

        {/* Viewport Content */}
        <main className="flex-1 overflow-y-auto p-8 relative print:p-0 print:overflow-visible">
           <div className="max-w-[1600px] mx-auto">
             {children}
           </div>
        </main>
      </div>
    </div>
  )
}
