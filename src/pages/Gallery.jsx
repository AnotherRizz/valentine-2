import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const photos = [
  {
    id: 1,
    src: "./images/1.png",
    text: "I still remember the first time we shared a moment together."
  },
  {
    id: 2,
    src: "./images/3.png",
    text: "Every laugh and every story became a memory I hold close."
  },
  {
    id: 3,
    src: "./images/2.png",
    text: "Even miles apart, memories stay warm and real."
  },
  {
    id: 4,
    src: "./images/4.png",
    text: "Moments like this are simple, but they mean everything."
  }
];

export default function Gallery() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-pink-300 py-12 px-6 font-story">
      <h1 className="text-3xl font-bold text-center mb-10">
        Our Memories
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {photos.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -2 : 2 }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="bg-white p-4 rounded-xl shadow-lg"
          >
            <img
              src={item.src}
              alt="memory"
              className="w-full h-full object-cover rounded-md mb-4"
            />

            <p className="text-pink-700 text-xl -mt-20 leading-relaxed">
              {item.text}
            </p>
          </motion.div>
        ))}
      </div>
      <Link to="/home" className="text-center  mt-6 px-4 py-2 bg-pink-600 rounded-xl text-white">Back</Link>
    </div>
  );
}
