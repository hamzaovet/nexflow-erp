'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Package, 
  ShoppingCart, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight,
  Loader2,
  Clock
} from 'lucide-react'
import { getDashboardStats } from '@/app/lib/actions/reports'
import { getSalesInvoices } from '@/app/lib/actions/sales'
import { useSession } from 'next-auth/react'

export default function DashboardPage() {
  const [statsData, setStatsData] = useState<any>(null)
  const [recentOrders, setRecentOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const { data: session } = useSession()

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      const [statsRes, salesRes] = await Promise.all([
        getDashboardStats(),
        getSalesInvoices()
      ])
      
      if (statsRes.success) setStatsData(statsRes.data)
      setRecentOrders(salesRes.slice(0, 5)) // Get 5 most recent
      setLoading(false)
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-48 gap-4">
        <Loader2 className="animate-spin text-[#FF9900]" size={48} />
        <p className="text-[#FF9900] font-black animate-pulse text-xl uppercase tracking-widest">Calculating Platform Vitals...</p>
      </div>
    )
  }

  const kpis = [
    { name: 'إجمالي المبيعات', value: `${(statsData?.netSales || 0).toLocaleString()} ج.م`, icon: TrendingUp, positive: true },
    { name: 'الطلبات (الفواتير)', value: (statsData?.totalOrdersCount || 0).toString(), icon: ShoppingCart, positive: true },
    { name: 'المخزون الكلي (قطعة)', value: (statsData?.totalStockPieces || 0).toLocaleString(), icon: Package, positive: false },
    { name: 'إجمالي العملاء', value: (statsData?.newCustomersCount || 0).toString(), icon: Users, positive: true },
  ]

  return (
    <div className="space-y-8" dir="rtl">
      {/* Welcome Section */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-gray-800 brand-text">
          أهلاً بك، {session?.user?.name || 'مدير النظام'} 👋
        </h1>
        <p className="text-gray-500 font-bold italic">
          هذا هو تقرير الأداء المباشر لنظام ORCA FLOW ERP بصلاحيات {(session?.user as any)?.role?.replace('_', ' ') || 'Admin'}.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col gap-4 hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center justify-between">
                <div className="p-4 rounded-2xl bg-gray-50 text-[#FF9900] group-hover:scale-110 transition-transform">
                  <Icon size={24} />
                </div>
                <div className="h-2 w-12 bg-gray-50 rounded-full overflow-hidden">
                   <div className="h-full bg-[#FF9900] w-1/2 rounded-full" />
                </div>
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-widest">{stat.name}</p>
                <p className="text-2xl font-black text-gray-800 brand-text">{stat.value}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 min-h-[400px]">
          <h3 className="text-xl font-black mb-8 brand-text flex items-center gap-2">
             <div className="h-2 w-2 rounded-full bg-[#FF9900]" />
             مخطط المبيعات اللحظي
          </h3>
          <div className="w-full h-64 flex flex-col items-center justify-center border-2 border-dashed border-gray-50 rounded-[2rem] bg-gray-50/30">
             <TrendingUp size={48} className="text-gray-200 mb-2" />
             <span className="text-gray-300 font-bold italic text-sm">الأداء البياني يتصاعد عند تسجيل الفواتير...</span>
          </div>
        </div>

        <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 min-h-[400px]">
          <h3 className="text-xl font-black mb-8 brand-text flex items-center gap-2">
             <div className="h-2 w-2 rounded-full bg-[#FF9900]" />
             آخر الفواتير 
          </h3>
          <div className="space-y-4">
             {recentOrders.length === 0 ? (
               <div className="py-20 text-center text-gray-300 font-bold italic">
                  لا توجد فواتير مسجلة حالياً.
               </div>
             ) : (
               recentOrders.map((order) => (
                  <div key={order._id} className="flex items-center justify-between p-5 bg-gray-50/50 rounded-2xl border border-gray-100 hover:bg-white transition-colors">
                     <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-[#FF9900] shadow-sm">
                           <Clock size={20} />
                        </div>
                        <div>
                           <p className="text-xs font-black text-gray-800">{order.customer?.name || "عميل نقدي"}</p>
                           <p className="text-[10px] text-gray-400 font-bold uppercase">{order.invoiceNumber}</p>
                        </div>
                     </div>
                     <div className="text-sm font-black text-gray-800">
                        {order.totalAmount.toLocaleString()} ج.م
                     </div>
                  </div>
               ))
             )}
          </div>
        </div>
      </div>
    </div>
  )
}
