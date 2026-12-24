import { CallToAction } from '@/components/CallToAction'
import { Conditions } from '@/components/Conditions'
import { CustomDesign } from '@/components/CustomDesign'
import { Examples } from '@/components/Examples'
import { Faqs } from '@/components/Faqs'
import { Hero } from '@/components/Hero'
import { HowItWorks } from '@/components/HowItWorks'
import { PackageBuilder } from '@/components/PackageBuilder'
import { SecondaryFeatures } from '@/components/SecondaryFeatures'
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
      <SecondaryFeatures />
      <HowItWorks />
      <CustomDesign />
      <Faqs />
      <Conditions />
      <CallToAction />
    </>
  )
}
