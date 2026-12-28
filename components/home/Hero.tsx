'use client'

import Image from 'next/image'
import Link from 'next/link'
import { openInstagramDM } from '@/lib/instagram'

function AndroidMark() {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M7.2 8.1 5.5 5.3l.9-.5 1.8 2.9a8.2 8.2 0 0 1 7.6 0l1.8-2.9.9.5-1.7 2.8a7 7 0 0 1 3.3 5.8H3.9a7 7 0 0 1 3.3-5.8ZM8 10.8a.8.8 0 1 0 0-1.6.8.8 0 0 0 0 1.6Zm8 0a.8.8 0 1 0 0-1.6.8.8 0 0 0 0 1.6ZM4 15h16v2.2a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 17.2V15Zm2 4.5h1.5V22H6v-2.5Zm10.5 0H18V22h-1.5v-2.5Z"/></svg>
}
function GithubMark() {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.5 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.4.1-3 0 0 1-.3 3.1 1.2a10.8 10.8 0 0 1 5.7 0c2.2-1.5 3.1-1.2 3.1-1.2.6 1.6.2 2.7.1 3 .8.8 1.2 1.8 1.2 3 0 4.2-2.6 5.2-5.2 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z"/></svg>
}

export default function Hero() {
  return (
    <section className="relative isolate min-h-[calc(100svh-4.5rem)] overflow-hidden bg-[#171426] px-5 pb-10 pt-24 text-white md:px-10 md:py-16 lg:px-16 lg:pb-8 lg:pt-28">
      <div className="hero-noise absolute inset-0 -z-20" />
      <div className="absolute -left-40 top-12 -z-10 h-[34rem] w-[34rem] rounded-full bg-violet-700/20 blur-[120px]" />
      <div className="absolute -bottom-48 right-[8%] -z-10 h-[34rem] w-[34rem] rounded-full bg-fuchsia-600/20 blur-[130px]" />
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.24em] text-violet-200/75 md:mb-2">
          <span className="h-px w-8 bg-violet-400" /> Independent builder <span className="text-white/30">/</span> India
        </div>
        <h1 className="relative z-10 mb-5 text-[clamp(4.7rem,17vw,6.5rem)] font-black leading-[.78] tracking-[-.09em] text-white md:mb-8 md:whitespace-nowrap md:text-[clamp(7rem,13.6vw,12.5rem)]">
          <span className="block md:inline">MOHD</span>
          <span className="block text-[#cbb5ff] md:ml-[.13em] md:inline">HAZIQ<span className="hidden text-fuchsia-300 md:inline">.</span></span>
        </h1>

        <div className="grid items-center gap-2 lg:grid-cols-[.86fr_1.14fr] lg:gap-5">
          <div className="relative z-20 max-w-[570px] pb-3 md:pb-8 lg:pb-14">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-violet-200 md:text-sm">Full-stack · Web · Android</p>
            <h2 className="max-w-xl text-[clamp(1.55rem,4vw,2.8rem)] font-bold leading-[1.08] tracking-[-.045em] text-white">I build digital products that move businesses forward.</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/60 md:text-base">Fast websites, custom web apps and native Android applications—designed with care and built to ship.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/projects" className="group inline-flex items-center gap-2 rounded-full bg-[#8b5cf6] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_35px_rgba(139,92,246,.28)] transition hover:-translate-y-0.5 hover:bg-violet-500 md:px-6 md:py-3.5 md:text-base">View selected work <span className="transition group-hover:translate-x-1" aria-hidden="true">↗</span></Link>
              <button onClick={() => openInstagramDM('Hi Haziq, I would like to discuss a website or app project.')} className="text-sm font-semibold text-white/70 underline decoration-white/30 underline-offset-4 transition hover:text-white">Message me</button>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-white/45 md:mt-9 md:text-xs"><span>Lucknow, India</span><span className="h-1 w-1 rounded-full bg-violet-300"/><span>Web · Android · Windows Desktop</span></div>
          </div>

          <div className="relative mx-auto mt-2 flex aspect-[1.08] w-full max-w-[700px] items-center justify-center lg:mt-0 lg:justify-end">
            <div className="hero-orbit absolute inset-[7%] rounded-[48%] border border-white/10" />
            <div className="hero-orbit hero-orbit-delayed absolute inset-[14%] rounded-[46%] border border-violet-300/15" />
            <div className="absolute left-[13%] top-[13%] h-[72%] w-[76%] rounded-[48%_52%_38%_62%/43%_44%_56%_57%] bg-gradient-to-br from-[#a855f7]/90 via-[#7c3aed]/85 to-[#4c1d95]/80 blur-[1px] shadow-[0_25px_100px_rgba(124,58,237,.42)]" />
            <svg className="cinematic-ribbon absolute inset-0 h-full w-full" viewBox="0 0 700 560" fill="none" aria-hidden="true"><path d="M40 365C145 350 163 275 273 294C374 311 382 414 497 399C609 384 671 319 623 261C582 211 526 238 466 278C400 321 348 310 329 248C305 169 390 112 484 138C536 152 555 179 577 191" stroke="url(#ribbon)" strokeWidth="48" strokeLinecap="round"/><defs><linearGradient id="ribbon" x1="56" y1="374" x2="574" y2="162" gradientUnits="userSpaceOnUse"><stop stopColor="#d8b4fe"/><stop offset=".42" stopColor="#a855f7"/><stop offset="1" stopColor="#7c3aed"/></linearGradient></defs></svg>
            <div className="absolute bottom-[2%] right-[13%] z-10 h-[92%] w-[52%] overflow-hidden rounded-[48%_48%_18%_18%/28%_28%_12%_12%] border border-white/15 bg-[#100e17] shadow-[0_24px_70px_rgba(0,0,0,.28)]"><Image src="/images/haziq-portrait-hero.webp" alt="Mohd Haziq, portrait" width={619} height={1100} priority sizes="(max-width: 1024px) 54vw, 34vw" className="h-full w-full object-cover object-[center_28%] grayscale [mask-image:linear-gradient(to_bottom,black_92%,transparent_100%)]" /><div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-violet-950/20" /></div>
            <div className="absolute left-[1%] top-[24%] z-20 rounded-2xl border border-white/50 bg-white/95 px-4 py-3 text-gray-900 shadow-xl animate-float"><div className="text-[10px] font-bold uppercase tracking-widest text-violet-600">Building</div><div className="mt-1 text-sm font-bold">Useful products</div></div>
            <div className="absolute bottom-[13%] right-[0%] z-20 rounded-2xl border border-white/50 bg-white/95 px-3 py-2.5 text-gray-900 shadow-xl animate-float md:px-4 md:py-3" style={{animationDelay:'1.2s'}}><div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-sm font-black text-violet-700">&lt;/&gt;</span><span><span className="block text-xs font-bold">End-to-end</span><span className="block text-[10px] text-gray-500">Design → Launch</span></span></div></div>
            <div className="absolute right-[2%] top-[11%] z-20 rounded-full border border-white/20 bg-[#241a38]/90 px-3 py-2 text-[10px] font-semibold text-violet-100 backdrop-blur md:px-4 md:text-xs">Next.js · Kotlin · Electron</div>
            <div className="absolute bottom-[5%] left-[17%] z-20 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/50 bg-white text-[10px] font-black text-blue-700 shadow-lg md:h-12 md:w-12 md:text-xs" aria-label="JavaScript">JS</div>
            <div className="absolute left-[6%] bottom-[31%] z-20 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/50 bg-[#dff7e7] text-[#247a43] shadow-lg md:h-11 md:w-11" aria-label="Android"><AndroidMark /></div>
            <div className="absolute right-[9%] bottom-[34%] z-20 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/50 bg-white text-[#292333] shadow-lg md:h-11 md:w-11" aria-label="GitHub"><GithubMark /></div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[10px] uppercase tracking-[.24em] text-white/40 lg:flex"><span className="h-px w-10 bg-white/20"/>Scroll to explore<span className="h-px w-10 bg-white/20"/></div>
    </section>
  )
}
