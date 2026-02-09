import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Wrong() {
  return (
    <div className="h-screen font-story flex flex-col items-center justify-center text-3xl font-bold text-pink-500">
      <motion.img
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        src="https://i.pinimg.com/originals/e4/32/bf/e432bf0f3498b564d25995c2594b5222.gif"
        className="w-40 mb-6"
      />
      <h2 className="text-center"> Wrong Password,  <br /> You Sure You're My Bestie?</h2>

      <Link to="/" className="text-center mt-6 px-4 py-2 bg-pink-600 rounded-xl text-white">Try Again</Link>
    </div>
  );
}
