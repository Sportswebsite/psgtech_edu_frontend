import React, { useEffect, useState , useRef} from "react";
 import Header from "./../components/Header.jsx";
// import Header from "./../components/HeaderNew.jsx";
import Footer from "./../components/Footer.jsx";
import HeroSection from "./../components/HeroSection.jsx";
import { getHomepage } from "../api/client.js";
import { ArrowUpRight, CalendarDays, Download, FileText, Megaphone, Bell, Link2, FileCheck2, ExternalLink, MapPin, Images, ChevronRight, Award, GraduationCap } from "lucide-react";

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
  imageFit = "cover",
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
      background: imageFit === "contain" ? "#edf3f7" : "#0f0f0f",
      filter: "none",
      transform: "none",
    });
  }, [aspect, minHeight, imageFit]);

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
        "object-fit": imageFit,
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
  }, [index, images, interval, imageFit]);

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
  if (
    HERO_SLIDES[activeSlide]?.type === "video" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return undefined;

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
         <HeroSection />
        <section
          className="about-campus-section"
          id="academics"
          aria-labelledby="about-campus-title"
        >
          <div className="about-campus-inner">
            <div className="about-campus-left">
              <div className="about-eyebrow">
                <span aria-hidden="true" />
                ABOUT US
              </div>

              <h2 id="about-campus-title">
                Welcome to
                <span> PSG College of Technology</span>
              </h2>

              <p className="about-description">
                Founded in 1951 by the PSG &amp; Sons&apos; Charities Trust, PSG
                College of Technology is an ISO 9001:2015-certified autonomous
                institution. Located alongside the PSG Industrial Institute, it
                fosters close collaboration between education and industry.
              </p>

              <p className="about-secondary">
                Through world-class engineering education, research and development,
                we nurture innovation, entrepreneurship and future leaders committed
                to serving society.
              </p>

              <a href="/about" className="about-discover-link">
                <span>Discover More About PSG Tech</span>
                <span className="about-link-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </a>

              <div className="about-highlights" aria-label="College highlights">
                <div>
                  <CalendarDays
                    size={21}
                    className="text-[#2475B8]"
                    aria-hidden="true"
                  />
                  <strong>1951</strong>
                  <span>Established</span>
                </div>
                <div>
                  <Award size={21} className="text-[#2475B8]" aria-hidden="true" />
                  <strong>ISO 9001:2015</strong>
                  <span>Certified Institution</span>
                </div>
                <div>
                  <GraduationCap
                    size={22}
                    className="text-[#2475B8]"
                    aria-hidden="true"
                  />
                  <strong>Autonomous</strong>
                  <span>Institution</span>
                </div>
              </div>
            </div>

            <aside
              className="about-announcement"
              aria-labelledby="campus-announcements-title"
            >
              <div className="announcement-heading">
                <div>
                  <span className="announcement-eyebrow">CAMPUS UPDATES</span>
                  <h3 id="campus-announcements-title">
                    Latest Announcements
                  </h3>
                  <p>News, notices &amp; circulars</p>
                </div>
                <div className="announcement-heading-icon" aria-hidden="true">
                  <Bell size={21} />
                </div>
              </div>

              <div className="announcement-items">
                {updates.slice(0, 3).map((item, index) => (
                  <a
                    key={item.title}
                    href={item.url || "/announcements"}
                    target={item.url ? "_blank" : undefined}
                    rel={item.url ? "noopener noreferrer" : undefined}
                    className="announcement-item"
                  >
                    <div className="announcement-item-icon" aria-hidden="true">
                      {/* {String(index + 1).padStart(2, "0")} */}
                      <Megaphone size={18} />
                    </div>
                    <div className="announcement-item-content">
                      <span className="announcement-date">
                        {item.date}
                        {/* {item.isNew && (
                          <span className="announcement-new">New</span>
                        )} */}
                      </span>
                      <h4>{item.title}</h4>
                      {/* <span className="announcement-view">
                        View announcement
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </span> */}
                    </div>
                  </a>
                ))}
              </div>

              <a href="/announcements" className="announcement-all">
                View All Announcements
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </aside>
          </div>
        </section>


<section className="campus-gallery-section" aria-label="Campus life gallery">
  <div className="campus-gallery-inner">
    {/* <div className="campus-gallery-heading">
      <div>
        <span className="campus-gallery-eyebrow">Life at PSG Tech</span>
        <h2>
          Experience <span>Our Campus</span>
        </h2>
      </div>
      <p>
        Moments of learning, achievement and community across our vibrant campus.
      </p>
    </div> */}

    <div className="campus-gallery-frame">
      <ImageGallery
        images={GALLERY_IMAGES}
        interval={4500}
        minHeight={360}
        maxheight={520}
        aspect="1352 / 520"
        imageFit="fill"
        className="campus-gallery"
      />
    </div>
  </div>
</section>


      
        <section
          className="downloads-section"
          id="downloads"
          aria-labelledby="downloads-title"
        >
          <div className="resource-section-inner">

          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#287C9E]">
              <span className="h-[2px] w-8 bg-[#287C9E]" />
              Document Library
            </div>

             <h2 className="text-3xl font-extrabold tracking-tight section-title sm:text-4xl">
              Down<span className="text-[#44139c]">loads</span>
            </h2>

            {/* <h2 className="text-3xl font-extrabold tracking-tight text-[#0d3e8f] sm:text-4xl">
              Past <span className="text-[#44139c]">Events</span>
            </h2> */}

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
              Find institutional documents, reports and essential resources in one place.
            </p>
          </div>

            {/* <div className="resource-section-heading">
              <div>
                <span className="resource-section-eyebrow">
                  <FileText size={15} aria-hidden="true" />
                  DOCUMENT LIBRARY
                </span>
                <h2 id="downloads-title">Downloads</h2>
                <p>
                  Find institutional documents, reports and essential resources
                  in one place.
                </p>
              </div>
              <span className="resource-section-count">
                {downloads.length} documents
              </span>
            </div> */}

            <div className="downloads-grid">
              {downloads.map((item) => (
                <a
                  key={item.title}
                  href={item.url || "#"}
                  onClick={(event) => !item.url && event.preventDefault()}
                  target={item.url ? "_blank" : undefined}
                  rel={item.url ? "noopener noreferrer" : undefined}
                  aria-disabled={!item.url}
                  className="download-resource-link"
                >
                  <span className="download-resource-icon" aria-hidden="true">
                    <FileCheck2 size={19} strokeWidth={1.8} />
                  </span>
                  <span className="download-resource-title">{item.title}</span>
                  <Download
                    size={16}
                    className="download-resource-action"
                    aria-hidden="true"
                  />
                </a>
              ))}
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

             <h2 className="text-3xl font-extrabold tracking-tight section-title sm:text-4xl">
              Past <span className="text-[#44139c]">Events</span>
            </h2>

            {/* <h2 className="text-3xl font-extrabold tracking-tight text-[#0d3e8f] sm:text-4xl">
              Past <span className="text-[#44139c]">Events</span>
            </h2> */}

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

       
      </div>
    </section>  
     
        <section
          className="quicklinks-section"
          id="quick-links"
          aria-labelledby="quicklinks-title"
        >
          <div className="quicklinks-inner">
            <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#287C9E]">
              <span className="h-[2px] w-8 bg-[#287C9E]" />
              Useful Links
            </div>

             <h2 className="text-3xl font-extrabold tracking-tight section-title sm:text-4xl">
              Quick <span className="text-[#44139c]">Links</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
             Frequently used college services and external resources, all
                  within easy reach.
            </p>
          </div>


            <div className="quicklinks-grid">
              {quickliks.map((item, index) => (
                <a
                  key={item.title}
                  href={item.url || "#"}
                  onClick={(event) => !item.url && event.preventDefault()}
                  target={item.url ? "_blank" : undefined}
                  rel={item.url ? "noopener noreferrer" : undefined}
                  aria-disabled={!item.url}
                  className="quicklink-resource-link"
                >
                  <span className="quicklink-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="quicklink-resource-title">{item.title}</span>
                  <ExternalLink
                    size={15}
                    className="quicklink-resource-action"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
