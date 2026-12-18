import React, { useEffect, useState , useRef} from "react";
import Header from "./../components/Header.jsx";
import Footer from "./../components/Footer.jsx";
import { getHomepage } from "../api/client.js";
import { ArrowUpRight, CalendarDays, Download, FileText, Megaphone, Bell, Link2 , FileCheck2,  ExternalLink, MapPin,  Images, ChevronRight,} from "lucide-react";

import { GALLERY_IMAGES, IMAGES, downloads, quickliks , pastEvents, updates, HERO_SLIDES } from "../data/homedata.js";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

/** Force a set of CSS properties onto a DOM node with !important priority.
 * This is the only thing guaranteed to beat this project's own CSS rules —
 * specifically `.home-photo img { width:100%; aspect-ratio:0.9; ... }` and
 * the `1080px` cap + grid split on `.home-intro` — regardless of Vite's
 * dev-time stylesheet re-injection order or selector specificity.
 * NOT a hook: safe to call from anywhere in render, including JSX that
 * only mounts after this page's data has loaded.
 */
function forceStyles(el, props) {
  if (!el) return;
  Object.entries(props).forEach(([prop, value]) => {
    el.style.setProperty(prop, value, "important");
  });
}

/** Plain (non-hook) ref-callback factory: makes a wrapper give up any capped width. */
function wideWrapperRef(extra = {}) {
  return (el) => {
    if (!el) return;
    forceStyles(el, {
      width: "100%",
      "max-width": "none",
      "flex-basis": "auto",
      height: "auto",
      "min-height": "0",
      ...extra,
    });
  };
}

let galleryKeyframesInjected = false;

/** Injects only the @keyframes rule once (keyframes can't be set inline). */
function useGalleryKeyframes() {
  useEffect(() => {
    if (galleryKeyframesInjected) return;
    galleryKeyframesInjected = true;
    const style = document.createElement("style");
    style.setAttribute("data-home-gallery-keyframes", "true");
    style.textContent = `
      @keyframes homeGalleryKenBurns {
        0%   { transform: scale(1) translate3d(0, 0, 0); }
        100% { transform: scale(1.14) translate3d(-1.5%, -1.5%, 0); }
      }
      @media (prefers-reduced-motion: reduce) {
        .home-gallery-slide { animation: none !important; }
      }
    `;
    document.head.appendChild(style);
  }, []);
}

/**
 * Self-contained, auto-rotating image gallery.
 * - Cycles through `images` one at a time on a timer.
 * - Each active photo slowly zooms/drifts (Ken Burns) for the duration it's shown.
 * - Pauses on hover so people can look at a photo they care about.
 * - Respects prefers-reduced-motion (no auto-advance or zoom, just shows slide 0).
 * - Dots let people jump to a specific photo manually.
 * - Every layout-critical property (position, size, opacity, stacking,
 *   animation) is forced directly on the DOM nodes via refs, so this
 *   project's own `.home-photo img` / `.home-programme-card-image img`
 *   rules can never collapse it into a stacked tile again.
 */
function ImageGallery({
  images,
  interval = 5000,
  minHeight = 460,
  aspect = "16 / 10",
  className = "",
}) {
  useGalleryKeyframes();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const rootRef = React.useRef(null);
  const slideRefs = React.useRef([]);

  // Force the outer frame: full width, relatively positioned, our own shape.
  useEffect(() => {
    forceStyles(rootRef.current, {
      position: "relative",
      display: "block",
      width: "100%",
      "max-width": "none",
      height: "auto",
      "aspect-ratio": aspect,
      "min-height": `${minHeight}px`,
      "border-radius": "14px",
      overflow: "hidden",
      background: "#0f0f0f",
      filter: "none",
      transform: "none",
    });
  }, [aspect, minHeight]);

  // Force every slide's box + stacking on every index change.
  useEffect(() => {
    slideRefs.current.forEach((el, i) => {
      if (!el) return;
      const isActive = i === index;
      forceStyles(el, {
        position: "absolute",
        top: "0",
        left: "0",
        right: "0",
        bottom: "0",
        display: "block",
        width: "100%",
        height: "100%",
        "max-width": "none",
        "max-height": "none",
        margin: "0",
        "aspect-ratio": "auto",
        "object-fit": "cover",
        "border-radius": "inherit",
        filter: "none",
        opacity: isActive ? "1" : "0",
        "z-index": isActive ? "2" : "1",
        "pointer-events": isActive ? "auto" : "none",
        transition: "opacity 1.2s ease",
        animation: isActive
          ? `homeGalleryKenBurns ${interval + 400}ms ease-in-out forwards`
          : "none",
      });
    });
  }, [index, images, interval]);

  useEffect(() => {
    if (!images || images.length <= 1 || paused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [images, interval, paused]);

  if (!images || images.length === 0) return null;

  return (
    <div
      ref={rootRef}
      className={`home-gallery-root ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((image, i) => (
        <img
          key={image.src}
          ref={(el) => {
            slideRefs.current[i] = el;
          }}
          src={image.src}
          alt={image.alt}
          className="home-gallery-slide"
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 3,
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      {images.length > 1 && (
        <div
          role="tablist"
          aria-label="Gallery navigation"
          style={{
            position: "absolute",
            bottom: "16px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "8px",
            zIndex: 4,
          }}
        >
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              onClick={() => setIndex(i)}
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "50%",
                border: "none",
                padding: 0,
                cursor: "pointer",
                background: i === index ? "#ffffff" : "rgba(255,255,255,0.45)",
                transform: i === index ? "scale(1.25)" : "scale(1)",
                transition: "background 0.25s ease, transform 0.25s ease",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}



export default function HomeRedesign() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [typedHeading, setTypedHeading] = useState("");

  const [activeSlide, setActiveSlide] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    getHomepage()
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    if (!data?.heading) return undefined;
    let character = 0;
    setTypedHeading("");
    const timer = window.setInterval(() => {
      character += 1;
      setTypedHeading(data.heading.slice(0, character));
      if (character >= data.heading.length) window.clearInterval(timer);
    }, 34);
    return () => window.clearInterval(timer);
  }, [data?.heading]);

  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.14 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [data]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    const updateParallax = () =>
      document.documentElement.style.setProperty(
        "--home-parallax",
        `${Math.min(window.scrollY, 900) * 0.13}px`,
      );
    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });
    return () => window.removeEventListener("scroll", updateParallax);
  }, []);

  // Navigate to next slide
const nextSlide = () => {
  setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
};

// Navigate to previous slide
const prevSlide = () => {
  setActiveSlide(
    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
  );
};

// Automatically play video when first slide is active
useEffect(() => {
  if (activeSlide === 0 && videoRef.current) {
    videoRef.current.currentTime = 0;
    videoRef.current.play().catch(() => {});
  } else if (videoRef.current) {
    videoRef.current.pause();
  }
}, [activeSlide]);

// Automatically change image slides after 5 seconds
useEffect(() => {
  if (activeSlide === 0) return undefined;

  const timer = window.setTimeout(() => {
    nextSlide();
  }, 5000);

  return () => window.clearTimeout(timer);
}, [activeSlide]);

  if (error)
    return (
      <div className="page-state error">
        Couldn't load homepage content: {error}
      </div>
    );
  if (!data)
    return <div className="page-state loading">Loading PSG Tech...</div>;


  

  return (
    <div className="home-redesign">
      <Header news={data.newsTicker} announcements={data.announcements} />

      <main>

       
<section className="home-hero" id="admissions">

  <div className="home-hero-slider">

    {HERO_SLIDES.map((slide, index) => (
      <div
        key={index}
        className={`home-hero-slide ${
          activeSlide === index ? "active" : ""
        }`}
      >
        {slide.type === "video" ? (
          <video
            ref={videoRef}
            className="home-hero-video"
            muted
            playsInline
            autoPlay
            preload="auto"
            poster={slide.poster}
            onEnded={nextSlide}
            aria-label={slide.alt}
          >
            <source src={slide.src} type="video/mp4" />
          </video>
        ) : (
          <img
            src={slide.src}
            className="home-hero-image"
            alt={slide.alt}
          />
        )}

        <div className="home-hero-caption">
  <div className="home-hero-caption-inner">
    <span className="home-hero-eyebrow">
      PSG COLLEGE OF TECHNOLOGY
    </span>

    <span className="home-hero-caption-title">{slide.title}</span>

    <p>{slide.description}</p>
  </div>
</div>
      </div>
    ))}

  </div>

  <div className="home-hero-shade" aria-hidden="true" />

  {/* Previous button */}
  <button
    className="hero-arrow hero-prev"
    onClick={prevSlide}
    aria-label="Previous slide"
  >
    &#10094;
  </button>

  {/* Next button */}
  <button
    className="hero-arrow hero-next"
    onClick={nextSlide}
    aria-label="Next slide"
  >
    &#10095;
  </button>

  {/* Slider pagination */}
  <div className="hero-pagination">
    {HERO_SLIDES.map((_, index) => (
      <button
        key={index}
        className={`hero-dot ${
          activeSlide === index ? "active" : ""
        }`}
        onClick={() => setActiveSlide(index)}
        aria-label={`Go to slide ${index + 1}`}
      />
    ))}
  </div>

</section>

        {/* <section className="home-hero" id="admissions">
          <video
            className="home-hero-video"
            autoPlay
            muted
            loop
            playsInline
            poster={IMAGES.campus}
            aria-hidden="true"
          >
            <source src="/assets/background.mp4" type="video/mp4" />
          </video>
          <div className="home-hero-shade" aria-hidden="true" />
        </section> */}

        {/* <section
          className="bg-white px-4 py-8 sm:px-6 lg:px-8"
          aria-label="Campus highlights"
        >
          <div className="mx-auto max-w-7xl">
            <ImageGallery
              images={GALLERY_IMAGES}
              interval={4500}
              minHeight={320}
              aspect="16 / 6"
            />
          </div>
        </section> */}

        <section className="home-latest home-latest-announcement" id="campus">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">

            <div className="home-latest-header home-latest-announcement-header">
              <div>
                <span className="home-section-label">Stay in the know</span>
                <h2>Latest from campus</h2>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-amber-100 p-1">
                  <Megaphone className="h-6 w-6 text-amber-700" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Latest Announcements
                  </h3>
                  <p className="text-xs text-slate-500">
                    News, notices & circulars
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {updates.slice(0, 2).map((item) => (
                  <a
                    key={item.title}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex gap-3 rounded-xl border border-slate-100 p-1 transition-colors hover:border-sky-200 hover:bg-sky-50"
                  >
                    <div className="flex h-12 w-12 flex-none flex-col items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                      <div className="flex h-6 w-6 flex-none flex-col items-center justify-center rounded-lg text-amber-600">
                        <Bell className="h-4 w-4" />
                      </div>
                     
                                         
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-2">
                      
                        <span className="text-[16px] font-medium text-slate-400">
                          {item.date}
                        </span>
                      </div>

                      <h4 className="text-sm font-semibold text-slate-800 group-hover:text-sky-800">
                        {item.title}
                      </h4>

                      <span className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 group-hover:text-sky-700">
                        View document
                        <Download className="h-3 w-3" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>

              <a
                href="/announcements"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-sky-800 hover:text-sky-600"
              >
                View all announcements
                <ArrowUpRight className="h-4 w-4" />
              </a>

            </div>
          </div>
        </section>

             <section
          ref={(el) =>
            forceStyles(el, {
              display: "flex",
              "flex-wrap": "wrap",
              "align-items": "center",
              gap: "48px",
              width: "min(1500px, calc(100% - 40px))",
              "max-width": "calc(100% - 40px)",
            })
          }
          className="home-intro"
          id="academics"
          data-reveal
        >
          <div
            ref={wideWrapperRef({ "flex-grow": "1.6", "flex-basis": "0%" })}
            className="home-photo home-photo-left"
            style={{ flex: "1.6 1 0%" }}
          >
            <ImageGallery
              images={GALLERY_IMAGES}
              interval={4500}
              minHeight={480}
              aspect="16 / 10"
            />
            <span>Peelamedu · Coimbatore</span>
          </div>
          <div
            className="home-intro-copy"
            style={{ flex: "1 1 40px", minWidth: "320px" }}
          // style={{ flex: "1 1 380px", minWidth: "320px" }}
          >
            <span className="home-section-label">
              An institution with purpose
            </span>
            <h2>{data.welcomeTitle}</h2>
            <p>{data.welcomeBody}</p>
            <a className="home-text-link" href="/#campus">
              Discover the campus <ArrowIcon />
            </a>
          </div>
        </section>

        {/* <section className="relative overflow-hidden bg-[#f4f7fb] px-4 py-16 sm:px-6 lg:px-8"> */}
        <section className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#EAF3FA_0%,#F7FAFD_50%,#E4F1F6_100%)] px-4 py-16 sm:px-6 lg:px-8">
            <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#287C9E]/[0.06] blur-3xl" />
              <div className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-80 w-80 rounded-full bg-[#123B59]/[0.06] blur-3xl" />
                <div className="mx-auto max-w-7xl">

                  {/* Section Heading */}
            
                  <div className="mb-9 flex flex-wrap items-end justify-between gap-5"><div>
                  <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#287C9E]">
                    <span className="h-[2px] w-8 bg-[#287C9E]" />Explore & Access
                  </div>

                  <h2 className="text-3xl font-extrabold tracking-tight text-[#0d3e8f] sm:text-4xl">
                    Resources & <span className="text-[#44139c]">Quick Access</span>
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
                    Access important institutional documents, useful resources and essential college links.
                  </p>
                </div>
              </div>

              {/* Two Columns */}
              <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
                {/* DOWNLOADS */}
                <div className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_5px_25px_rgba(15,40,65,0.05)] transition-all duration-300 hover:shadow-[0_12px_35px_rgba(15,40,65,0.09)]">
                {/* Header */}
                <div className="relative overflow-hidden bg-gradient-to-r from-[#2f93da] to-[#3F51B5] px-6 py-5">
                  <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full border border-white/10" />
                    <div className="absolute -right-2 -top-7 h-24 w-24 rounded-full border border-white/10" />

                      <div className="relative flex items-center justify-between gap-3">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#f1d89f] shadow-inner">
                            <FileText size={24} strokeWidth={1.8} />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold tracking-wide text-white">
                              Downloads
                            </h3>
                            <p className="mt-1 text-xs text-blue-100/80">
                              Institutional documents & resources
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
                          {downloads.length} Resources
                        </span>
                      </div>
                    </div>

                    {/* Download Items */}
                    <div className="p-5 sm:p-6">
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {downloads.map((item, index) => (
                        <a
                          key={item.title}
                          href={item.url || "#"}
                          onClick={(e) => !item.url && e.preventDefault()}
                          target={item.url ? "_blank" : undefined}
                          rel={item.url ? "noopener noreferrer" : undefined}
                          className={`group/item flex min-h-[58px] items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-3 transition-all duration-200 ${
                            item.url
                              ? "hover:border-[#d7c18f] hover:bg-[#fbf9f3] hover:shadow-sm"
                              : "cursor-default"
                          }`}
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf0f6] text-[#244b68] transition-colors group-hover/item:bg-[#173d59] group-hover/item:text-white">
                            <FileCheck2 size={17} strokeWidth={1.8} />
                          </div>

                          <span className="min-w-0 flex-1 text-[13px] font-semibold leading-5 text-slate-700 transition-colors group-hover/item:text-[#173d59]">
                            {item.title}
                          </span>

                          <Download
                            size={16}
                            className="shrink-0 text-slate-400 transition-all group-hover/item:translate-y-0.5 group-hover/item:text-[#ad8135]"
                          />
                        </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* QUICK LINKS */}
                  <div className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_5px_25px_rgba(15,40,65,0.05)] transition-all duration-300 hover:shadow-[0_12px_35px_rgba(15,40,65,0.09)]">

                    {/* Header */}
                    <div className="relative overflow-hidden bg-gradient-to-r from-[#3F51B5] to-[#673AB7] px-6 py-5">
                      <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full border border-white/15" />
                        <div className="absolute -right-2 -top-7 h-24 w-24 rounded-full border border-white/15" />

                          <div className="relative flex items-center justify-between gap-3">
                            <div className="flex items-center gap-4">
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white shadow-inner">
                                <Link2 size={24} strokeWidth={1.8} />
                              </div>
                            <div>
                            <h3 className="text-xl font-bold tracking-wide text-white">
                              Quick Links
                            </h3>
                            <p className="mt-1 text-xs text-amber-50/90">
                              Important college websites & services
                            </p>
                          </div>
                        </div>

                        <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
                          {quickliks.length} Links
                        </span>
                      </div>
                    </div>

                    {/* Quick Link Items */}
                    <div className="p-5 sm:p-6">
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {quickliks.map((item, index) => (
                        <a
                          key={item.title}
                          href={item.url || "#"}
                          onClick={(e) => !item.url && e.preventDefault()}
                          target={item.url ? "_blank" : undefined}
                          rel={item.url ? "noopener noreferrer" : undefined}
                          className={`group/item flex min-h-[58px] items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-3 transition-all duration-200 ${
                            item.url
                              ? "hover:border-[#d7c18f] hover:bg-[#fbf9f3] hover:shadow-sm"
                              : "cursor-default"
                          }`}
                        >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f7f0e2] text-[#6040b7] transition-colors group-hover/item:bg-[#6040b7] group-hover/item:text-white">
                          <Link2 size={17} strokeWidth={1.8} />
                        </div>

                        <span className="min-w-0 flex-1 text-[13px] font-semibold leading-5 text-slate-700 transition-colors group-hover/item:text-[#8c6b32]">
                          {item.title}
                        </span>

                        <ExternalLink
                          size={15}
                          className="shrink-0 text-slate-400 transition-all group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-[#a17a37]"
                        />
                      </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

           <section className="relative overflow-hidden bg-[#ffffff] px-4 py-16 sm:px-6 lg:px-8">
            
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#287C9E]">
              <span className="h-[2px] w-8 bg-[#287C9E]" />
              Campus Highlights
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#0d3e8f] sm:text-4xl">
              Past <span className="text-[#44139c]">Events</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
              Explore the memorable events, activities and achievements
              celebrated across our campus.
            </p>
          </div>

          <a
            href="/events"
            className="group inline-flex items-center gap-2 rounded-full border border-[#287C9E]/30 bg-white px-5 py-2.5 text-sm font-bold text-[#155675] transition-all hover:bg-[#155675] hover:text-white"
          >
            View All Events
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Event Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pastEvents.map((event) => (
            <article
              key={event.title}
              className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_5px_20px_rgba(15,40,65,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#092b45]/60 via-transparent to-transparent" />

                <span className="absolute left-4 top-4 rounded-md bg-[#123B59]/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {event.category}
                </span>

                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg border border-white/50 bg-white/95 px-3 py-2 shadow-md">
                  <CalendarDays size={15} className="text-[#287C9E]" />
                  <span className="text-[11px] font-extrabold tracking-wide text-[#12334d]">
                    {event.date}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="line-clamp-2 min-h-[48px] text-base font-bold leading-6 text-[#17364f] transition-colors group-hover:text-[#287C9E]">
                  {event.title}
                </h3>

                {/* <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <MapPin size={15} className="shrink-0 text-[#287C9E]" />
                  {event.location}
                </div> */}

                <a
                  href={event.url}
                  className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-bold text-[#287C9E]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Images size={16} />
                    View Details
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Link */}
        {/* <div className="mt-8 text-center">
          <a
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#155675] transition-colors hover:text-[#287C9E]"
          >
            Explore Event Archive
            <ChevronRight size={17} />
          </a>
        </div> */}

      </div>
    </section>
        {/* <section
          className="home-stats"
          aria-label="PSG Tech milestones"
          data-reveal
        >
          {(data.stats || []).map((stat, index) => (
            <div className="home-stat" key={index}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section> */}

        {/*
          The project's own CSS caps `.home-intro` at width: min(1080px, ...)
          and splits it 0.85fr/1fr via CSS Grid. We widen the whole section
          and turn it into a flex row so the photo column can take a bigger,
          explicit share instead of being squeezed by that grid track.
        */}
   

        <section className="home-programmes" id="research" data-reveal>
          <div className="home-section-heading">
            <div>
              <span className="home-section-label">Inside PSG Tech</span>
              <h2>Where ideas become useful.</h2>
            </div>
            <p>
              From foundational learning to ambitious research, every pathway is
              designed to create work that matters.
            </p>
          </div>
          <div className="home-programme-grid">
            <article
              ref={wideWrapperRef()}
              className="home-programme-card home-programme-card-image"
            >
              <ImageGallery
                images={GALLERY_IMAGES}
                interval={5200}
                minHeight={420}
                aspect="4 / 3"
              />
              <div>
                <span>01 · Research</span>
                <h3>
                  Question deeply.
                  <br />
                  Build boldly.
                </h3>
              </div>
            </article>
            <article className="home-programme-card home-programme-card-text">
              <span className="home-card-number">02</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 21V7l8-4 8 4v14M4 21h16M9 21V11h6v10" />
              </svg>
              <h3>Learning that travels beyond the classroom.</h3>
              <p>
                Industry-ready programmes, active labs, and a community that
                keeps moving forward.
              </p>
              <a className="home-text-link" href="/departments/cse">
                Explore departments <ArrowIcon />
              </a>
            </article>
            <article className="home-programme-card home-programme-card-maroon">
              <span className="home-card-number">03</span>
              <span className="home-section-label">Campus life</span>
              <h3>A place to find your people.</h3>
              <p>
                Clubs, hostels, libraries, and shared spaces turn a college into
                a lasting community.
              </p>
              <a className="home-light-link" href="/#campus">
                See campus life <ArrowIcon />
              </a>
            </article>
          </div>
        </section>

        {/* <section className="home-latest" id="campus" data-reveal>
          <div className="home-latest-header">
            <div>
              <span className="home-section-label">Stay in the know</span>
              <h2>Latest from campus</h2>
            </div>
            <a className="home-text-link" href="#announcements">
              All announcements <ArrowIcon />
            </a>
          </div>
          <div className="home-latest-grid">
            <div className="home-announcements" id="announcements">
              {(data.announcements || []).map((item, index) => (
                <a
                  className="home-announcement"
                  href={item.link || "#announcements"}
                  key={index}
                >
                  <span>{item.date}</span>
                  <strong>{item.title}</strong>
                  <ArrowIcon />
                </a>
              ))}
            </div>
            <div className="home-latest-image">
              <img src={IMAGES.students} alt="PSG Tech students on campus" />
              <div>
                <span>One campus.</span>
                <strong>Many beginnings.</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="home-downloads" id="downloads" data-reveal>
          <div className="home-section-heading">
            <div>
              <span className="home-section-label">Resources</span>
              <h2>Downloads</h2>
            </div>
          </div>
          <div className="home-download-list">
            {(data.downloads || []).map((item, index) => (
              <a href={item.link || "#downloads"} key={index}>
                {item.label}
                <ArrowIcon />
              </a>
            ))}
          </div>
        </section> */}
      </main>
      <Footer />
    </div>
  );
}
