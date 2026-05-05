import Image from "next/image"

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px]">
      {/* Splash blobs radiating from behind the phone */}
      <div aria-hidden className="pointer-events-none absolute -inset-16 -z-10">
        {/* Main splash blob - top right */}
        <div
          className="absolute -right-8 -top-6 h-44 w-44 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] bg-gradient-to-br from-accent/25 to-primary/10 blur-sm"
          style={{ transform: "rotate(-15deg)" }}
        />
        {/* Secondary splash - bottom left */}
        <div
          className="absolute -bottom-4 -left-10 h-36 w-36 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-gradient-to-tr from-primary/15 to-accent/10 blur-sm"
          style={{ transform: "rotate(25deg)" }}
        />
        {/* Thin splash streak - top left */}
        <div
          className="absolute -left-4 top-8 h-20 w-40 rounded-[50%_50%_50%_50%/80%_80%_20%_20%] bg-accent/12 blur-md"
          style={{ transform: "rotate(-35deg)" }}
        />
        {/* Small accent blob - right middle */}
        <div
          className="absolute -right-6 top-1/2 h-24 w-28 rounded-[30%_70%_70%_30%/50%_50%_50%_50%] bg-primary/10 blur-md"
          style={{ transform: "rotate(10deg)" }}
        />
        {/* Tiny splash detail - bottom right */}
        <div
          className="absolute -bottom-8 right-4 h-16 w-32 rounded-[70%_30%_50%_50%/50%_60%_40%_50%] bg-accent/15 blur-sm"
          style={{ transform: "rotate(-20deg)" }}
        />
      </div>

      {/* 3D perspective wrapper */}
      <div
        className="transition-transform duration-700 ease-out hover:scale-[1.02]"
        style={{ perspective: "1200px" }}
      >
        <div
          style={{
            transform: "rotateY(-4deg) rotateX(2deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Phone frame */}
          <div className="relative aspect-[9/19] w-full rounded-[2.75rem] border border-border bg-[#0c2624] p-2 shadow-[0_25px_60px_-15px_rgba(13,94,94,0.3),0_10px_30px_-10px_rgba(0,0,0,0.2)] ring-1 ring-black/5">
            {/* Inner screen wrapper */}
            <div className="relative h-full w-full overflow-hidden rounded-[2.25rem] bg-white">
              {/* Notch */}
              <div
                aria-hidden
                className="absolute left-1/2 top-1.5 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#0c2624]"
              />

              {/* App screenshot */}
              <Image
                src="/parksight-app-screenshot.png"
                alt="Aplikacja ParkSight – mapa parkingu z numerowanymi miejscami, licznikami WOLNE i ZAJĘTE oraz czasem aktualizacji"
                width={720}
                height={1520}
                priority
                className="h-full w-full select-none object-cover"
              />

              {/* Subtle screen shine */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[2.25rem]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 100%)",
                }}
              />
            </div>

            {/* Side reflection */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-px bottom-16 top-16 w-px"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.15) 30%, rgba(255,255,255,0.25) 50%, rgba(255,255,255,0.15) 70%, transparent 100%)",
              }}
            />
          </div>

          {/* 3D shadow layer beneath */}
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-4 left-4 right-4 h-12 rounded-[2rem] blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(13,94,94,0.2) 0%, transparent 70%)",
              transform: "translateZ(-40px)",
            }}
          />
        </div>
      </div>
    </div>
  )
}
