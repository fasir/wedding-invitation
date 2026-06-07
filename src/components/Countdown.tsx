"use client";

import React, { useEffect, useState } from "react";

interface CountdownProps {
  targetDate: string; // ISO format or string like '2026-06-28T18:30:00+05:30'
}

interface TimeRemaining {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export default function Countdown({ targetDate }: CountdownProps) {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const targetTime = new Date(targetDate).getTime();

    const updateTimer = () => {
      const currentTime = new Date().getTime();
      const difference = targetTime - currentTime;

      if (difference <= 0) {
        setTimeRemaining({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeRemaining({
        days: days < 10 ? `0${days}` : `${days}`,
        hours: hours < 10 ? `0${hours}` : `${hours}`,
        minutes: minutes < 10 ? `0${minutes}` : `${minutes}`,
        seconds: seconds < 10 ? `0${seconds}` : `${seconds}`,
      });
    };

    updateTimer();
    const intervalId = setInterval(updateTimer, 1000);

    return () => clearInterval(intervalId);
  }, [targetDate]);

  // Prevent hydration mismatch between server-side static render and client local time
  if (!mounted) {
    return (
      <div className="countdown">
        <div className="countdown-unit">
          <span className="cd-num">00</span>
          <span className="cd-label">Days</span>
        </div>
        <div className="countdown-unit">
          <span className="cd-num">00</span>
          <span className="cd-label">Hours</span>
        </div>
        <div className="countdown-unit">
          <span className="cd-num">00</span>
          <span className="cd-label">Mins</span>
        </div>
        <div className="countdown-unit">
          <span className="cd-num">00</span>
          <span className="cd-label">Secs</span>
        </div>
      </div>
    );
  }

  return (
    <div className="countdown">
      <div className="countdown-unit">
        <span className="cd-num">{timeRemaining.days}</span>
        <span className="cd-label">Days</span>
      </div>
      <div className="countdown-unit">
        <span className="cd-num">{timeRemaining.hours}</span>
        <span className="cd-label">Hours</span>
      </div>
      <div className="countdown-unit">
        <span className="cd-num">{timeRemaining.minutes}</span>
        <span className="cd-label">Mins</span>
      </div>
      <div className="countdown-unit">
        <span className="cd-num">{timeRemaining.seconds}</span>
        <span className="cd-label">Secs</span>
      </div>
    </div>
  );
}
