"use client";

import React, { useEffect, useState } from "react";
import ParticlesBg from "@/components/ParticlesBg";
import AudioPlayer from "@/components/AudioPlayer";
import Envelope from "@/components/Envelope";
import Slideshow from "@/components/Slideshow";
import ScratchCard from "@/components/ScratchCard";
import Countdown from "@/components/Countdown";
import RSVPSection from "@/components/RSVPSection";

// Reusable elegant leaf branch vector for botanical design theme
const LeafBranch = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg
    className={`leaf-accent ${className || ""}`}
    viewBox="0 0 100 60"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    style={style}
  >
    <path d="M10,30 C35,28 65,33 90,30" />
    <path d="M25,28 C20,18 30,12 35,21 C40,30 30,33 25,28 Z" fill="currentColor" opacity="0.75" />
    <path d="M48,29 C44,17 56,12 59,22 C62,32 52,33 48,29 Z" fill="currentColor" opacity="0.75" />
    <path d="M68,30 C66,18 76,14 78,24 C80,34 72,35 68,30 Z" fill="currentColor" opacity="0.75" />
    <path d="M35,32 C38,44 28,47 25,38 C22,29 32,28 35,32 Z" fill="currentColor" opacity="0.75" />
    <path d="M56,31 C60,43 50,46 47,37 C44,28 52,27 56,31 Z" fill="currentColor" opacity="0.75" />
  </svg>
);

const VintageCorner = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg
    className={`vintage-corner ${className || ""}`}
    style={style}
    viewBox="0 0 50 50"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
  >
    {/* Outer corner L frame */}
    <path d="M 4 45 L 4 4 L 45 4" strokeWidth="1.2" />
    <path d="M 8 45 L 8 8 L 45 8" strokeWidth="0.6" />
    {/* Swirly curl flourishes */}
    <path d="M 8 8 C 16 16, 20 12, 18 8 C 16 4, 10 6, 12 12 C 14 18, 25 18, 20 10" />
    <path d="M 4 24 Q 14 24, 14 14" />
    <path d="M 24 4 Q 24 14, 14 14" />
    {/* Small leaves / dots */}
    <circle cx="30" cy="6" r="1.2" fill="currentColor" />
    <circle cx="6" cy="30" r="1.2" fill="currentColor" />
    <circle cx="14" cy="14" r="1.5" fill="currentColor" />
  </svg>
);

const VintageScrollHeader = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg
    className={className}
    style={style}
    viewBox="0 0 200 30"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
  >
    {/* Left horizontal swirl */}
    <path d="M 100 15 C 80 15, 75 5, 55 5 C 35 5, 25 22, 12 15" />
    <path d="M 65 10 C 55 22, 45 22, 35 12" strokeWidth="0.6" />
    <circle cx="10" cy="15" r="1" fill="currentColor" />
    
    {/* Right horizontal swirl */}
    <path d="M 100 15 C 120 15, 125 5, 145 5 C 165 5, 175 22, 188 15" />
    <path d="M 135 10 C 145 22, 155 22, 165 12" strokeWidth="0.6" />
    <circle cx="190" cy="15" r="1" fill="currentColor" />
    
    {/* Center diamond/dot design */}
    <circle cx="100" cy="15" r="2.5" fill="currentColor" />
    <path d="M 100 6 L 100 24" strokeWidth="0.8" strokeDasharray="2 2" />
  </svg>
);

const WheatStem = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg
    className={`wheat-stem ${className || ""}`}
    viewBox="0 0 60 20"
    fill="currentColor"
    style={{ width: 32, height: 12, display: "inline-block", verticalAlign: "middle", ...style }}
  >
    {/* Center stem */}
    <path d="M 5 10 L 55 10" stroke="currentColor" strokeWidth="1" />
    {/* Grains */}
    <path d="M 15 10 C 13 6, 17 6, 19 10 C 17 14, 13 14, 15 10 Z" />
    <path d="M 25 10 C 23 6, 27 6, 29 10 C 27 14, 23 14, 25 10 Z" />
    <path d="M 35 10 C 33 6, 37 6, 39 10 C 37 14, 33 14, 35 10 Z" />
    <path d="M 45 10 C 43 6, 47 6, 49 10 C 47 14, 43 14, 45 10 Z" />
    <path d="M 53 10 C 51 9, 55 9, 55 10 Z" />
  </svg>
);

export default function WeddingInvitation() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [eventRevealed, setEventRevealed] = useState(false);

  // Body scroll-lock when envelope is closed
  useEffect(() => {
    if (!envelopeOpened) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
  }, [envelopeOpened]);

  // Scroll reveals observer
  useEffect(() => {
    if (!envelopeOpened) return;

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.15,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const revealElements = document.querySelectorAll(".reveal-section");
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, [envelopeOpened]);

  const handleOpenEnvelope = () => {
    setEnvelopeOpened(true);
  };

  const handleScratchComplete = () => {
    setEventRevealed(true);
  };

  const slideshowImages = ["/images/slide1.png", "/images/slide2.png", "/images/slide3.png"];
  const targetEventDate = "2026-06-28T18:30:00+05:30";

  return (
    <>
      {/* Background Interactive Particles */}
      <ParticlesBg />

      {/* Large background love icon with minimal animation */}
      <div className="bg-love-icon-wrap">
        <svg className="bg-love-icon" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.8">
          <path d="M 50 35 C 50 15, 15 15, 15 45 C 15 70, 50 90, 50 90 C 50 90, 85 70, 85 45 C 85 15, 50 15, 50 35 Z" />
          <path d="M 50 43 C 50 28, 26 28, 26 50 C 26 68, 50 82, 50 82 C 50 82, 74 68, 74 50 C 74 28, 50 28, 50 43 Z" strokeWidth="0.4" opacity="0.6" strokeDasharray="2 2" />
        </svg>
      </div>

      {/* Floating corner Audio Controller */}
      <AudioPlayer envelopeOpened={envelopeOpened} />

      {/* Intro Envelope Screen Overlay */}
      <Envelope onOpen={handleOpenEnvelope} />

      {/* Main Wedding Content */}
      {envelopeOpened && (
        <main className="main-inv">
          
          {/* SECTION 2: ARCHED MASTER CARD */}
          <section className="master-section">
            <div className="mandala-bg">
              <div className="mandala-ring mandala-top" />
              <div className="mandala-ring mandala-bot" />
            </div>

            <div className="arch-card reveal-section">
              {/* Outer double border */}
              <div className="arch-frame arch-frame-outer" />
              <div className="arch-frame arch-frame-inner" />
              
              {/* Vintage flourishes inside frame */}
              <VintageCorner className="vintage-corner corner-tl" />
              <VintageCorner className="vintage-corner corner-tr" />
              <VintageCorner className="vintage-corner corner-bl" />
              <VintageCorner className="vintage-corner corner-br" />
              
              <VintageScrollHeader className="scroll-top" />
              <VintageScrollHeader className="scroll-bottom" />
              <VintageScrollHeader className="scroll-left" />
              <VintageScrollHeader className="scroll-right" />

              <div className="arch-content">
                {/* Bismillah Calligraphy */}
                <div className="bismillah-text">
                  بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                </div>

                {/* You're invited row */}
                <div className="arch-header-invitation">
                  <WheatStem style={{ transform: "scaleX(-1)" }} />
                  <span>You're Invited to a Wedding Party</span>
                  <WheatStem />
                </div>

                {/* Host Intro */}
                <p className="arch-intro">
                  With joy in our hearts, we request the honour of your esteemed presence with family
                  on the auspicious occasion of the wedding reception of our beloved son:
                </p>

                {/* Couple Names with Botanical Leaves */}
                <div className="arch-names-premium">
                  <div className="couple-names-wrap">
                    <h2 className="arch-name-line">Ali Aslah</h2>
                    <div className="arch-divider">
                      <LeafBranch className="leaf-left" />
                      <span className="arch-amp">&amp;</span>
                      <LeafBranch className="leaf-right" />
                    </div>
                    <h2 className="arch-name-line">Majida Mumthaz</h2>
                  </div>
                </div>

                <p className="arch-together">
                  <LeafBranch className="leaf-left" style={{ width: 22, height: 12 }} />
                  Together With Their Families
                  <LeafBranch className="leaf-right" style={{ width: 22, height: 12 }} />
                </p>

                {/* Parents Names & Contact Info */}
                <div className="arch-parents">
                  {/* Groom's Side */}
                  <div className="arch-parent-row">
                    <p className="arch-parent-name">Abdul Latheef P.P. &amp; Jazeera P.P.</p>
                    <p className="arch-parent-label">Groom's Parents</p>
                    <p className="arch-parent-address">'Lamiya's', Kinassery, Kozhikode</p>
                  </div>
                  <div className="arch-parent-divider" />
                  {/* Bride's Side */}
                  <div className="arch-parent-row">
                    <p className="arch-parent-name">Abdul Jaleel &amp; Hafsath</p>
                    <p className="arch-parent-label">Bride's Parents</p>
                    <p className="arch-parent-address">Chirammal (H), Kashayapadi, Feroke</p>
                  </div>
                </div>

                {/* Fading Slideshow */}
                <Slideshow images={slideshowImages} />

                <div className="arch-gold-line" />
                <p className="arch-request">
                  In Sha Allah
                  <br />
                  Request the honour of your presence to share in our joy
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: EVENTS & SCRATCH CARD REVEAL */}
          <section className="events-section reveal-section">
            <div className="events-card">
              <h2 className="events-title">Wedding Reception</h2>
              <div className="events-title-line" />

              {/* Swipe/Scratch Layer */}
              <ScratchCard
                onScratchComplete={handleScratchComplete}
                revealText="Sunday, 28 June|2026"
              />

              {/* Event detail panel (starts blurred, reveals when scratched) */}
              <div className={`event-details ${eventRevealed ? "scratched" : ""}`}>
                <div className="event-item">
                  <div className="event-icon-ring">✨</div>
                  <p className="event-date-main">Sunday, 28th June 2026</p>
                  <p className="event-time">Between 6:30 PM &amp; 9:30 PM</p>
                  <p className="event-time" style={{ fontSize: "0.75rem", opacity: 0.8 }}>
                    (1447 Muharram 13)
                  </p>

                  {/* Count Down Timer */}
                  <Countdown targetDate={targetEventDate} />

                  <div className="event-venue">
                    <p className="event-venue-name">White Castle Auditorium</p>
                    <p className="event-venue-sub">Kannanchery, Calicut</p>
                  </div>

                  {/* Actions (Map directions) */}
                  <div className="event-actions">
                    <a
                      href="https://maps.google.com/?q=White+Castle+Auditorium+Kannanchery+Calicut"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="event-map-btn"
                    >
                      📍 GET DIRECTIONS
                    </a>
                  </div>
                </div>

                <div className="event-divider" />

                {/* Dress Code Box */}
                <div className="dress-code-box">
                  <h4 className="dress-code-title">Dress Code Theme</h4>
                  <p className="dress-code-desc">We request you to grace the occasion in:</p>
                  <div className="dress-code-pills">
                    <span className="dress-pill black">Black</span>
                    <span className="dress-pill red">Red</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: RSVP SYSTEM */}
          <RSVPSection />

          {/* SECTION 6: CLOSING CARD */}
          <section className="closing-section reveal-section">
            <div className="closing-ornament">
              <span className="clo-line" />
              <span className="clo-diamond" />
              <span className="clo-line" />
            </div>

            <p className="closing-quote">
              "And of His signs is that He created for you from yourselves mates that you may find
              tranquility in them; and He placed between you affection and mercy."
            </p>
            <p className="closing-ref">— Surah Ar-Rum 30:21 —</p>

            <div className="closing-mid-line" />

            <h3 className="closing-signoff">Sharing the Happiness:</h3>
            <div className="contact-pills">
              <span className="contact-pill">Abinash</span>
              <span className="contact-pill">Ajmal</span>
              <span className="contact-pill">Afrak</span>
              <span className="contact-pill">Lamiya</span>
            </div>

            <div className="closing-mid-line" />

            <div className="closing-phone">
              <p className="phone-label">For Queries &amp; Information:</p>
              <a href="tel:+919633853105" className="phone-link">
                📞 +91 96338 53105
              </a>
            </div>

            <div className="closing-footer">
              <p>With Best Compliments &amp; Warm Regards</p>
            </div>
          </section>
        </main>
      )}
    </>
  );
}
