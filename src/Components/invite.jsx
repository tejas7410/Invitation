import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import "./App.css";

export default function App() {
    const messages = [
        "Something exciting is coming…",
        "Are you ready?",
        "Clear your calendar…",
        "Because it’s time to party! 🎶",
        "Let’s celebrate together 🎉"
    ];

    const [index, setIndex] = useState(0);
    const [showInvite, setShowInvite] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        if (index < messages.length) {
            const timer = setTimeout(() => {
                setIndex((prev) => prev + 1);
            }, 2000);
            return () => clearTimeout(timer);
        } else {
            setShowInvite(true);
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 3000);
        }
    }, [index]);

    return (
        <div className="app">
            {showConfetti && <Confetti />}

            <AnimatePresence>
                {!showInvite && index < messages.length && (
                    <motion.h1
                        key={index}
                        className="message"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        transition={{ duration: 0.8 }}
                    >
                        {messages[index]}
                    </motion.h1>
                )}
            </AnimatePresence>

            {showInvite && (
                <motion.div
                    className="invite-card"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 120 }}
                >
                    <h2>🎉 You’re Invited! 🎉</h2>
                    <p>Join us for an unforgettable night!</p>
                    <p>📅 Date: 25th Sept 2025</p>
                    <p>⏰ Time: 7:00 PM onwards</p>
                    <p>📍 Venue: The Grand Hall, Gwalior</p>
                    <a
                        href="https://wa.me/91XXXXXXXXXX"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rsvp-btn"
                    >
                        RSVP Now
                    </a>
                </motion.div>
            )}
        </div>
    );
}
