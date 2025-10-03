import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "@/components/uis/button";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white px-4">
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-9xl font-extrabold tracking-widest text-red-500 drop-shadow-lg"
      >
        404
      </motion.h1>

      <motion.p
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-4 text-lg text-gray-300"
      >
        Oops! The page you’re looking for doesn’t exist.
      </motion.p>

      <motion.div
        whileHover={{ scale: 1.05, rotate: 1 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8"
      >
        <Button
          onClick={() => navigate("/")}
          className="rounded-2xl bg-red-500 px-6 py-3 text-lg font-semibold shadow-lg transition hover:bg-red-600"
        >
          Go Home
        </Button>
      </motion.div>

      {/* Interactive animated background dots */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-2 w-2 rounded-full bg-red-500/30"
            initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
            animate={{
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              repeatType: "mirror",
            }}
          />
        ))}
      </div>
    </div>
  );
}
