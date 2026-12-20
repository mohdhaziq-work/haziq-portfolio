import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore shipped web, Android and desktop applications by Mohd Haziq, alongside clearly labelled business website demos.',
  keywords: ['Mohd Haziq Projects', 'Haziq Portfolio Projects', 'Restaurant Website', 'Coaching Website', 'Gym Website', 'Web Developer Portfolio', 'Live Website Demos', 'Mohd Haziq Web Developer'],
  openGraph: {
    title: 'Projects by Mohd Haziq',
    description: 'Live website projects by Mohd Haziq. Restaurant, coaching, and gym websites.',
    url: 'https://mohdhaziq-portfolio.onrender.com/projects',
  },
  alternates: {
    canonical: 'https://mohdhaziq-portfolio.onrender.com/projects',
  },
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children
}
