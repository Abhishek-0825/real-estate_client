import { motion } from "framer-motion";
import { Home } from "lucide-react";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center relative">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8"
      >
        {/* Branding */}
        <div className="flex items-center justify-center mb-6">
          <Home className="w-8 h-8 text-emerald-600 mr-2" />
          <h1 className="text-2xl font-extrabold text-emerald-700">
            RealEstatePro
          </h1>
        </div>

        {/* Page Title */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          {title}
        </h2>
        {subtitle && (
          <p className="text-center text-gray-500 mb-6">{subtitle}</p>
        )}

        {children}
      </motion.div>
    </div>
  );
}
