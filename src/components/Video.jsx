import { Play } from 'lucide-react'

// Turns a pasted link into something we can show. Supports YouTube, TikTok, Facebook and direct video files.
export function parseVideo(url) {
  const u = (url || '').trim()
  if (!u) return null
  let m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i)
  if (m) return { type: 'iframe', src: `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0`, vertical: /shorts\//i.test(u) }
  m = u.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/i)
  if (m) return { type: 'iframe', src: `https://www.tiktok.com/embed/v2/${m[1]}`, vertical: true }
  if (/facebook\.com|fb\.watch/i.test(u)) return { type: 'iframe', src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false`, vertical: false }
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(u) || u.startsWith('data:video') || u.includes('/storage/v1/object/public/')) return { type: 'file', src: u }
  return { type: 'link', src: u }
}

export default function Video({ url, poster }) {
  const v = parseVideo(url)
  if (!v) {
    return (
      <div className="video-frame video-empty">
        <span className="video-play"><Play size={30} fill="currentColor" /></span>
        <p>Your video will appear here.</p>
        <small>Add a YouTube, TikTok or Facebook link in the admin page.</small>
      </div>
    )
  }
  if (v.type === 'link') {
    return (
      <a className="video-frame video-empty" href={v.src} target="_blank" rel="noreferrer">
        <span className="video-play"><Play size={30} fill="currentColor" /></span>
        <p>Watch the video</p>
        <small>Opens in a new tab</small>
      </a>
    )
  }
  return (
    <div className={`video-frame${v.vertical ? ' video-vertical' : ''}`}>
      {v.type === 'file'
        ? <video src={v.src} poster={poster || undefined} controls playsInline preload="metadata" />
        : <iframe src={v.src} title="Company video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />}
    </div>
  )
}
