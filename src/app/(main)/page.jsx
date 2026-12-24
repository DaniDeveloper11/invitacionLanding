import { CallToAction } from '@/components/CallToAction'
import { Examples } from '@/components/Examples'
import { Faqs } from '@/components/Faqs'
import { Hero } from '@/components/Hero'
import { PackageBuilder } from '@/components/PackageBuilder'
import { Services } from '@/components/Services'
import { Validity } from '@/components/Validity'

export default function Home() {
  return (
    <>
      <Hero />
      <Examples />
      <Services />
      <PackageBuilder />
      <Validity />
      <Faqs />
      <CallToAction />
    </>
  )
}
