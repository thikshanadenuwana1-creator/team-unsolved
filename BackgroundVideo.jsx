// Shared, persistent background video for the ENTIRE website.
// Mounted once at the App level, so it keeps playing while visitors
// navigate between Home / Register / Admin without restarting.
const VIDEO_URL = 'https://qu.ax/cO9vq'

export default function BackgroundVideo() {
  return (
    <div className="bg-video" aria-hidden="true">
      <video
        className="bg-video__media"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      {/* Soft lavender overlay keeps text readable while the video shows through */}
      <div className="bg-video__overlay" />
    </div>
  )
}
