export default function HeroSection() {
  return (
    <section
      id="admissions"
      className="relative isolate w-full overflow-hidden bg-slate-100"
    >
      <div className="relative h-[min(820px,calc(100svh-120px))] min-h-[620px] max-md:h-[760px] max-sm:h-[720px]">
        <video
          className="absolute inset-0 z-[1] h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/About3.jpg"
          aria-label="Aerial view of the PSG College of Technology campus"
        >
          <source src="/assets/background.mp4" type="video/mp4" />
        </video>

      </div>
    </section>
  );
}