import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="h-screen max-w-6xl mx-auto font-story flex items-center justify-center text-3xl font-bold">
      <div className="grid grid-cols-2 gap-10">
         <Link to="/gallery" className=" text-center">
        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          src="https://i.pinimg.com/originals/5e/ae/ef/5eaeef8e369ed1e63fb990dbb468cdb0.gif"
           className="w-40 mb-2 p-2 bg-pink-600 rounded-full"
        />Story</Link>
        <Link to="/music" className=" text-center">
        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          src="https://i.pinimg.com/originals/c5/f5/05/c5f5055d17a01239f44333f851e6b89e.gif"
          className="w-40 mb-2 p-2 bg-pink-600 rounded-full"
        />Music</Link>
        <Link to="/foryou" className=" text-center">
        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          src="https://i.pinimg.com/originals/35/43/4e/35434e945ab6aa2489d4753a74ecf6ca.gif"
           className="w-40 mb-2 p-2 bg-pink-600 rounded-full"
        />For You</Link>
        <Link to="/flowers" className=" text-center">
        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          src="https://i.pinimg.com/originals/db/aa/c1/dbaac13f6278b91a15e480752b8a7242.gif"
          className="w-40 mb-2 p-2 bg-pink-600 rounded-full"
        />Gift</Link>
      </div>
    </div>
  );
}
