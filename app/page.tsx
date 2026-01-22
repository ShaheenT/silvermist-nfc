"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Simple confetti effect
function Confetti() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
          style={{
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
            animationDelay: `${Math.random()}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function SilvermistNFCDemo() {
  const [showInfoButtons, setShowInfoButtons] = useState(false);
  const [attendanceCount, setAttendanceCount] = useState(0);
  const [emergencyCount, setEmergencyCount] = useState(0);
  const [attendanceSuccess, setAttendanceSuccess] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [modalContent, setModalContent] = useState<"attendance" | "emergency" | "events" | null>(null);

  const toggleInfo = () => setShowInfoButtons(!showInfoButtons);

  const handleAttendance = () => {
    setAttendanceCount(attendanceCount + 1);
    setAttendanceSuccess(true);
    setShowConfetti(true);
    setModalContent("attendance");
    setTimeout(() => setAttendanceSuccess(false), 1500);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  const handleEmergency = () => {
    setEmergencyCount(emergencyCount + 1);
    setModalContent("emergency");
  };

  const handleEvents = () => {
    setModalContent("events");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#1a264c] px-6 py-12 relative">
      {/* Logo */}
      <img
        src="/silvermist-logo.png"
        alt="Silvermist Academy"
        className="w-92 h-42 mb-8"
      />

      {/* Top Branding Button */}
      <div className="w-full max-w-sm mb-6">
        <button
          onClick={toggleInfo}
          className="w-full bg-white text-[#6f8f7a] font-bold py-4 rounded-xl shadow-md active:scale-95 transition"
        >
          Silvermist Academy
        </button>

        <AnimatePresence>
          {showInfoButtons && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="flex flex-col gap-3 mt-3 overflow-hidden"
            >
              <a
                href="https://silvermistacademy.co.za/about/"
                className="bg-gray-100 text-gray-800 py-3 rounded-xl shadow-sm text-center"
              >
                About
              </a>
              <a
                href="https://silvermistacademy.co.za/class-structure/"
                className="bg-gray-100 text-gray-800 py-3 rounded-xl shadow-sm text-center"
              >
                Class Structure
              </a>
              <a
                href="https://silvermistacademy.co.za/the-little-farm-school/"
                className="bg-gray-100 text-gray-800 py-3 rounded-xl shadow-sm text-center"
              >
                The Little Farm School
              </a>
              <a
                href="https://silvermistacademy.co.za/contact/"
                className="bg-gray-100 text-gray-800 py-3 rounded-xl shadow-sm text-center"
              >
                Contact Us
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Functional Buttons */}
      <div className="w-full max-w-sm flex flex-col gap-4">
        <button
          onClick={handleAttendance}
          className="w-full bg-white text-[#6f8f7a] font-semibold py-4 rounded-xl shadow-md active:scale-95 transition relative"
        >
          Attendance Check-ins ({attendanceCount})
          {attendanceSuccess && (
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500 font-bold text-xl animate-bounce">
              ✓
            </span>
          )}
        </button>
        <button
          onClick={handleEmergency}
          className="w-full bg-white text-[#6f8f7a] font-semibold py-4 rounded-xl shadow-md active:scale-95 transition"
        >
          Emergency Updates ({emergencyCount})
        </button>
        <button
          onClick={handleEvents}
          className="w-full bg-white text-[#6f8f7a] font-semibold py-4 rounded-xl shadow-md active:scale-95 transition"
        >
          Event Days / Open Days
        </button>
      </div>

      {/* Real-time modal */}
      {modalContent && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-40">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80 text-center">
            {modalContent === "attendance" && (
              <>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Attendance Check-ins</h2>
                <p className="text-gray-700 text-lg mb-2">Current count: {attendanceCount}</p>
                <p className="text-gray-600 text-sm">Demo: Each tap represents a student check-in.</p>
              </>
            )}
            {modalContent === "emergency" && (
              <>
                <h2 className="text-2xl font-bold mb-4 text-red-600">Emergency Update</h2>
                <p className="text-gray-700 text-lg mb-2">Triggered {emergencyCount} time(s)</p>
                <p className="text-gray-600 text-sm">Demo: Parents would see alert messages immediately.</p>
              </>
            )}
            {modalContent === "events" && (
              <>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Market Day Event</h2>
               <img
  src="/marketday.png"
  alt="Market Day"
  className="w-full rounded-lg mb-3 shadow-sm"
/>

                <p className="text-gray-700 font-semibold text-lg">Saturday, 28 Jan 2026</p>
                <p className="text-gray-600 text-sm mt-1">Join us for a fun day at the Little Farm School market!</p>
              </>
            )}
            <button
              onClick={() => setModalContent(null)}
              className="mt-4 bg-[#6f8f7a] text-white py-2 px-4 rounded-xl font-semibold shadow-md"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Confetti */}
      {showConfetti && <Confetti />}
    </main>
  );
}
