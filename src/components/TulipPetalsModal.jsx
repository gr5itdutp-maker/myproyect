'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PETAL_MESSAGES = [
  { id: 1, title: 'Pétalo 1: Tu Sonrisa', text: 'Gracias por iluminar mis días con tu alegría durante este primer mes.' },
  { id: 2, title: 'Pétalo 2: Cada Momento', text: 'Cada pequeña conversación o salida a tu lado se vuelve un gran recuerdo.' },
  { id: 3, title: 'Pétalo 3: El Hilo Rojo', text: 'Coincidir contigo no fue casualidad, estoy muy feliz de haberte encontrado.' },
  { id: 4, title: 'Pétalo 4: Tu Compañía', text: 'Estar a tu lado me llena de paz y me hace infinitamente feliz.' },
  { id: 5, title: 'Pétalo 5: Nuestro Futuro', text: 'Este primer mes es solo el comienzo de muchísimos momentos hermosos por vivir.' }
];

export default function TulipPetalsModal() {
  const [selectedPetal, setSelectedPetal] = useState(null);

  return (
    <div className="bg-gradient-to-br from-rose-950/30 to-purple-950/30 border border-rose-500/30 rounded-2xl p-6 text-center shadow-lg backdrop-blur-md my-6">
      <h3 className="text-lg font-bold text-rose-400 mb-1">🌷 El Tulipán de los Deseos</h3>
      <p className="text-xs text-slate-400 mb-6">Toca cada pétalo para descubrir un mensaje especial</p>

      {/* Grid de Pétalos */}
      <div className="flex justify-center items-center gap-3 mb-4">
        {PETAL_MESSAGES.map((petal) => (
          <motion.button
            key={petal.id}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSelectedPetal(petal)}
            className="w-10 h-10 rounded-tl-full rounded-tr-full rounded-br-full -rotate-45 bg-gradient-to-br from-rose-500 to-pink-600 shadow-md shadow-rose-500/30 border border-rose-300/40 flex items-center justify-center text-white font-bold text-xs"
          >
            <span className="rotate-45">{petal.id}</span>
          </motion.button>
        ))}
      </div>

      {/* Modal interactivo al hacer clic en un pétalo */}
      <AnimatePresence>
        {selectedPetal && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="bg-slate-900/90 border border-rose-500/40 rounded-xl p-4 text-left mt-4 shadow-xl relative"
          >
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-sm font-bold text-rose-300">{selectedPetal.title}</h4>
              <button 
                onClick={() => setSelectedPetal(null)} 
                className="text-slate-400 hover:text-white text-xs px-2 py-1 bg-slate-800 rounded-md"
              >
                ✕ Cerrar
              </button>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">{selectedPetal.text}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}