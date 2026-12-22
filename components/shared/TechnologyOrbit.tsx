import Image from "next/image";
const rings = [
  ["react", "nodejs", "typescript", "mongodb", "python", "postgresql"],
  [
    "nextjs",
    "docker",
    "laravel",
    "mysql",
    "redis",
    "git",
    "javascript",
    "flutter",
  ],
];

export function TechnologyOrbit({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="ox-orbit" aria-hidden="true">
        <Image
          src="/hero-orbit-orange.png"
          alt=""
          width={320}
          height={320}
          className="w-[55%]"
        />
        {rings.map((logos, n) => (
          <div key={n} className={`ox-ring ring-track-${n}`}>
            {logos.map((logo, i) => {
              const angle = (360 * i) / logos.length;
              return (
                <div
                  key={logo}
                  className="absolute inset-0"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <div
                    className="ox-seat"
                    style={{
                      transform: `translate(-50%, -50%) rotate(-${angle}deg)`,
                    }}
                  >
                    <div className="ox-logo">
                      <Image
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${logo}/${logo}-original.svg`}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <style>{`
.ox-orbit {
          position:relative; display:grid; place-items:center; width:min(84vw,360px);
          aspect-ratio:1; margin:32px auto 0; container-type:inline-size;
          background:radial-gradient(circle,#ffddca,transparent 68%);
        }
        .ox-ring,.ox-logo {animation:ox-spin var(--speed) linear infinite}
        .ox-ring {position:absolute;border-radius:50%;border:1px solid var(--orbit-border)}
        .ring-track-0 {inset:17%;--speed:35s}
        .ring-track-1 {inset:6%;--speed:50s;border:1px dashed var(--orbit-border-secondary)}
        .ox-seat {position:absolute;left:50%;top:0}
        .ox-logo {
          width:10cqw; aspect-ratio:1; border-radius:50%; display:grid;place-items:center;
          background:linear-gradient(145deg,#fff,#fff4f0);
          border:1px solid var(--orbit-border);box-shadow:var(--orbit-shadow);
        }
        .ox-logo img {width:56%;height:auto}
        .ring-track-1,.ring-track-0 .ox-logo {animation-direction:reverse}
        @keyframes ox-spin {to {transform:rotate(360deg)}}
        @media(hover:hover){
          .ox-orbit:hover :is(.ox-ring,.ox-logo){animation-play-state:paused}
        }
        @media(max-width:639px){
.ring-track-0 {--speed:40s}
          .ring-track-1 {--speed:55s}
        }
        @media(prefers-reduced-motion:reduce){
          .ox-orbit :is(.ox-ring,.ox-logo){animation:none}
        }
      `}</style>
    </div>
  );
}
