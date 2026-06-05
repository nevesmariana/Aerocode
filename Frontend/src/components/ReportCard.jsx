//import React from "react";
import { FileText } from "lucide-react";

export default function ReportCard() {
    return (
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:scale-[1.02] transition-all duration-300 group">

            {/* Ícone */}
            <div className="bg-blue-600/20 w-fit p-4 rounded-2xl">
                <FileText className="text-blue-400" size={28} />
            </div>

            {/* Conteúdo */}
            <div className="mt-6">
                <p className="uppercase tracking-[0.3em] text-blue-400 text-xs font-bold">
                    Relatórios
                </p>

                <h2 className="text-3xl font-black mt-3 leading-tight">
                    Gestão de Produção
                </h2>

                <p className="text-gray-400 mt-4 leading-relaxed">
                    Gere relatórios completos sobre aeronaves, peças,
                    manutenção, testes e desempenho da produção.
                </p>
            </div>
        </div>
    );
}