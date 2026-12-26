export default function Watermark() {
  return (
    <div
      style={{
        position: "fixed",
        bottom: "10px",
        right: "12px",
        fontSize: "11px",
        color: "#9b59b6",
        opacity: 0.6,
        zIndex: 999,
        pointerEvents: "none",
      }}
    >
      TEAM UNSOLVED
    </div>
  );
}
