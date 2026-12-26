
export default function BackgroundVideo() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        zIndex: -1,
        pointerEvents: "none",
      }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      >
        <source
          src="https://qu.ax/cO9vq"
          type="video/mp4"
        />
      </video>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(255,255,255,0.55)",
        }}
      />
    </div>
  );
}
