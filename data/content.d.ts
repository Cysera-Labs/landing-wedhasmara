export type PackageCategory = 'Tour' | 'Hotel' | 'Tiket'

export interface TravelPackage {
  name: string
  category: PackageCategory
  location: string
  duration: string
  price: string
  gradient: string
}

export interface Testimonial {
  quote: string
  name: string
  detail: string
}

export interface Faq {
  question: string
  answer: string
}

export const WA_NUMBER: string
export const packages: TravelPackage[]
export const reasons: string[]
export const testimonials: Testimonial[]
export const faqs: Faq[]
