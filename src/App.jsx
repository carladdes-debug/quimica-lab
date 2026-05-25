import { useState, useEffect } from 'react'

export default function App() {
  const [modo, setModo] = useState('materia')

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-4 gap-4">

      <h1 className="text-cyan-400 text-2xl font-bold">
        Laboratorio Químico Virtual
      </h1>

      {/* selector de modo */}
      <div className="flex gap-2">
        <button
          onClick={() => setModo('materia')}
          className={`px-3 py-1 rounded ${modo === 'materia' ? 'bg-cyan-500' : 'bg-white/10'}`}
        >
          Materia
        </button>

        <button
          onClick={() => setModo('mezcla')}
          className={`px-3 py-1 rounded ${modo === 'mezcla' ? 'bg-pink-500' : 'bg-white/10'}`}
        >
          Mezclas
        </button>

        <button
          onClick={() => setModo('reaccion')}
          className={`px-3 py-1 rounded ${modo === 'reaccion' ? 'bg-green-500' : 'bg-white/10'}`}
        >
          Reacciones
        </button>
      </div>

      {/* render dinámico */}
      {modo === 'materia' && <Materia />}
      {modo === 'mezcla' && <Mezcla />}
      {modo === 'reaccion' && <Reaccion />}

    </div>
  )
}

/* =========================
   1. MATERIA (masa → partículas)
========================= */
function Materia() {
  const [masa, setMasa] = useState(50)

  const cantidad = Math.min(120, Math.floor(masa / 2))

  const particulas = Array.from({ length: cantidad })

  return (
    <div className="flex flex-col items-center gap-4">

      <input
        type="range"
        min="1"
        max="200"
        value={masa}
        onChange={(e) => setMasa(Number(e.target.value))}
        className="w-80"
      />

      <p className="text-gray-400 text-sm">
        Masa → partículas (modelo simplificado)
      </p>

      <div className="grid grid-cols-12 gap-1 w-[340px] h-[340px] border border-white/10 p-2">
        {particulas.map((_, i) => (
          <div key={i} className="w-2 h-2 bg-cyan-400 rounded-full" />
        ))}
      </div>

    </div>
  )
}

/* =========================
   2. MEZCLAS (concentración)
========================= */
function Mezcla() {
  const [soluto, setSoluto] = useState(50)
  const [volumen, setVolumen] = useState(200)

  const intensidad = Math.min(1, soluto / volumen * 3)
  const cantidad = Math.floor(intensidad * 180)

  const particulas = Array.from({ length: cantidad })

  return (
    <div className="flex flex-col items-center gap-4">

      <input
        type="range"
        min="10"
        max="100"
        value={soluto}
        onChange={(e) => setSoluto(Number(e.target.value))}
        className="w-80"
      />

      <input
        type="range"
        min="100"
        max="500"
        value={volumen}
        onChange={(e) => setVolumen(Number(e.target.value))}
        className="w-80"
      />

      <p className="text-gray-400 text-sm">
        Concentración visual del sistema
      </p>

      <div className="relative w-[340px] h-[340px] border border-white/10 bg-blue-950/30 overflow-hidden">

        <div className="absolute inset-0 bg-blue-500/10" />

        {particulas.map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-pink-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3 + intensidad * 0.7
            }}
          />
        ))}

      </div>

    </div>
  )
}

/* =========================
   3. REACCIONES (estequiometría)
========================= */
function Reaccion() {
  const [a, setA] = useState(80)
  const [b, setB] = useState(50)

  const reaccion = Math.min(Math.floor(a / 2), b)

  const excesoA = a - reaccion * 2
  const excesoB = b - reaccion

  const particulas = [
    ...Array(excesoA).fill('A'),
    ...Array(excesoB).fill('B'),
    ...Array(reaccion).fill('C')
  ]

  return (
    <div className="flex flex-col items-center gap-4">

      <input
        type="range"
        min="0"
        max="100"
        value={a}
        onChange={(e) => setA(Number(e.target.value))}
        className="w-80"
      />

      <input
        type="range"
        min="0"
        max="100"
        value={b}
        onChange={(e) => setB(Number(e.target.value))}
        className="w-80"
      />

      <p className="text-gray-400 text-sm">
        2A + 1B → C (estequiometría visual)
      </p>

      <div className="relative w-[340px] h-[340px] border border-white/10 overflow-hidden">

        {particulas.map((p, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full ${
              p === 'A'
                ? 'bg-cyan-400'
                : p === 'B'
                ? 'bg-pink-400'
                : 'bg-green-400'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          />
        ))}

      </div>

    </div>
  )
}