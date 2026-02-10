import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Flowers() {
  return (
    <div className="min-h-screen font-story bg-pink-200 flex items-center justify-center p-6">
      <div className="w-full grid md:grid-cols-2 gap-3 items-center">
        {/* LEFT - BOUQUET + FOTO */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="">
          <img
            src="./images/flower.png"
            alt="Memory"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* RIGHT - TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">
            FLOWERS FOR YOU !
          </h1>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">
            Onty Kiten
          </h1>
          <p className="text-gray-700 leading-relaxed text-lg">
            Every flower I see reminds me of you. The softness of each petal,
            the gentle colors, and the quiet beauty they carry feel so similar
            to the way you exist in my life. Your smile brings warmth the same
            way sunlight touches a garden in the morning, slowly waking
            everything with a sense of calm and happiness.
            <br />
            <br />
            Sometimes I think about how you make ordinary days feel different.
            Even in the smallest things, in random conversations, in simple
            moments of silence, there is always something about you that makes
            everything feel lighter and more meaningful. Just like flowers that
            bloom without asking for attention, your presence brings comfort
            without even trying.
            <br />
            <br />
            I feel so lucky to know you, to share stories, laughter, and
            memories that keep growing over time. There are moments I quietly
            remember, small pieces of time that stay in my heart longer than I
            expected. And every time I think about them, it feels warm — the
            kind of warmth that stays even when days get busy or life gets a
            little heavy.
            <br />
        
            <br />
            Thank you for being part of my life, for being someone who makes
            things feel a little more special just by being there. Like flowers,
            you make my world brighter, calmer, and my heart feel fuller in ways
            I can’t always explain, but always feel.
          world brighter and my heart feel fuller. 
          </p>
          <p className="text-xl my-2 font-bold">from: Leaa</p>
          <br />
         <Link to="/home" className="text-center mt-12 px-4 py-2 bg-pink-600 rounded-xl text-white">Back</Link>
        </motion.div>
      </div>
    </div>
  );
}
