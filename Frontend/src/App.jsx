// Teste iniciado
import { useState } from "react";

import Login from "./pages/Login";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Aeronaves from "./pages/Aeronaves";
import Producao from "./pages/Producao";
import Funcionarios from "./pages/Funcionarios";

export default function App() {

  // LOGIN
  const [logado, setLogado] = useState(false);

  // CONTROLE DAS PÁGINAS
  const [pagina, setPagina] = useState("dashboard");

  // LOGIN
  if (!logado) {
    return <Login setLogado={setLogado} />;
  }

  return (

    <div className="min-h-screen bg-[#0b0f14] text-white overflow-x-hidden">

      {/* SIDEBAR */}
      <Sidebar setPagina={setPagina} />

      {/* CONTEÚDO */}
      <main
        className="
          ml-24
          md:ml-28

          p-4
          md:p-8

          min-h-screen

          overflow-x-hidden
          overflow-y-auto
        "
      >

        {/* FUNDO */}
        <div
          className="
            fixed
            inset-0
            opacity-10
            bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]
            pointer-events-none
          "
        ></div>

        <div className="relative z-10">

          {/* HEADER */}
          <Header />

          {/* DASHBOARD */}
          {pagina === "dashboard" && (
            <>

              {/* HERO */}
              <section
                className="
                  relative
                  overflow-hidden

                  rounded-[40px]

                  border
                  border-white/10

                  bg-gradient-to-br
                  from-[#111827]
                  via-[#0f172a]
                  to-[#020617]

                  p-8
                  md:p-12

                  mt-6
                "
              >

                {/* EFEITOS */}
                <div
                  className="
                    absolute
                    -top-20
                    -right-20

                    w-72
                    h-72

                    bg-blue-500/20
                    blur-[120px]
                    rounded-full
                  "
                ></div>

                <div
                  className="
                    absolute
                    bottom-0
                    left-0

                    w-72
                    h-72

                    bg-cyan-500/10
                    blur-[120px]
                    rounded-full
                  "
                ></div>

                <div className="relative z-10">

                  <p
                    className="
                      uppercase
                      tracking-[0.4em]
                      text-blue-400
                      text-xs
                      font-bold
                    "
                  >
                    Aerospace Management Platform
                  </p>

                  <h1
                    className="
                      text-4xl
                      md:text-6xl
                      font-black
                      leading-tight
                      mt-5

                      max-w-4xl
                    "
                  >
                    Gestão Inteligente de
                    <span className="text-blue-400">
                      {" "}Produção Aeronáutica
                    </span>
                  </h1>

                  <p
                    className="
                      text-gray-400
                      text-sm
                      md:text-lg

                      mt-6

                      max-w-2xl
                      leading-relaxed
                    "
                  >
                    Controle aeronaves, etapas de produção,
                    testes operacionais e gerenciamento técnico
                    em uma plataforma moderna e responsiva.
                  </p>

                  {/* BOTÕES */}
                  <div
                    className="
                      flex
                      flex-wrap
                      gap-4
                      mt-10
                    "
                  >

                    <button
                      onClick={() => setPagina("aeronaves")}
                      className="
                        bg-blue-600
                        hover:bg-blue-500

                        transition-all

                        px-6
                        py-4

                        rounded-2xl

                        font-bold
                        text-sm
                        md:text-base

                        shadow-lg
                        shadow-blue-500/20
                      "
                    >
                      Gerenciar Aeronaves
                    </button>

                    <button
                      onClick={() => setPagina("producao")}
                      className="
                        bg-white/5
                        hover:bg-white/10

                        border
                        border-white/10

                        transition-all

                        px-6
                        py-4

                        rounded-2xl

                        font-bold
                        text-sm
                        md:text-base
                      "
                    >
                      Ver Produção
                    </button>

                  </div>

                </div>

              </section>

            </>
          )}

          {/* PÁGINAS */}
          {pagina === "aeronaves" && <Aeronaves />}
          {pagina === "funcionarios" && <Funcionarios />}
          {pagina === "producao" && <Producao />}

        </div>

      </main>

    </div>

  );
}