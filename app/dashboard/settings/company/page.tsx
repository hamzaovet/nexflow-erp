'use client'

import React, { useState, useEffect, useTransition } from 'react'
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Hash, 
  FileText, 
  UploadCloud, 
  CheckCircle2, 
  Loader2, 
  AlertCircle,
  X
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { getCompanySettings, updateCompanySettings } from '@/app/lib/actions/settings'

export default function CompanySettingsPage() {
  const [settings, setSettings] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [logoUrl, setLogoUrl] = useState('')
  const [ads, setAds] = useState<any[]>([])
  const { refresh } = useRouter()
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    fetchSettings()
  }, [])

  async function fetchSettings() {
    setLoading(true)
    const data = await getCompanySettings()
    setSettings(data)
    if (data?.companyLogoUrl) setLogoUrl(data.companyLogoUrl)
    setAds(data?.popupAds || [])
    setLoading(false)
  }

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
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
        setLogoUrl(result.url)
      } else {
        alert(result.error || 'Failed to upload logo.')
      }
    } catch (error) {
      console.error('Upload Error:', error)
      alert('Error: An unexpected error occurred during upload.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleAdArrayImageUpload = async (file: File, index: number) => {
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
        const updatedAds = [...ads]
        updatedAds[index].imageUrl = result.url
        setAds(updatedAds)
      } else {
        alert(result.error || 'Failed to upload ad image.')
      }
    } catch (error) {
      console.error('Upload Error:', error)
      alert('Error: An unexpected error occurred during upload.')
    } finally {
      setIsUploading(false)
    }
  }

  const addAd = () => {
    setAds([...ads, { isActive: true, imageUrl: '', title: '', message: '' }])
  }

  const removeAd = (index: number) => {
    setAds(ads.filter((_, i) => i !== index))
  }

  const updateAdField = (index: number, field: string, value: any) => {
    const updatedAds = [...ads]
    updatedAds[index][field] = value
    setAds(updatedAds)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    
    // Identity & Branding
    if (logoUrl) formData.append('companyLogoUrl', logoUrl)
    
    // Multi-Ad Array Serialization Fix
    formData.append('popupAds_json', JSON.stringify(ads))

    startTransition(async () => {
      const result = await updateCompanySettings(formData)
      if (result.success) {
        alert("✅ Campaign configurations synced successfully!")
        refresh() // Force router refresh to propagate changes
        fetchSettings() // Refresh local form state
      } else {
        alert("❌ Failed to commit changes: " + result.error)
      }
    })
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-48 gap-4">
        <Loader2 className="animate-spin text-[#FF9900]" size={48} />
        <p className="text-[#FF9900] font-black animate-pulse text-xl uppercase tracking-widest">Accessing Vault Identity...</p>
      </div>
    )
  }

  return (
    <div className="p-8 md:p-12 space-y-12">
      {/* Header Section */}
      <div className="flex items-center gap-8 bg-white/50 backdrop-blur-md p-10 rounded-[3rem] border border-white shadow-xl shadow-gray-100">
        <div className="h-20 w-20 bg-[#001F3F] rounded-3xl flex items-center justify-center text-[#FF9900] shadow-lg">
          <Building2 size={48} />
        </div>
        <div>
          <h1 className="text-5xl font-black text-gray-800 tracking-tight brand-text">Enterprise Identity</h1>
          <p className="text-gray-400 font-bold italic">Configure your white-label SaaS fingerprint for the global ERP dashboard.</p>
        </div>
      </div>

      <form 
        key={settings?._id || 'new'}
        onSubmit={handleSubmit} 
        className="grid grid-cols-1 lg:grid-cols-12 gap-12"
      >
        {/* Hidden Multi-Ad State Bridge */}
        <input type="hidden" name="popupAds_json" value={JSON.stringify(ads)} />

        {/* Left: Branding & Visuals (4 columns) */}
        <div className="lg:col-span-4 space-y-10">
          <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-gray-50 border border-gray-50">
            <h3 className="text-xl font-black text-gray-800 mb-8 flex items-center gap-3 brand-text border-b border-gray-50 pb-4">
              <div className="h-2 w-2 rounded-full bg-[#FF9900]" />
              Visual Branding
            </h3>
            
            <div className="relative group flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-200 rounded-[2.5rem] p-8 transition-all hover:border-[#FF9900] h-64 overflow-hidden mb-8">
              {logoUrl ? (
                <>
                  <img src={logoUrl} alt="Logo Preview" className="absolute inset-0 w-full h-full object-contain p-4" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <label className="cursor-pointer bg-white text-gray-800 px-6 py-2 rounded-xl font-black text-xs shadow-lg uppercase tracking-widest">Replace Logo</label>
                  </div>
                </>
              ) : isUploading ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="animate-spin text-[#FF9900]" size={40} />
                  <span className="text-xs font-black text-gray-400 uppercase italic">Uploading...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 text-gray-300 group-hover:text-[#FF9900] transition-colors">
                  <UploadCloud size={64} />
                  <span className="text-xs font-black uppercase italic tracking-widest">Upload Company Logo</span>
                </div>
              )}
              <input 
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                disabled={isUploading}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
            
            <p className="text-[10px] text-gray-400 font-bold italic leading-relaxed text-center px-4">
              This logo will be dynamically injected into all generated invoices, system reports, and the navigation sidebar.
            </p>
          </div>

          {/* Multi Pop-up Ad Manager */}
          <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-gray-50 border border-gray-50">
             <div className="flex items-center justify-between mb-8 border-b border-gray-50 pb-4">
                <h3 className="text-xl font-black text-gray-800 flex items-center gap-3 brand-text">
                  <div className="h-2 w-2 rounded-full bg-[#FF9900]" />
                  Pop-up Campaign Manager
                </h3>
                <button 
                  type="button"
                  onClick={addAd}
                  className="bg-[#001F3F] text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#FF9900] transition-colors"
                >
                  Add New Ad
                </button>
             </div>

             <div className="space-y-12">
                {ads.map((ad, idx) => (
                  <div key={idx} className="relative p-6 bg-gray-50/50 rounded-[2rem] border border-gray-100/50 space-y-6 group/ad">
                    <button 
                      type="button"
                      onClick={() => removeAd(idx)}
                      className="absolute -top-3 -right-3 h-8 w-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/ad:opacity-100 transition-opacity shadow-lg"
                    >
                      <X size={16} />
                    </button>

                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter italic">AD UNIT #{idx + 1}</span>
                       <div 
                        onClick={() => updateAdField(idx, 'isActive', !ad.isActive)}
                        className={`w-12 h-7 rounded-full p-1 cursor-pointer transition-all ${ad.isActive ? 'bg-[#FF9900]' : 'bg-gray-200'}`}
                      >
                        <motion.div 
                          animate={{ x: ad.isActive ? 20 : 0 }}
                          className="w-5 h-5 bg-white rounded-full shadow-sm" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                       {/* Image Upload for this Ad */}
                       <div className="relative group flex items-center justify-center bg-white border-2 border-dashed border-gray-200 rounded-3xl p-4 transition-all hover:border-[#FF9900] h-32 overflow-hidden">
                        {ad.imageUrl ? (
                          <>
                            <img src={ad.imageUrl} alt="Ad Preview" className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <label className="cursor-pointer bg-white text-gray-800 px-4 py-1.5 rounded-lg font-black text-[9px] shadow-lg uppercase">Change Creative</label>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-gray-300 group-hover:text-[#FF9900]">
                            <UploadCloud size={24} />
                            <span className="text-[8px] font-black uppercase italic tracking-widest">Ad Creative (Optional)</span>
                          </div>
                        )}
                        <input 
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (file) handleAdArrayImageUpload(file, idx)
                          }}
                          disabled={isUploading}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="space-y-1">
                          <label className="text-[9px] font-black text-gray-400 pl-1 uppercase tracking-widest">Ad Title (Optional)</label>
                          <input 
                            value={ad.title || ''}
                            onChange={(e) => updateAdField(idx, 'title', e.target.value)}
                            placeholder="Hook your audience..."
                            className="w-full bg-white border border-gray-100 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-[#FF9900]/20 focus:border-[#FF9900] transition-all font-bold text-gray-800 text-sm"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-black text-gray-400 pl-1 uppercase tracking-widest">Ad Message (Optional)</label>
                          <textarea 
                            value={ad.message || ''}
                            onChange={(e) => updateAdField(idx, 'message', e.target.value)}
                            rows={2}
                            placeholder="Detailed marketing copy..."
                            className="w-full bg-white border border-gray-100 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-[#FF9900]/20 focus:border-[#FF9900] transition-all font-bold text-gray-800 text-sm resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {ads.length === 0 && (
                  <div className="py-12 flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-[2rem] gap-4">
                     <AlertCircle className="text-gray-200" size={48} />
                     <p className="text-gray-300 font-bold italic uppercase tracking-widest text-[10px]">No active campaigns configured.</p>
                  </div>
                )}
             </div>

             <div className="mt-8 flex items-center gap-2 text-[8px] text-gray-300 font-black uppercase italic px-2">
                <Globe size={12} className="text-[#FF9900]" />
                Ads rotate every 60 seconds on the public landing page.
             </div>
          </div>
        </div>

        {/* Right: Core Identity Data (8 columns) */}
        <div className="lg:col-span-8 space-y-10">
          <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-gray-50 border border-gray-50">
            <h3 className="text-xl font-black text-gray-800 mb-8 flex items-center gap-3 brand-text border-b border-gray-50 pb-4">
               <div className="h-2 w-2 rounded-full bg-[#FF9900]" />
               Company Legal & Contact Details
            </h3>

            <div className="space-y-8">
              {/* Primary Name */}
              <div className="space-y-4">
                <label className="text-[11px] font-black text-gray-400 pl-2 uppercase tracking-widest">Legal Trading Name</label>
                <div className="relative">
                  <Building2 className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={24} />
                  <input 
                    name="companyName"
                    required
                    defaultValue={settings?.companyName || ''}
                    placeholder="Ex: Acme Dynamics Global"
                    className="w-full bg-gray-50 border border-gray-100 rounded-3xl py-5 pl-16 pr-8 outline-none focus:ring-2 focus:ring-[#001F3F]/20 focus:border-[#001F3F] transition-all font-black text-gray-800 text-lg shadow-inner"
                  />
                </div>
              </div>

              {/* Legal Identifiers */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-gray-400 pl-2 uppercase tracking-widest">Tax Identity Number</label>
                  <div className="relative">
                    <Hash className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                    <input 
                      name="taxNumber"
                      defaultValue={settings?.taxNumber || ''}
                      placeholder="000-000-000"
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-14 pr-8 outline-none focus:ring-2 focus:ring-[#001F3F]/20 focus:border-[#001F3F] transition-all font-black text-gray-800"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-gray-400 pl-2 uppercase tracking-widest">Commercial Register (CR)</label>
                  <div className="relative">
                    <FileText className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                    <input 
                      name="commercialRegister"
                      defaultValue={settings?.commercialRegister || ''}
                      placeholder="CR-123456"
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-14 pr-8 outline-none focus:ring-2 focus:ring-[#001F3F]/20 focus:border-[#001F3F] transition-all font-black text-gray-800"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-gray-400 pl-2 uppercase tracking-widest">Operations Hotline</label>
                  <div className="relative">
                    <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                    <input 
                      name="contactPhone"
                      defaultValue={settings?.contactPhone || ''}
                      placeholder="+20 123 4567 890"
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-14 pr-8 outline-none focus:ring-2 focus:ring-[#001F3F]/20 focus:border-[#001F3F] transition-all font-black text-gray-800"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-gray-400 pl-2 uppercase tracking-widest">Official Support Email</label>
                  <div className="relative">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                    <input 
                      name="contactEmail"
                      defaultValue={settings?.contactEmail || ''}
                      placeholder="admin@yourcompany.com"
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-14 pr-8 outline-none focus:ring-2 focus:ring-[#001F3F]/20 focus:border-[#001F3F] transition-all font-black text-gray-800"
                    />
                  </div>
                </div>
              </div>

              {/* Physical Address */}
              <div className="space-y-4">
                <label className="text-[11px] font-black text-gray-400 pl-2 uppercase tracking-widest">Headquarters Address</label>
                <div className="relative">
                  <MapPin className="absolute left-6 top-6 text-gray-300" size={24} />
                  <textarea 
                    name="address"
                    rows={4}
                    defaultValue={settings?.address || ''}
                    placeholder="Street, City, Industrial Zone..."
                    className="w-full bg-gray-50 border border-gray-100 rounded-3xl py-5 pl-16 pr-8 outline-none focus:ring-2 focus:ring-[#001F3F]/20 focus:border-[#001F3F] transition-all font-black text-gray-800 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Syncing CTA */}
            <div className="mt-12 pt-10 border-t border-gray-50">
               <button 
                type="submit"
                disabled={isPending}
                className="w-full bg-[#001F3F] text-white py-6 rounded-[2rem] text-2xl font-black shadow-2xl shadow-blue-900/30 active:scale-95 transition-all flex items-center justify-center gap-4 hover:bg-[#002f5e] border-2 border-white/5"
               >
                 {isPending ? (
                   <>
                    <Loader2 className="animate-spin" size={32} />
                    <span className="brand-text">Synchronizing Global Identity...</span>
                   </>
                 ) : (
                   <>
                    <CheckCircle2 size={32} className="text-[#FF9900]" />
                    <span className="brand-text">SATA COMMITTED: Update White-Label Hub</span>
                   </>
                 )}
               </button>
               <div className="mt-6 flex items-center justify-center gap-2 text-gray-300 text-xs font-black uppercase italic tracking-widest">
                  <Globe size={14} />
                  Propagating changes to all multitenant interface touchpoints
               </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
