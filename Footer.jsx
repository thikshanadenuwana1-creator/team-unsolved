import Watermark from './Watermark.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <h2 className="footer__title">TEAM UNSOLVED</h2>
        <p className="footer__est">ESTABLISHED 2027</p>
        <div className="footer__rule" />
        <p className="footer__credit">Created by: <span className="footer__creator">𝕯𝖊𝖓𝖚 🩷!</span></p>
      </div>
      <Watermark />
    </footer>
  )
}
