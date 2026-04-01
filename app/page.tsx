import React from 'react'
import LandingContent from '@/app/components/landing/LandingContent'
import { getProducts } from '@/app/lib/actions/products'

// FORCE METADATA FOR SEO
export const metadata = {
  title: 'NexFlow ERP | Intelligent Enterprise Management',
  description: 'The next generation of Intelligent ERP. Streamline your operations, automate manufacturing, and scale your business with the most advanced multi-tenant SaaS platform.',
}

export default async function LandingPage() {
  // 1. Connection Plumbing: Fetch real products from the MongoDB database
  const products = await getProducts()

  return (
    <main>
      {/* 2. Map the real database products to the landing page */}
      <LandingContent products={products} />
    </main>
  )
}
