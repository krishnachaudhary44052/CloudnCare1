import { motion as Motion } from "framer-motion";
import { Wrench, Clock, Sparkles } from "lucide-react";

export default function ComingSoon() {
  return (
    <div className="relative flex flex-col items-center justify-center h-screen overflow-hidden bg-gradient-to-br from-green-100 via-blue-50 to-white text-center px-6">
      
      {/* Animated background glow */}
      <Motion.div
        className="absolute w-[500px] h-[500px] bg-blue-300 rounded-full blur-[150px] opacity-40"
        animate={{
          x: ["-10%", "10%", "-10%"],
          y: ["-5%", "5%", "-5%"],
        }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />

      {/* Top icon animation */}
      <Motion.div
        className="mb-6 text-blue-600"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
      >
        <Wrench size={64} strokeWidth={1.5} />
      </Motion.div>

      {/* Heading */}
      <Motion.h1
        className="text-5xl md:text-6xl font-extrabold text-gray-800 tracking-wide drop-shadow-sm"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Under Development
      </Motion.h1>

      {/* Subtext */}
      <Motion.p
        className="mt-4 text-lg md:text-xl text-gray-600 max-w-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        We’re crafting something amazing for you.  
        Our website will be <span className="text-blue-600 font-semibold">live soon!</span>
      </Motion.p>

      {/* Animated line */}
      <Motion.div
        className="mt-8 w-1/2 h-[3px] bg-gradient-to-r from-green-400 via-blue-500 to-green-400 rounded-full"
        animate={{ x: ["-10%", "10%", "-10%"] }}
        transition={{ repeat: Infinity, duration: 2 }}
      />

      {/* Countdown-like message */}
      <Motion.div
        className="mt-10 flex items-center gap-3 text-gray-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        <Clock className="text-blue-500" size={24} />
        <span className="text-md md:text-lg font-medium">
          Stay tuned — launching soon!
        </span>
        <Sparkles className="text-yellow-500" size={22} />
      </Motion.div>

      {/* Footer note */}
      <div className="absolute bottom-6 text-sm text-gray-500">
        © {new Date().getFullYear()} YourCompanyName. All rights reserved.
      </div>
    </div>
  );
}
