import { MetadataRoute } from 'next'
const base='https://mohdhaziq-portfolio.onrender.com'
export default function sitemap():MetadataRoute.Sitemap{return [
 {url:base,lastModified:new Date(),changeFrequency:'weekly',priority:1},
 ...[ ['/projects',.95],['/services',.9],['/about',.85],['/free-mockup',.8],['/contact',.8],['/designs',.7],['/blog',.65],['/privacy-policy',.3],['/terms-of-service',.3] ] .map(([path,priority])=>({url:`${base}${path}`,lastModified:new Date(),changeFrequency:'monthly' as const,priority:Number(priority)})),
]}
