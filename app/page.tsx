import React from 'react'
import LandingContent from '@/app/components/landing/LandingContent'
import { getStorefrontProducts } from '@/app/lib/actions/products'
import { getCompanySettings } from '@/app/lib/actions/settings'

// FORCE METADATA FOR SEO
export const metadata = {
  title: "ORCA FLOW | الإدارة الصناعية واللوجستية",
  description: "عصب الإدارة الصناعية واللوجستية. السيطرة التامة من خط الإنتاج إلى رف المعرض.",
}

export default async function LandingPage() {
  // Fetch storefront data
  const [products, settings] = await Promise.all([
    getStorefrontProducts(),
    getCompanySettings(),
  ])

  return (
    <main>
      <LandingContent products={products} settings={settings} />
    </main>
  )
}

