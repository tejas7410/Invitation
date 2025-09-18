import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import "./App.css";

export default function App() {
  const messages = [
    "Yo, got some news for ya 😎",
    "Clear your schedule tomorrow ✌️",
    "Dinner plans locked in 🔥",
    "Just us… and the two fresh juniors 😉"
  ];

  const phoneNumber = import.meta.env.VITE_PHONE_NUMBER;
  ;


  const MSG_DURATION = 3200;        // normal message duration
  const LAST_MSG_DURATION = 7000;   // extra time for the final message
  const CURTAIN_DURATION = 1600;    // curtain open time (ms)

  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [curtainsDone, setCurtainsDone] = useState(false);
  const [index, setIndex] = useState(-1); // -1 = not started
  const [showInvite, setShowInvite] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Start curtain animation shortly after mount
  useEffect(() => {
    const tStart = setTimeout(() => setCurtainsOpen(true), 600);
    const tDone = setTimeout(() => setCurtainsDone(true), 600 + CURTAIN_DURATION + 60);
    return () => {
      clearTimeout(tStart);
      clearTimeout(tDone);
    };
  }, []);

  // Start message sequence when curtains finished opening
  useEffect(() => {
    if (curtainsDone && index === -1) {
      const t = setTimeout(() => setIndex(0), 300);
      return () => clearTimeout(t);
    }
  }, [curtainsDone, index]);

  // Message sequencing and final invite reveal
  useEffect(() => {
    if (index === -1) return;

    if (index < messages.length) {
      const duration = index === messages.length - 1 ? LAST_MSG_DURATION : MSG_DURATION;
      const t = setTimeout(() => setIndex((i) => i + 1), duration);
      return () => clearTimeout(t);
    }

    // index === messages.length => finished messages, show invite after short pause
    if (index === messages.length) {
      const t = setTimeout(() => {
        setShowInvite(true);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4200);
      }, 900);
      return () => clearTimeout(t);
    }
  }, [index, messages.length]);

  return (
    <div className="app-root">
      {showConfetti && <Confetti numberOfPieces={220} recycle={false} />}

      {/* Curtains (left + right) */}
      <motion.div
        className="curtain curtain-left"
        initial={{ x: "0%" }}
        animate={{ x: curtainsOpen ? "-110%" : "0%" }}
        transition={{ duration: CURTAIN_DURATION / 1000, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="curtain curtain-right"
        initial={{ x: "0%" }}
        animate={{ x: curtainsOpen ? "110%" : "0%" }}
        transition={{ duration: CURTAIN_DURATION / 1000, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Central area */}
      <div className="center-area" aria-hidden={showInvite ? "false" : "true"}>
        <AnimatePresence mode="wait">
          {curtainsDone && !showInvite && index >= 0 && index < messages.length && (
            <motion.h1
              key={index}
              className="message"
              initial={{ opacity: 0, y: 30, scale: 0.98, rotateX: 15 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: -28, scale: 0.96, rotateX: -12 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            >
              {messages[index]}
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Butterfly (only during intro, removed once invite shows) */}
        {!showInvite &&
          Array.from({ length: 20 }).map((_, b) => {
            const startX = Math.random() * 100 - 10; // random start X (-10 to 90vw)
            const startY = Math.random() * 100 - 10; // random start Y (-10 to 90vh)
            const endX = Math.random() * 120 - 10;   // random end X (-10 to 110vw)
            const endY = Math.random() * 120 - 10;   // random end Y (-10 to 110vh)

            // Random bright gradient colors
            const colors = [
              ["#FF6B6B", "#FFD93D"],
              ["#6BCB77", "#4D96FF"],
              ["#FF61A6", "#845EC2"],
              ["#F9ED69", "#F08A5D"],
              ["#00C9A7", "#92FE9D"]
            ];
            const [c1, c2] = colors[b % colors.length];

            return (
              <motion.div
                key={b}
                className="butterfly-wrap"
                initial={{ opacity: 0, x: `${startX}vw`, y: `${startY}vh` }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: [`${startX}vw`, `${endX}vw`],
                  y: [`${startY}vh`, `${endY}vh`],
                  rotate: [0, 15, -20, 10, 0],
                  scale: [1, 1.15, 1, 1.1, 1.05]
                }}
                transition={{
                  duration: 12 + Math.random() * 10, // each butterfly has different speed
                  repeat: Infinity,
                  delay: b * 0.5, // staggered entry
                  ease: "easeInOut"
                }}
              >
                <svg
                  className="butterfly-svg"
                  viewBox="0 0 100 80"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={`butterflyGrad-${b}`} x1="0" x2="1">
                      <stop offset="0" stopColor={c1} />
                      <stop offset="1" stopColor={c2} />
                    </linearGradient>
                  </defs>
                  <g>
                    <ellipse
                      cx="30"
                      cy="40"
                      rx="26"
                      ry="18"
                      fill={`url(#butterflyGrad-${b})`}
                      opacity="0.95"
                    />
                    <ellipse
                      cx="70"
                      cy="40"
                      rx="26"
                      ry="18"
                      fill={`url(#butterflyGrad-${b})`}
                      opacity="0.95"
                    />
                    <rect x="48" y="28" width="4" height="24" rx="2" fill="#30221f" />
                    <circle cx="50" cy="22" r="4" fill="#30221f" />
                  </g>
                </svg>
              </motion.div>
            );
          })}




        {/* Invite Card */}
        <AnimatePresence>
          {showInvite && (
            <motion.div
              className="invite-card"
              initial={{ opacity: 0, rotateX: -20, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            >
              <h2 className="invite-title">🍷 Dinner Invitation</h2>
              <p className="invite-sub">You are cordially invited to an evening of fine dining and great company.</p>

              <div className="invite-details">
                <div><strong>📅 Date:</strong> 19th Sept 2025</div>
                <div><strong>⏰ Time:</strong> 6:00 PM</div>
                <div><strong>📍 Venue:</strong> Sagar Gaire Fast Food Corner</div>
              </div>
              <a
                className="rsvp-btn"
                href={`https://wa.me/${phoneNumber}`}
                target="_blank"
                rel="noreferrer noopener"
              >
                Confirm Attendance
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
