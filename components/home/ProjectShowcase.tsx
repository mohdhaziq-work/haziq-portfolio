import Link from 'next/link'
import { PROJECTS, DEMO_WEBSITES } from '@/lib/constants'
import Section from '@/components/ui/Section'
import ProjectPreview from '@/components/projects/ProjectPreview'

export default function ProjectShowcase() {
  return (
    <>
      <Section id="work" background="white">
        <div className="text-center mb-12">
          <span className="section-overline">Proof of Work</span>
          <h2 className="text-display-md mt-2">Shipped products, real utility</h2>
          <p className="text-body-lg text-text-secondary mt-3">
            A selection of web, Android and desktop applications built to solve practical problems.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROJECTS.slice(0, 4).map((p) => (
            <article key={p.id} className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <ProjectPreview
                id={p.id}
                title={p.title}
                category={p.category}
                status={p.status}
                thumbnail={p.thumbnail}
                accent={p.accent}
                bgColor={p.bgColor}
                className="rounded-none border-0"
              />
              <div className="p-5">
                <span className="text-xs font-semibold text-blue-700">{p.category}</span>
                <h3 className="font-bold text-lg mt-2 text-gray-900">{p.title}</h3>
                <p className="text-sm text-gray-600 mt-2 line-clamp-3">{p.description}</p>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-sm font-semibold text-blue-700 hover:underline"
                  >
                    Visit live site ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/projects" className="btn-secondary px-8 py-3">
            View All Projects →
          </Link>
        </div>
      </Section>

      <Section background="surface">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="section-overline">Clearly labelled concepts</span>
            <h2 className="text-display-sm mt-2">Business Website Demos</h2>
            <p className="text-sm text-text-secondary mt-2">
              Interactive, mobile-first concept websites built to show real conversion features.
            </p>
          </div>
          <Link href="/projects#up-fsda-pharmacy" className="font-semibold text-accent hover:underline">
            Browse demos →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {DEMO_WEBSITES.map((p) => (
            <a
              key={p.id}
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-amber-800 rounded-full bg-amber-50 border border-amber-200/70 px-3 py-1">
                    Industry Demo
                  </span>
                  <span className="text-xs font-medium text-gray-500">{p.category.split('·')[0].trim()}</span>
                </div>
                <h3 className="font-bold text-xl mt-4 text-gray-900 group-hover:text-blue-700 transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {p.features.slice(0, 3).map((feat) => (
                    <span
                      key={feat}
                      className="rounded-full bg-gray-50 border border-gray-200 px-2.5 py-0.5 text-[11px] font-medium text-gray-700"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
              <span className="inline-block mt-5 text-sm font-semibold text-blue-700 group-hover:translate-x-0.5 transition-transform">
                Open interactive demo ↗
              </span>
            </a>
          ))}
        </div>
      </Section>
    </>
  )
}
