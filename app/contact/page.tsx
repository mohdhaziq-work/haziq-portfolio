import type { Metadata } from 'next'
import ContactInquiryForm from '@/components/contact/ContactInquiryForm'

export const metadata: Metadata = {
  title: 'Let’s Build Your Project',
  description:
    'Tell me about your website, web app or Android project. Request a free homepage mockup and discuss scope, timeline and budget.',
  openGraph: {
    title: 'Let’s Build Your Project',
    description: 'Project inquiry for websites, web apps and Android applications.',
    url: 'https://mohdhaziq-portfolio.onrender.com/contact',
  },
  alternates: { canonical: 'https://mohdhaziq-portfolio.onrender.com/contact' },
}

export default function ContactPage() {
  return (
    <main className="pt-24">
      <section className="max-w-6xl mx-auto px-5 py-12">
        <div className="max-w-3xl">
          <p className="uppercase tracking-[.2em] text-xs font-bold text-violet-700">Project inquiry</p>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-950 mt-3">Let&apos;s Build Your Project</h1>
          <p className="text-lg leading-8 text-gray-600 mt-5">
            Share a few details and send directly via Gmail, your email app, or Instagram DM. No account or login required.
          </p>
        </div>
        <ContactInquiryForm />
      </section>
    </main>
  )
}
