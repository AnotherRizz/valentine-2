import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ForYou() {
  return (
    <div className="min-h-screen font-story bg-pink-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-6xl bg-pink-200 rounded-2xl shadow-xl grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        
        {/* LEFT - FOTO BESAR */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-pink-600"
        >
          <img
            src="./images/6.png"
            alt="Memory"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* RIGHT - UCAPAN */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="p-8 md:p-10 bg-pink-100 overflow-y-auto"
        >
          <h2 className="text-3xl font-bold mb-4">Happy Valentine Onty Kiten💗</h2>

          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Even though miles separate us, I feel you in every laugh,
              every story, and every moment we’ve shared. You’re not
              just a Onty, you’re home in a person.
            </p>

            <p>
              Thank you for being someone I can always talk to, someone
              who listens without judging, and someone who understands
              even when I don’t explain much.
            </p>

            <p>
              My world feels lighter because you’re in it. In every
              random memory, every small joke, and every late-night
              conversation — you’re always there.
            </p>

            <p>
              I may not say it often, but I’m really grateful to have
              you as my Onty Kiten. You make ordinary days feel warm
              and meaningful.
            </p>

            <p className="font-semibold pt-4">
              Happy Valentine’s Day, for the Onty Kiten who means so
              much to me.
            </p>
          </div>
        </motion.div>
      </div>
      <Link to="/home" className="text-center mt-6 px-4 py-2 bg-pink-600 rounded-xl text-white">Back</Link>
    </div>
  );
}
