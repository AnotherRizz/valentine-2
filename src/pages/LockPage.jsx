import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const CORRECT_PIN = "1234";

export default function LockPage() {
  const [pin, setPin] = useState("");
  const navigate = useNavigate();

  const handlePress = (num) => {
    if (pin.length >= 4) return;
    const newPin = pin + num;
    setPin(newPin);

    if (newPin.length === 4) {
      setTimeout(() => {
        if (newPin === CORRECT_PIN) {
          navigate("/home");
        } else {
          navigate("/wrong");
        }
      }, 300);
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  return (
    <div className="h-screen grid grid-cols-1 md:grid-cols-2 font-story">
      {/* LEFT */}
      <div className=" bg-white flex flex-col items-center justify-center text-center p-10">
        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          src="https://i.pinimg.com/originals/9c/0b/3c/9c0b3cc7a69322286765f688ad3d4901.gif"
          className="w-40 mb-6"
        />

        <h1 className="text-4xl text-pink-600 font-bold mb-2">
          For your eyes only
        </h1>
        <p className="text-gray-500">
          Enter our monthary to continue
        </p>
      </div>

      {/* RIGHT */}
      <div className=" bg-pink-400 flex flex-col items-center justify-center">
        {/* PIN DOTS */}
        <div className="flex gap-4 mb-8">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full border-2 border-black ${
                i < pin.length ? "bg-black" : ""
              }`}
            />
          ))}
        </div>

        {/* KEYPAD */}
        <div className="grid grid-cols-3 gap-4">
          {[1,2,3,4,5,6,7,8,9].map((n) => (
            <motion.button
              whileTap={{ scale: 0.9 }}
              key={n}
              onClick={() => handlePress(n.toString())}
              className="w-18 h-18 cursor-pointer rounded-full border-2 border-black text-lg font-bold bg-white"
            >
              {n}
            </motion.button>
          ))}

          <div />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => handlePress("0")}
            className="w-18 h-18 cursor-pointer rounded-full border-2 border-black text-lg font-bold bg-white"
          >
            0
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleDelete}
            className="w-18 h-18 cursor-pointer rounded-full border-2 border-black text-lg font-bold bg-red-200"
          >
            ⌫
          </motion.button>
        </div>
      </div>
    </div>
  );
}
