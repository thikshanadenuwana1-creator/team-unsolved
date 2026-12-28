
export default function Navbar() {
  return (
    <>
      <style>{`
        .unsolved-navbar {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 18px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            120deg,
            rgba(12, 25, 47, 0.97),
            rgba(27, 43, 70, 0.96),
            rgba(13, 27, 49, 0.98)
          );
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(142, 203, 240, 0.25);
          box-shadow: 0 5px 22px rgba(0, 0, 0, 0.25);
        }

        .unsolved-navbar h2 {
          position: relative;
          display: inline-block;
          overflow: hidden;
          margin: 0;
          padding: 2px 5px;
          font-size: clamp(21px, 5vw, 30px);
          font-weight: 900;
          letter-spacing: 0.5px;
          color: #e7f4ff;
          text-shadow:
            0 0 8px rgba(142, 203, 240, 0.65),
            0 0 18px rgba(142, 203, 240, 0.3);
        }

        .unsolved-navbar h2::after {
          content: "";
          position: absolute;
          top: -30%;
          left: -100%;
          width: 55%;
          height: 160%;
          pointer-events: none;
          background: linear-gradient(
            110deg,
            transparent 0%,
            rgba(255, 255, 255, 0.08) 25%,
            rgba(255, 255, 255, 0.95) 50%,
            rgba(190, 231, 255, 0.35) 65%,
            transparent 100%
          );
          transform: skewX(-22deg);
          animation: glassShine 3.8s ease-in-out infinite;
        }

        @keyframes glassShine {
          0% {
            left: -100%;
          }
          45% {
            left: 150%;
          }
          100% {
            left: 150%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .unsolved-navbar h2::after {
            animation: none;
          }
        }
      `}</style>

      <nav className="unsolved-navbar">
        <h2>𝗧𝗲𝗮𝗺 𝗨𝗻𝘀𝗼𝗹𝘃𝗲𝗱 🤍!</h2>
      </nav>
    </>
  );
}
