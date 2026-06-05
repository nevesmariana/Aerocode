// Engenharia validada
import { useState, useEffect } from "react";
import { Lock, Phone, MapPin, User } from "lucide-react";

export default function Funcionarios() {
    const [equipe, setEquipe] = useState([]);
    const [loading, setLoading] = useState(true);
    const [usuarioLogado, setUsuarioLogado] = useState(null);

    useEffect(() => {
        const dadosUser = localStorage.getItem("usuarioLogado");
        if (dadosUser) {
            setUsuarioLogado(JSON.parse(dadosUser));
        }

        async function carregarFuncionarios() {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");

                const res = await fetch("http://localhost:3000/funcionarios", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                });

                if (!res.ok) throw new Error();
                const dados = await res.json();
                setEquipe(dados);
            } catch (error) {
                console.error("Erro ao buscar funcionários:", error);
            } finally {
                setLoading(false);
            }
        }

        carregarFuncionarios();
    }, []);

    if (usuarioLogado && usuarioLogado.nivelPermissao !== "ADMINISTRADOR") {
        return (
            <div className="mt-8 flex flex-col items-center justify-center text-center p-16 bg-red-500/5 border border-red-500/10 rounded-[32px] min-h-[400px]">
                <div className="bg-red-500/10 p-6 rounded-3xl text-red-400 mb-6 shadow-lg shadow-red-500/5">
                    <Lock size={48} />
                </div>
                <h2 className="text-3xl font-black text-white">Acesso Restrito</h2>
                <p className="text-gray-400 mt-3 max-w-md leading-relaxed">
                    Seu cargo atual (<span className="text-red-400 font-semibold">{usuarioLogado.nivelPermissao || "NÃO IDENTIFICADO"}</span>) não tem permissão para visualizar o módulo de Gerenciamento de Equipe.
                </p>
                <p className="text-gray-500 text-sm mt-2">
                    Apenas Administradores têm permissão para acessar esta tela.
                </p>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64 text-gray-400 font-semibold animate-pulse">
                Carregando registros da equipe...
            </div>
        );
    }

    return (
        <div className="mt-8 bg-[#11151c] border border-white/10 rounded-[32px] p-6 lg:p-8">
            {/* TOPO */}
            <div className="mb-10">
                <p className="uppercase tracking-[0.3em] text-purple-400 text-xs font-bold">
                    Equipe Aerocode
                </p>
                <h1 className="text-3xl lg:text-4xl font-black mt-3 text-white">
                    Funcionários
                </h1>
            </div>

            {equipe.length === 0 ? (
                <div className="text-center p-12 text-gray-500 bg-white/5 rounded-2xl border border-white/5">
                    Nenhum funcionário cadastrado no sistema.
                </div>
            ) : (
                /* GRID DINÂMICO */
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    {equipe.map((item, index) => (
                        <div
                            key={item.id || index}
                            className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-500/30 transition-all"
                        >
                            {/* TOPO CARD */}
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex gap-4">
                                    {/* AVATAR COM A INICIAL DO NOME */}
                                    <div className="min-w-[64px] h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center text-2xl font-black text-purple-400">
                                        {item.nome ? item.nome.charAt(0).toUpperCase() : "U"}
                                    </div>

                                    {/* INFO */}
                                    <div>
                                        <h2 className="text-2xl font-black text-white">
                                            {item.nome}
                                        </h2>

                                        <p className="text-purple-400 font-semibold mt-1">
                                            {item.nivelPermissao}
                                        </p>
                                    </div>
                                </div>

                                <span className="px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap bg-green-500/10 text-green-400">
                                    Ativo
                                </span>
                            </div>

                            {/* DADOS LOGÍSTICOS */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                {/* TELEFONE */}
                                <div className="bg-black/20 border border-white/5 rounded-2xl p-4">
                                    <p className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-2">
                                        <Phone size={12} /> Telefone
                                    </p>
                                    <p className="mt-2 text-white font-medium">
                                        {item.telefone || "Não informado"}
                                    </p>
                                </div>

                                {/* ENDEREÇO */}
                                <div className="bg-black/20 border border-white/5 rounded-2xl p-4">
                                    <p className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-2">
                                        <MapPin size={12} /> Endereço
                                    </p>
                                    <p className="mt-2 text-white font-medium truncate">
                                        {item.endereco || "Não informado"}
                                    </p>
                                </div>

                                {/* USUÁRIO / LOGIN */}
                                <div className="bg-black/20 border border-white/5 rounded-2xl p-4 md:col-span-2">
                                    <p className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-2">
                                        <User size={12} /> Usuário de Sistema
                                    </p>
                                    <p className="mt-2 text-purple-300 font-mono">
                                        @{item.usuario || "sem-usuario"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}