// Recebendo dados
import { useState, useEffect } from "react";
import {
    Plane,
    Lock,
    CheckCircle2,
    Clock3,
    ArrowRight,
    Cpu,
    ShieldCheck
} from "lucide-react";

export default function Producao() {
    const [aeronaves, setAeronaves] = useState([]);
    const [selected, setSelected] = useState(0);
    const [loading, setLoading] = useState(true);

    const carregarDadosProducao = async () => {
        try {
            setLoading(true);
            const res = await fetch("http://localhost:3000/aeronaves");
            if (!res.ok) throw new Error("Erro ao buscar dados do servidor");
            const dados = await res.json();
            setAeronaves(dados);
        } catch (error) {
            console.error("Erro ao carregar produção:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        carregarDadosProducao();
    }, []);

    const mapearStatusEtapa = (statusBanco) => {
        if (statusBanco === "CONCLUIDA") return "done";
        if (statusBanco === "ANDAMENTO") return "current";
        return "locked"; // PENDENTE
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64 text-gray-400 font-semibold animate-pulse">
                Carregando fluxo operacional em tempo real...
            </div>
        );
    }

    if (aeronaves.length === 0) {
        return (
            <div className="text-center p-12 bg-white/5 border border-white/10 rounded-[40px] mt-8 text-gray-400">
                Nenhuma aeronave em produção no momento.
            </div>
        );
    }

    const aeroIndex = selected < aeronaves.length ? selected : 0;
    const aero = aeronaves[aeroIndex];

    const etapasTratadas = (aero.etapas || []).map((etapa, index) => {
        const statusVisual = mapearStatusEtapa(etapa.status);
        let progresso = 0;
        if (statusVisual === "done") progresso = 100;
        if (statusVisual === "current") progresso = 45;

        return {
            nome: etapa.nome,
            status: statusVisual,
            progresso: progresso,
            icon: <span className="text-sm font-bold">{index + 1}</span>
        };
    });

    const progressoGeral = etapasTratadas.length > 0
        ? Math.round(etapasTratadas.reduce((acc, e) => acc + e.progresso, 0) / etapasTratadas.length)
        : 0;

    const prioridadeAero = aeroIndex === 0 ? "Alta" : "Média";

    return (
        <div className="mt-8">
            {/* TOPO */}
            <section className="bg-gradient-to-br from-[#111827] via-[#0f172a] to-[#020617] border border-white/10 rounded-[40px] p-8 md:p-10 relative overflow-hidden">
                {/* EFEITO */}
                <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 blur-[120px]"></div>

                <div className="relative z-10">
                    <p className="uppercase tracking-[0.3em] text-blue-400 text-xs font-bold">
                        Centro Operacional
                    </p>
                    <h1 className="text-4xl md:text-6xl font-black mt-4">
                        Controle de Produção
                    </h1>
                    <p className="text-gray-400 mt-5 max-w-3xl leading-relaxed">
                        Todas as etapas da aeronave são monitoradas em tempo real. A próxima fase só pode iniciar após a conclusão total da etapa anterior.
                    </p>
                </div>
            </section>

            {/* LISTA DE AERONAVES (ESQUERDA) */}
            <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
                {aeronaves.map((item, index) => {
                    const totalEtapas = item.etapas?.length || 0;
                    const concluidas = item.etapas?.filter(e => e.status === "CONCLUIDA").length || 0;
                    const porcCard = totalEtapas > 0 ? Math.round((concluidas / totalEtapas) * 100) : 0;

                    return (
                        <button
                            key={item.id || index}
                            onClick={() => setSelected(index)}
                            className={`text-left border rounded-3xl p-6 transition-all ${selected === index
                                ? "border-blue-500 bg-blue-500/10"
                                : "border-white/10 bg-white/5 hover:border-white/20"
                                }`}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                                        <Plane className="text-blue-400" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black">{item.codigo}</h2>
                                        <p className="text-gray-400">
                                            Cliente: {item.relatorios?.[0]?.cliente || "Não informado"}
                                        </p>
                                    </div>
                                </div>
                                <div className="bg-white/5 px-4 py-2 rounded-xl text-sm font-bold">
                                    {porcCard}%
                                </div>
                            </div>
                        </button>
                    );
                })}
            </section>

            {/* DETALHES DA AERONAVE SELECIONADA */}
            <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
                {/* FLUXO OPERACIONAL */}
                <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-[40px] p-8">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <p className="uppercase tracking-[0.3em] text-blue-400 text-xs font-bold">
                                Fluxo Operacional
                            </p>
                            <h2 className="text-3xl font-black mt-2">{aero.codigo}</h2>
                        </div>
                        <div className="flex items-center gap-2 bg-orange-500/10 text-orange-400 px-4 py-2 rounded-xl text-sm font-bold">
                            <Clock3 size={16} />
                            {prioridadeAero}
                        </div>
                    </div>

                    {/* COMPONENTE VISUAL DAS ETAPAS */}
                    <div className="flex flex-col lg:flex-row gap-6">
                        {etapasTratadas.map((etapa, index) => (
                            <div key={index} className="flex-1 relative">
                                <div className={`rounded-3xl p-6 border ${etapa.status === "done"
                                    ? "bg-emerald-500/10 border-emerald-500/30"
                                    : etapa.status === "current"
                                        ? "bg-blue-500/10 border-blue-500/30"
                                        : "bg-white/[0.03] border-white/10"
                                    }`}>
                                    <div className="flex items-center justify-between">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${etapa.status === "done"
                                            ? "bg-emerald-500 text-white"
                                            : etapa.status === "current"
                                                ? "bg-blue-600 text-white"
                                                : "bg-black/20 text-gray-500"
                                            }`}>
                                            {etapa.status === "locked" ? <Lock size={20} /> : etapa.icon}
                                        </div>
                                        {etapa.status === "done" && (
                                            <CheckCircle2 className="text-emerald-400" />
                                        )}
                                    </div>

                                    <h3 className="text-xl font-black mt-6">{etapa.nome}</h3>
                                    <p className="text-gray-400 text-sm mt-2">
                                        {etapa.status === "locked"
                                            ? "Aguardando etapa anterior"
                                            : `${etapa.progresso}% concluído`}
                                    </p>

                                    {etapa.status !== "locked" && (
                                        <div className="w-full h-2 bg-black/30 rounded-full overflow-hidden mt-6">
                                            <div
                                                className={`h-full rounded-full ${etapa.status === "done" ? "bg-emerald-500" : "bg-blue-500"
                                                    }`}
                                                style={{ width: `${etapa.progresso}%` }}
                                            />
                                        </div>
                                    )}
                                </div>

                                {index !== etapasTratadas.length - 1 && (
                                    <div className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20">
                                        <ArrowRight className="text-gray-600" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* PAINEL LATERAL (PEÇAS E TESTES) */}
                <div className="space-y-6">
                    {/* PEÇAS */}
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-blue-500/10 p-3 rounded-2xl">
                                <Cpu className="text-blue-400" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black">Peças</h3>
                                <p className="text-gray-400 text-sm">Componentes necessários</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {(aero.pecas || []).map((peca, index) => (
                                <div key={peca.id || index} className="bg-black/20 border border-white/5 rounded-2xl p-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-bold">{peca.nome}</h4>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {peca.fornecedor || "Nacional/Importada"}
                                            </p>
                                        </div>
                                        <div className={`text-xs font-bold ${peca.status === "PRONTA" ? "text-emerald-400" : "text-orange-400"
                                            }`}>
                                            {peca.status === "PRONTA" ? "OK" : peca.status.replace("_", " ")}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* TESTES */}
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-emerald-500/10 p-3 rounded-2xl">
                                <ShieldCheck className="text-emerald-400" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black">Testes</h3>
                                <p className="text-gray-400 text-sm">Operações técnicas</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {(aero.testes || []).map((teste, index) => (
                                <div key={teste.id || index} className="flex-1 flex items-center justify-between bg-black/20 border border-white/5 rounded-2xl p-4">
                                    <div className="flex items-center gap-3">
                                        {teste.resultado === "APROVADO" ? (
                                            <CheckCircle2 className="text-emerald-400" size={18} />
                                        ) : (
                                            <Clock3 className="text-orange-400" size={18} />
                                        )}
                                        <span className="font-semibold">
                                            {teste.tipo.charAt(0) + teste.tipo.slice(1).toLowerCase()}
                                        </span>
                                    </div>
                                    <span className={`text-xs font-bold ${teste.resultado === "APROVADO" ? "text-emerald-400" : "text-orange-400"
                                        }`}>
                                        {teste.resultado}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}