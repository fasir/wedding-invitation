"use client";

import React, { useState } from "react";

export default function RSVPSection() {
  const [rsvpState, setRsvpState] = useState<"selection" | "success" | "decline">("selection");

  const handleResponse = (status: "yes" | "no") => {
    if (status === "yes") {
      setRsvpState("success");
    } else {
      setRsvpState("decline");
    }
  };

  return (
    <section className="rsvp-section reveal-section" id="rsvp-section">
      <div className="rsvp-card">
        <h2 className="rsvp-title">Will You Attend?</h2>
        <div className="rsvp-title-line" />
        <p className="rsvp-subtitle">Please let us know your response below</p>

        {/* Step 1: Selection */}
        {rsvpState === "selection" && (
          <div className="rsvp-step">
            <button
              onClick={() => handleResponse("yes")}
              className="rsvp-yes-btn"
            >
              Yes, I'll Be There! 😍
            </button>
            <button
              onClick={() => handleResponse("no")}
              className="rsvp-no-btn"
            >
              Unfortunately, I Can't Make It
            </button>
          </div>
        )}

        {/* Step 2a: Attending Success */}
        {rsvpState === "success" && (
          <div className="rsvp-step rsvp-success-wrap">
            <div className="success-check-wrap">
              <svg className="checkmark" viewBox="0 0 52 52">
                <circle
                  className="checkmark-circle"
                  cx="26"
                  cy="26"
                  r="25"
                  fill="none"
                />
                <path
                  className="checkmark-path"
                  fill="none"
                  d="M14.1 27.2l7.1 7.2 16.7-16.8"
                />
              </svg>
            </div>
            <h3 className="success-title">Thank You! 🎉</h3>
            <p className="success-desc">
              We are excited to celebrate with you on Sunday, 28th June 2026!
            </p>
          </div>
        )}

        {/* Step 2b: Decline Success */}
        {rsvpState === "decline" && (
          <div className="rsvp-step rsvp-decline-wrap">
            <h3 className="decline-title">We'll Miss You!</h3>
            <p className="decline-desc">
              We completely understand. Thank you for your warm wishes and blessings from afar!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
