import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Music() {
  return (
    <div className="min-h-screen bg-pink-300 flex flex-col items-center justify-center font-story p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6"
      >
        <h1 className="text-2xl font-bold text-center mb-4">
          Special Song For You
        </h1>

        {/* YouTube Embed */}
        <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-xl"
            src="https://www.youtube.com/embed/HkAB1Gavw1Y?autoplay=0"
            title="YouTube music player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <p className="text-center text-gray-500 mt-4">
          Play this when you miss me.
        </p>
      </motion.div>
      <Link to="/home" className="text-center mt-6 px-4 py-2 bg-pink-600 rounded-xl text-white">Back</Link>
    </div>
  );
}
