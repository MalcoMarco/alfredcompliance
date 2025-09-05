import React, { useState } from "react";
import { motion } from "framer-motion";
import { CountryManuals } from "./entidades";
import AlfredLogo from "./assets/alfred-logo.png";

// ---------- MAIN APP ----------
export default function App() {
  const [authed, setAuthed] = useState(false);

  if (!authed) {
    return (
      <div className="min-h-screen grid md:grid-cols-2" style={{ background: "#0f1020" }}>
        {/* Panel izquierdo */}
        <div className="hidden md:flex items-center justify-center p-10 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-md"
          >
            <div className="text-3xl font-bold text-white leading-tight">
              Beyond Banking — <span className="text-white/80">Seamless. Scalable. Compliant.</span>
            </div>
            <p className="mt-4 text-white/70">
              Accede al Portal de Cumplimiento para gestionar KYC/KYB, políticas, evidencias, auditorías y monitoreo.
            </p>
          </motion.div>
        </div>

        {/* Panel derecho */}
        <div className="flex items-center justify-center p-8 md:p-12 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm text-center"
          >
            {/* LOGO DE ALFRED */}
            <div className="flex justify-center mb-4">
              <img src={AlfredLogo} alt="AlfredPay Logo" className="h-14 w-auto object-contain" />
            </div>

            <h1 className="mt-2 text-2xl font-semibold text-gray-900">AlfredPay® Compliance</h1>
            <p className="text-gray-500">Inicia sesión para continuar</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAuthed(true); // Simula login
              }}
              className="space-y-4 mt-6"
            >
              <input className="w-full rounded-xl border-gray-300" type="email" placeholder="Email" />
              <input className="w-full rounded-xl border-gray-300" type="password" placeholder="Password" />
              <button
                type="submit"
                className="w-full rounded-xl py-2.5 font-semibold text-white shadow-md"
                style={{ background: "#0F2A6B" }}
              >
                Entrar
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    );
  }

  // Si está logueado, muestra el dashboard
  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Dashboard Compliance</h1>
        <button onClick={() => setAuthed(false)} className="rounded-xl border px-3 py-1.5">
          Salir
        </button>
      </div>
      <div className="mt-4">
        <CountryManuals />
      </div>
    </div>
  );
}
