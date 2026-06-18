import { Hero } from "@/components/home/hero"
import { CategorySection } from "@/components/home/category-section"
import { FeaturedSection } from "@/components/home/featured-section"
import { AboutSection } from "@/components/home/about-section"
import { Advantages } from "@/components/home/advantages"
import { NewsPreview } from "@/components/home/news-preview"
import { HonorsPreview } from "@/components/home/honors-preview"
import { ContactCta } from "@/components/home/contact-cta"

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedSection />
      <AboutSection />
      <Advantages />
      <NewsPreview />
      <HonorsPreview />
      <ContactCta />
    </>
  )
}
