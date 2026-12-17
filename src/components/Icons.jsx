import { Facebook, Instagram, Youtube, House, Building2, LandPlot, Warehouse, Construction, Store } from 'lucide-react'

export function TikTok({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  )
}

export function XIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function Threads({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M17.6 8.3C16.8 4.9 14.8 3 12 3c-4 0-6.5 3-6.5 9s2.5 9 6.5 9c3.2 0 5.5-1.6 5.5-4.1 0-2.3-2-3.7-4.6-3.7-2.1 0-3.4 1-3.4 2.4 0 1.2 1 2 2.4 2 2.1 0 3.4-1.7 3.6-5.2" />
      <path d="M9.3 9.6C10 8.4 11.2 8 12.2 8c1.8 0 2.9 1 3.2 2.8" />
    </svg>
  )
}

export const productIcons = {
  house: House, building: Building2, land: LandPlot, townhouse: Warehouse, construction: Construction, store: Store,
}

export const socialList = [
  ['facebook', 'Facebook', Facebook],
  ['instagram', 'Instagram', Instagram],
  ['youtube', 'YouTube', Youtube],
  ['tiktok', 'TikTok', TikTok],
  ['twitter', 'X (Twitter)', XIcon],
  ['threads', 'Threads', Threads],
]

export function Socials({ contact, className = '' }) {
  return (
    <div className={`socials ${className}`}>
      {socialList.map(([key, label, Icon]) => contact[key] ? (
        <a key={key} href={contact[key]} target="_blank" rel="noreferrer" aria-label={label}><Icon size={20} /></a>
      ) : null)}
    </div>
  )
}
