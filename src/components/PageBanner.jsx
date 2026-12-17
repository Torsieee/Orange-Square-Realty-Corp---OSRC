import Skyline from './Skyline.jsx'

export default function PageBanner({ title, text }) {
  return (
    <section className="banner">
      <Skyline color="#ffffff" opacity={0.07} />
      <span className="banner-square" aria-hidden="true" />
      <div className="wrap banner-inner">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  )
}
