import { motion } from "framer-motion";

function App() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <motion.h1
        className="text-4xl font-bold text-blue-600"
        initial={{ opacity: 0, y: -50 }}   // starting state
        animate={{ opacity: 1, y: 0 }}     // animate to
        transition={{ duration: 0.8 }}     // animation speed
      >
        Hello Framer Motion 🎉
      </motion.h1>
    </div>
  );
}

export default App;
