import { CallToAction } from '@/components/CallToAction'
import { Examples } from '@/components/Examples'
import { Faqs } from '@/components/Faqs'
import { Hero } from '@/components/Hero'
import { PackageBuilder } from '@/components/PackageBuilder'
import { Sections } from '@/components/Sections'
import { Services } from '@/components/Services'
import { Validity } from '@/components/Validity'

export default function Home() {
  return (
    <>
      <Hero />
      <Examples />
      <Services />
      <Sections />
      <PackageBuilder />
      <Validity />
      <Faqs />
      <CallToAction />
    </>
  )
}
