"use client";

import React, { useState } from "react";

interface EnvelopeProps {
  onOpen: () => void;
}

export default function Envelope({ onOpen }: EnvelopeProps) {
  const [openAnimation, setOpenAnimation] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = () => {
    if (openAnimation) return;

    // Phase 1: Wax seal disappears, envelope flap folds open
    setOpenAnimation(true);

    // Phase 2: Start playing audio
    setTimeout(() => {
      onOpen();
    }, 800);

    // Phase 3: The whole envelope screen slides up out of viewport
    setTimeout(() => {
      setIsOpened(true);
    }, 1500);
  };

  return (
    <div
      onClick={handleOpen}
      className={`env-screen ${openAnimation ? "open-animation" : ""} ${
        isOpened ? "open" : ""
      }`}
    >
      {/* Corner gold ornaments */}
      <div className="corner-ornament corner-tl">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <path d="M10,50 C20,20 80,20 90,50 C80,80 20,80 10,50Z" opacity=".2" />
          <path d="M50,10 C20,20 20,80 50,90 C80,80 80,20 50,10Z" opacity=".15" />
          <circle cx="50" cy="50" r="8" opacity=".3" />
        </svg>
      </div>
      <div className="corner-ornament corner-br">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <path d="M10,50 C20,20 80,20 90,50 C80,80 20,80 10,50Z" opacity=".2" />
          <path d="M50,10 C20,20 20,80 50,90 C80,80 80,20 50,10Z" opacity=".15" />
          <circle cx="50" cy="50" r="8" opacity=".3" />
        </svg>
      </div>

      {/* Top Welcome Section */}
      <div className="env-welcome">
        <p className="env-welcome-line1">Save the Date</p>
        <p className="env-welcome-line2">For The Wedding Reception Of</p>
        <p className="env-welcome-names">Ali Aslah &amp; Majida</p>
      </div>

      {/* Envelope Wrapper */}
      <div className="env-card-wrap">
        <div className="env-card">
          {/* Inside Lining */}
          <div className="env-inside">
            <div className="env-foil-liner" />
          </div>

          {/* Peeking Invitation Card */}
          <div className="env-peek">
            <p className="env-peek-names">Ali Aslah &amp; Majida</p>
            <p className="env-peek-date">28 · 06 · 2026</p>
          </div>

          {/* Side & Bottom Envelope Flaps */}
          <div className="env-flaps-wrap">
            <div className="env-flap-side env-flap-left" />
            <div className="env-flap-side env-flap-right" />
            <div className="env-flap-bottom" />
          </div>

          {/* Top Folding Flap */}
          <div className="env-flap">
            <div className="env-flap-body">
              <svg className="env-flap-line" viewBox="0 0 100 60" preserveAspectRatio="none">
                <polyline
                  points="0.5,0.5 50,59 99.5,0.5"
                  stroke="#c59b27"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>
            </div>

            {/* Red Ribbon */}
            <div className="env-ribbon" />

            {/* Wax Seal Button */}
            <div onClick={handleOpen} className="wax-seal" title="Tap to Open">
              <div className="wax-seal-inner">
                <span className="seal-name">A &amp; M</span>
                <span className="seal-name" style={{ fontSize: "0.28rem" }}>
                  OPEN
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom tap hint */}
      <div className="env-hint">
        <p>Tap the Wax Seal to Open</p>
        <span className="hint-line" />
      </div>
    </div>
  );
}
