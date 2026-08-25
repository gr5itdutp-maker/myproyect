'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function TypewriterText({ text, speed = 35, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < text.length) {
          return prev + 1;
        } else {
          clearInterval(timer);
          if (onComplete) onComplete();
          return prev;
        }
      });
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return <span>{text.slice(0, currentIndex)}</span>;
}

export default function Home() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [openedPetals, setOpenedPetals] = useState([]);
  const [activePetal, setActivePetal] = useState(null);
  const [scratchProgress, setScratchProgress] = useState(0);
  const [typingDone, setTypingDone] = useState(false);

  // Referencia para controlar el audio en React
  const audioRef = useRef(null);

  const anniversaryDay = 25;
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  const petals = [
    { id: 1, title: 'Tus Abrazos', text: 'Tienen el poder de calmar cualquier día difícil en un segundo.' },
    { id: 2, title: 'Tu Risa', text: 'Mi melodía favorita, la que quiero escuchar por siempre.' },
    { id: 3, title: 'Tus Miradas', text: 'Esa forma en la que me miras y me haces sentir la persona más afortunada.' },
    { id: 4, title: 'El Hilo Rojo', text: 'Demuestra que no fue casualidad cruzarnos en este camino.' },
    { id: 5, title: 'Nuestro Futuro', text: 'Este primer mes es solo la chispa de todo lo bonito que vamos a construir.' }
  ];

  // Inicializar audio
  useEffect(() => {
    audioRef.current = new Audio('/cancion.mp3');
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Función para reproducir o pausar la música
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Error al reproducir audio:", err);
      });
    }
  };

  // Iniciar experiencia y reproducir música automáticamente al abrir
  const startExperience = () => {
    setStep(1);
    if (audioRef.current && !isPlaying) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {});
    }
  };

  const handleScratch = () => {
    if (scratchProgress < 100) {
      setScratchProgress((prev) => Math.min(prev + 20, 100));
    }
  };

  return (
    <main className="min-h-screen bg-[#0b0813] text-slate-100 flex justify-center items-center px-4 py-8 font-sans relative overflow-hidden select-none">
      
      <div className="absolute w-96 h-96 bg-rose-600/15 rounded-full blur-[120px] -top-20 -left-20 pointer-events-none animate-pulse" />
      <div className="absolute w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] -bottom-20 -right-20 pointer-events-none animate-pulse" />

      <div className="w-full max-w-md relative z-10">
        <AnimatePresence mode="wait">

          {/* PASO 0: INTRO */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.8 } }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-2xl shadow-2xl space-y-6 relative"
            >
              <div className="relative cursor-pointer group" onClick={startExperience}>
                <motion.div
                  animate={{ scale: [1, 1.08, 1], rotate: [0, 2, -2, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="w-24 h-24 bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 rounded-3xl mx-auto flex items-center justify-center text-4xl shadow-2xl shadow-rose-500/30 border border-white/20"
                >
                  ✉️
                </motion.div>
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-rose-500/80 text-[10px] text-white px-3 py-0.5 rounded-full backdrop-blur-md border border-white/30 font-semibold tracking-wider">
                  SELLO DE CERA
                </span>
              </div>

              <div className="space-y-2 pt-2">
                <h1 className="text-xl font-serif font-bold text-rose-200 tracking-wide">Una Carta Especial</h1>
                <p className="text-[11px] text-rose-300/80 font-medium">De: Wilson • Para: Angelica</p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed italic font-serif px-2">
                "Tómate un momento, ponte cómoda y activa tu sonido..."
              </p>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={startExperience}
                className="w-full py-4 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-bold rounded-2xl text-xs shadow-xl shadow-rose-500/25 tracking-wider uppercase border border-rose-400/30"
              >
                Romper Sello y Comenzar ✨
              </motion.button>
            </motion.div>
          )}

          {/* PASO 1: HILO ROJO */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
              className="bg-white/5 border border-white/10 rounded-3xl p-7 backdrop-blur-2xl space-y-6 shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <span className="text-2xl">🧵</span>
                <div>
                  <h2 className="text-base font-serif font-bold text-rose-200">El Hilo Rojo del Destino</h2>
                  <p className="text-[10px] text-slate-400">Capítulo I</p>
                </div>
              </div>

              <div className="min-h-[120px] text-xs text-slate-200 leading-relaxed italic font-serif bg-black/20 p-4 rounded-2xl border border-white/5">
                <TypewriterText
                  text="Dicen que un hilo rojo invisible conecta a aquellas personas que están destinadas a encontrarse. No importa el tiempo, la distancia ni las circunstancias... El hilo se puede estirar o enredar, pero jamás romper. Gracias por cruzarte en mi camino."
                  speed={35}
                  onComplete={() => setTypingDone(true)}
                />
              </div>

              <AnimatePresence>
                {typingDone && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => setStep(2)}
                    className="w-full py-3.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl text-xs shadow-lg shadow-rose-500/30 transition-all"
                  >
                    Abrir el Calendario de Recuerdos 📅 ➔
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* PASO 2: CALENDARIO & REPRODUCTOR DE MÚSICA */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-5"
            >
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl space-y-4 shadow-2xl">
                <div className="text-center border-b border-white/10 pb-3">
                  <h3 className="text-base font-serif font-bold text-white">Nuestro Mes de Agosto</h3>
                  <p className="text-[10px] text-rose-300">Presiona el corazón para descubrir la sorpresa</p>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  {['L','M','M','J','V','S','D'].map((d, i) => (
                    <span key={i} className="font-bold text-rose-400 text-[10px]">{d}</span>
                  ))}

                  {daysInMonth.map((day) => {
                    const isAnniversary = day === anniversaryDay;
                    return (
                      <motion.button
                        key={day}
                        whileTap={{ scale: 0.85 }}
                        onClick={() => setSelectedDay(day)}
                        className={`py-2 rounded-xl text-xs font-serif transition-all ${
                          isAnniversary 
                            ? 'bg-rose-500 text-white font-bold shadow-lg shadow-rose-500/60 animate-bounce' 
                            : 'hover:bg-white/10 text-slate-400'
                        }`}
                      >
                       {isAnniversary ? `${day} ❤️` : day}
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {selectedDay === 25 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-slate-900/95 border border-rose-500/40 rounded-2xl p-4 text-center space-y-3 shadow-2xl mt-2"
                    >
                      <h4 className="text-xs font-bold text-rose-300">¡25 de Agosto! Nuestro Día ❤️</h4>
                      <p className="text-[11px] text-slate-300 italic">
                        Toca la foto varias veces para limpiar el cristal y descubrir nuestro recuerdo:
                      </p>

                      <div 
                        onClick={handleScratch}
                        className="relative w-full h-44 rounded-xl overflow-hidden cursor-pointer border border-white/20 shadow-inner group"
                      >
                        <img 
                          src="/foto1.jpg" 
                          alt="Nuestra Foto" 
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800'; }}
                        />
                        <div 
                          className="absolute inset-0 bg-slate-900/90 backdrop-blur-md flex items-center justify-center transition-all duration-300"
                          style={{ opacity: (100 - scratchProgress) / 100 }}
                        >
                          <span className="text-xs text-rose-300 font-bold bg-black/40 px-3 py-1.5 rounded-full border border-rose-500/30">
                            ✨ Toca para revelar ({scratchProgress}%)
                          </span>
                        </div>
                      </div>

                      {scratchProgress >= 100 && (
                        <p className="text-[11px] text-emerald-400 font-medium animate-pulse">
                          ¡El comienzo del capítulo más bonito de mi vida!
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* REPRODUCTOR INTERACTIVO CON MÚSICA REAL */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-2xl flex items-center gap-4">
                <motion.div 
                  animate={{ rotate: isPlaying ? 360 : 0 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 rounded-full overflow-hidden border-2 border-rose-500 flex-shrink-0"
                >
                  <img src="/foto2.jpg" alt="Disco" className="w-full h-full object-cover" />
                </motion.div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white truncate">La Promesa</p>
                  <p className="text-[10px] text-slate-400 truncate">Melendi</p>
                </div>
                <button
                  onClick={togglePlay}
                  className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center text-xs shadow-lg shadow-rose-500/40 font-bold"
                >
                  {isPlaying ? '❚❚' : '▶'}
                </button>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="w-1/3 py-3 bg-white/5 rounded-xl text-xs text-slate-400">
                  ❮ Atrás
                </button>
                <button onClick={() => setStep(3)} className="w-2/3 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-xl text-xs shadow-lg">
                  Continuar al Tulipán 🌷 ➔
                </button>
              </div>
            </motion.div>
          )}

          {/* PASO 3: TULIPÁN */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-5"
            >
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl text-center space-y-4 shadow-2xl">
                <h3 className="text-base font-serif font-bold text-rose-200">El Tulipán de los Deseos</h3>
                <p className="text-[11px] text-slate-400">Deshoja los pétalos tocándolos suavemente</p>

                <div className="flex justify-center items-center gap-2 py-4">
                  {petals.map((petal) => {
                    const isOpened = openedPetals.includes(petal.id);
                    return (
                      <motion.button
                        key={petal.id}
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          setActivePetal(petal);
                          if (!openedPetals.includes(petal.id)) {
                            setOpenedPetals([...openedPetals, petal.id]);
                          }
                        }}
                        className={`w-11 h-14 rounded-tl-full rounded-tr-full rounded-br-full -rotate-45 border transition-all duration-500 ${
                          isOpened 
                            ? 'bg-gradient-to-br from-rose-400 to-pink-600 border-rose-300 shadow-lg shadow-rose-500/50 scale-105' 
                            : 'bg-white/10 border-white/20'
                        }`}
                      >
                        <span className="rotate-45 block text-xs font-bold text-white">{petal.id}</span>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {activePetal && (
                    <motion.div
                      key={activePetal.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-slate-900/90 border border-rose-500/30 rounded-2xl p-4 text-left space-y-1 shadow-2xl"
                    >
                      <h4 className="text-xs font-bold text-rose-300">{activePetal.title}</h4>
                      <p className="text-xs text-slate-200 leading-relaxed font-serif italic">{activePetal.text}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="w-1/3 py-3 bg-white/5 rounded-xl text-xs text-slate-400">
                  ❮ Atrás
                </button>
                <button onClick={() => setStep(4)} className="w-2/3 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-xl text-xs shadow-lg">
                  Leer Carta Final ❤️
                </button>
              </div>
            </motion.div>
          )}

          {/* PASO 4: CARTA FINAL */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-b from-rose-950/60 via-slate-900/90 to-slate-950 border border-rose-500/40 p-8 rounded-3xl backdrop-blur-2xl text-center space-y-5 shadow-2xl"
            >
              <motion.div 
                animate={{ scale: [1, 1.15, 1] }} 
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="text-4xl"
              >
                👑
              </motion.div>

              <h3 className="text-lg font-serif font-bold text-rose-200">Feliz Primer Mes, Mi Amor</h3>

              <div className="text-xs text-slate-200 leading-relaxed italic font-serif space-y-3 bg-black/20 p-4 rounded-2xl border border-white/5">
                <p>"Gracias por cada sonrisa, por cada conversación y por la tranquilidad que me das."</p>
                <p>"Este primer mes es solo el primer capítulo de una historia hermosa que quiero seguir viviendo a tu lado."</p>
              </div>

              <div className="pt-2 border-t border-white/10">
                <p className="text-xs font-bold text-amber-300">Con todo mi cariño, Wilson ❤️</p>
              </div>

              <button
                onClick={() => { setStep(0); setScratchProgress(0); setOpenedPetals([]); }}
                className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs text-slate-400 border border-white/10"
              >
                🔄 Revivir la Experiencia
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}