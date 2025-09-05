import React, { useState } from "react";
import { motion } from "framer-motion";
import { CountryManuals } from "./entidades";
import AlfredLogo from "./assets/alfred-logo.png";

// ---------- MAIN APP ----------
export default function App() {
  const [authed, setAuthed] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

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
              <input
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400 bg-gray-50"
                type="email"
                placeholder="Email"
                autoComplete="email"
              />
              <input
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400 bg-gray-50"
                type="password"
                placeholder="Password"
                autoComplete="current-password"
              />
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
    <div>
      <nav className="border-gray-200 bg-gray-50">
        <div className="max-w-screen-2xl flex flex-wrap items-center justify-between mx-auto p-4">
          <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img src={AlfredLogo} className="h-8" alt="Alfred Logo" />
          </a>
          <button
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-controls="navbar-solid-bg"
            aria-expanded={showMenu}
            onClick={() => setShowMenu((v) => !v)}
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
          <div
            className={`${showMenu ? "block" : "hidden"} w-full md:block md:w-auto`}
            id="navbar-solid-bg"
          >
            <ul className="flex flex-col font-medium mt-4 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent">
              <li>
                <button
                  onClick={() => setAuthed(false)}
                  className="flex items-center gap-2 py-2 px-3 md:p-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h4a2 2 0 012 2v1" />
                  </svg>
                  Salir
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="max-w-screen-2xl mx-auto p-6">
        <div className="mt-4">
          <CountryManuals />
        </div>
      </div>
    </div>
  );
}
