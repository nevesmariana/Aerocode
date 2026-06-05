import { useState, useEffect } from "react";
import { X, Pencil, Download, Save, Eye } from "lucide-react";

const statusStyle = (status) => {
    const s = status?.toLowerCase();
    if (s === "pronta" || s === "aprovado" || s === "concluída" || s === "concluida")
        return "bg-green-500/20 text-green-400 border border-green-500/30";
    if (s === "em transporte")
        return "bg-blue-500/20 text-blue-400 border border-blue-500/30";
    if (s === "em produção" || s === "em producao" || s === "em andamento" || s === "andamento")
        return "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30";
    if (s === "pendente" || s === "reprovado")
        return "bg-gray-500/20 text-gray-400 border border-gray-500/30";
    return "bg-gray-500/20 text-gray-400 border border-gray-500/30";
};

const StatusBadge = ({ status }) => (
    <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide ${statusStyle(status)}`}>
        {status}
    </span>
);

export default function ModalDetails({ aircraft, onClose }) {
    if (!aircraft) return null;

    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [listaFuncionarios, setListaFuncionarios] = useState([]);

    const [cliente, setCliente] = useState(aircraft.relatorios?.[0]?.cliente || "");
    const [dataEntrega, setDataEntrega] = useState(
        aircraft.relatorios?.[0]?.dataEntrega
            ? new Date(aircraft.relatorios[0].dataEntrega).toISOString().split('T')[0]
            : ""
    );
    const [codigo, setCodigo] = useState(aircraft.codigo || "");
    const [modelo, setModelo] = useState(aircraft.modelo || "");
    const [tipo, setTipo] = useState(aircraft.tipo || "Comercial");
    const [capacidade, setCapacidade] = useState(aircraft.capacidade || "");
    const [alcance, setAlcance] = useState(aircraft.alcance || "");

    const [pecas, setPecas] = useState(aircraft.pecas?.length ? aircraft.pecas : []);
    const [etapas, setEtapas] = useState(aircraft.etapas?.length ? aircraft.etapas : []);
    const [testes, setTestes] = useState(aircraft.testes?.length ? aircraft.testes : []);

    const handleSalvarTudo = async (e) => {
        if (e && e.preventDefault) e.preventDefault();

        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const relatorioId = aircraft.relatorios?.[0]?.id;

            const payload = {
                codigo,
                modelo,
                tipo: tipo.toUpperCase() === "MILITAR" ? "MILITAR" : "COMERCIAL",
                capacidade: Number(capacidade),
                alcance: Number(alcance),
                relatorios: relatorioId ? {
                    update: {
                        where: { id: relatorioId },
                        data: {
                            cliente,
                            dataEntrega: dataEntrega ? new Date(dataEntrega).toISOString() : null
                        }
                    }
                } : undefined,

                pecas: pecas.length ? {
                    updateMany: pecas.map(({ id, nome, origem, fornecedor, status }) => {
                        let tipoPeca = origem?.toUpperCase() === "IMPORTADA" ? "IMPORTADA" : "NACIONAL";
                        let statusPeca = status?.toUpperCase();
                        if (statusPeca === "PENDENTE" || !statusPeca) statusPeca = "EM_PRODUCAO";

                        return {
                            where: { id: Number(id) },
                            data: {
                                nome,
                                tipo: tipoPeca,
                                fornecedor,
                                status: statusPeca
                            }
                        };
                    })
                } : undefined,

                etapas: etapas.length ? {
                    updateMany: etapas.map(({ id, nome, prazo, status }) => {
                        let statusEtapa = status?.toUpperCase();
                        if (statusEtapa.includes("ANDAMENTO")) statusEtapa = "ANDAMENTO";
                        if (statusEtapa.includes("CONCLU")) statusEtapa = "CONCLUIDA";
                        if (!statusEtapa || statusEtapa === "PENDENTE") statusEtapa = "PENDENTE";

                        return {
                            where: { id: Number(id) },
                            data: {
                                nome,
                                prazo: prazo ? new Date(prazo).toISOString() : null,
                                status: statusEtapa
                            }
                        };
                    })
                } : undefined,

                testes: testes.length ? {
                    updateMany: testes.map(({ id, tipo, resultado }) => {
                        let tipoTeste = tipo?.toUpperCase();
                        if (tipoTeste.includes("ELÉTRICO") || tipoTeste.includes("ELETRICO")) tipoTeste = "ELETRICO";
                        if (tipoTeste.includes("HIDRAULICO") || tipoTeste.includes("HIDRAULICO")) tipoTeste = "HIDRAULICO";
                        if (tipoTeste.includes("AERODINAMICO") || tipoTeste.includes("AERODINAMICO")) tipoTeste = "AERODINAMICO";

                        let resultadoTeste = resultado?.toUpperCase() === "APROVADO" ? "APROVADO" : "REPROVADO";

                        return {
                            where: { id: Number(id) },
                            data: {
                                tipo: tipoTeste,
                                resultado: resultadoTeste
                            }
                        };
                        alert("Alterações salvas com sucesso!");

                        // 1. Atualiza os estados locais do modal com o que foi digitado 
                        // para a interface mudar na hora se você continuar com o modal aberto:
                        aircraft.codigo = codigo;
                        aircraft.modelo = modelo;
                        aircraft.tipo = tipo.toUpperCase();
                        aircraft.capacidade = Number(capacidade);
                        aircraft.alcance = Number(alcance);
                        if (aircraft.relatorios?.[0]) {
                            aircraft.relatorios[0].cliente = cliente;
                            aircraft.relatorios[0].dataEntrega = dataEntrega;
                        }

                        setIsEditing(false);
                        onClose();
                    })
                } : undefined
            };

            const res = await fetch(`http://localhost:3000/aeronaves/${aircraft.id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                throw new Error(errorData.message || "Erro ao atualizar os dados no servidor.");
            }

            alert("Alterações salvas com sucesso!");
            setIsEditing(false);
        } catch (error) {
            console.error(error);
            alert(`Erro ao salvar: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handlePecaChange = (index, field, value) => {
        const novas = [...pecas];
        novas[index][field] = value;
        setPecas(novas);
    };

    const handleEtapaChange = (index, field, value) => {
        const novas = [...etapas];
        novas[index][field] = value;
        setEtapas(novas);
    };

    const handleSpacerChange = (index, field, value) => {
        const novos = [...testes];
        novos[index][field] = value;
        setTestes(novos);
    };

    useEffect(() => {
        if (isEditing && listaFuncionarios.length === 0) {
            const token = localStorage.getItem("token");
            fetch("http://localhost:3000/funcionarios", {
                headers: { "Authorization": `Bearer ${token}` }
            })
                .then(res => res.json())
                .then(data => setListaFuncionarios(data))
                .catch(err => console.error("Erro ao buscar funcionários:", err));
        }
    }, [isEditing]);


    const handleDownloadTxt = () => {
        let txt = `====================================================================\n`;
        txt += `               AEROCODE - RELATÓRIO DA AERONAVE                     \n`;
        txt += `====================================================================\n\n`;
        txt += `CLIENTE: ${cliente || "Aero Linhas S.A."}\n`;
        txt += `DATA DE ENTREGA: ${dataEntrega ? new Date(dataEntrega).toLocaleDateString("pt-BR") : "N/A"}\n\n`;

        txt += `DADOS DA AERONAVE:\n`;
        txt += `- Código da Aeronave : ${codigo || aircraft.codigo}\n`;
        txt += `- Modelo da Aeronave : ${modelo}\n`;
        txt += `- Tipo de Aeronave   : ${tipo.toUpperCase()}\n`;
        txt += `- Capacidade         : ${capacidade} passageiros\n`;
        txt += `- Alcance Máximo     : ${alcance} km\n\n`;

        txt += `PEÇAS DA AERONAVE:\n`;
        txt += `--------------------------------------------------------------------\n`;
        if (pecas.length > 0) {
            pecas.forEach((p, idx) => {
                txt += `${idx + 1}. Item: ${p.nome} | Origem: ${p.origem || "Nacional"} | Fornecedor: ${p.fornecedor} | Status: ${p.status}\n`;
            });
        } else {
            txt += `Nenhuma peça registrada.\n`;
        }
        txt += `\n`;

        txt += `ETAPAS DE PRODUÇÃO:\n`;
        txt += `--------------------------------------------------------------------\n`;
        if (etapas.length > 0) {
            etapas.forEach((e, idx) => {
                const funcResp = listaFuncionarios.find(f => f.id === Number(e.funcionarioId))?.nome || "Não definido";
                const dataPrazo = e.prazo ? new Date(e.prazo).toLocaleDateString("pt-BR") : "N/A";
                txt += `${idx + 1}. Etapa: ${e.nome} | Prazo: ${dataPrazo} | Responsável: ${funcResp} | Status: ${e.status}\n`;
            });
        } else {
            txt += `Nenhuma etapa registrada.\n`;
        }
        txt += `\n`;

        txt += `TESTES TÉCNICOS:\n`;
        txt += `--------------------------------------------------------------------\n`;
        if (testes.length > 0) {
            testes.forEach((t, idx) => {
                const techResp = listaFuncionarios.find(f => f.id === Number(t.funcionarioId))?.nome || "Não definido";
                txt += `${idx + 1}. Teste: ${t.tipo} | Técnico Responsável: ${techResp} | Resultado: ${t.resultado}\n`;
            });
        } else {
            txt += `Nenhum teste registrado.\n`;
        }

        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Relatorio_${codigo || aircraft.codigo}.txt`;
        link.click();
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-[#0f1318] border border-white/10 rounded-[28px] w-full max-w-2xl max-h-[92vh] overflow-y-auto text-white" onClick={(e) => e.stopPropagation()}>

                {/* STICKY HEADER */}
                <div className="flex items-center justify-between px-7 pt-7 pb-5 sticky top-0 bg-[#0f1318] z-10 border-b border-white/5">
                    <h2 className="text-xl font-black">{isEditing ? "Editar Relatório" : "Detalhes do Relatório"}</h2>
                    <div className="flex items-center gap-2">
                        <button onClick={handleDownloadTxt} className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 transition px-3 py-2 rounded-xl text-xs font-semibold">
                            <Download size={14} /> Baixar TXT
                        </button>
                        {isEditing ? (
                            <button onClick={handleSalvarTudo} disabled={loading} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded-xl text-sm font-semibold">
                                <Save size={14} /> {loading ? "Salvando..." : "Salvar"}
                            </button>
                        ) : (
                            <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 transition px-4 py-2 rounded-xl text-sm font-semibold">
                                <Pencil size={14} /> Editar
                            </button>
                        )}
                        {isEditing && (
                            <button onClick={() => setIsEditing(false)} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 transition px-4 py-2 rounded-xl text-sm font-semibold">
                                <Eye size={14} /> Cancelar
                            </button>
                        )}
                        <button onClick={onClose} className="bg-white/5 hover:bg-white/10 transition p-2 rounded-xl"><X size={18} /></button>
                    </div>
                </div>

                <div className="px-7 py-6 flex flex-col gap-6">

                    {/* ── SEÇÃO 1: INFORMAÇÕES BÁSICAS DA AERONAVE ── */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-gray-400 block mb-1">Cliente</label>
                            {isEditing ? <input type="text" value={cliente} onChange={(e) => setCliente(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-sm outline-none" /> : <p className="font-semibold text-sm bg-white/5 p-2 rounded-xl border border-white/5">{cliente || "Aero Linhas S.A."}</p>}
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 block mb-1">Data de Entrega</label>
                            {isEditing ? <input type="date" value={dataEntrega} onChange={(e) => setDataEntrega(e.target.value)} className="w-full bg-[#11151c] border border-white/10 rounded-xl p-2.5 text-sm outline-none text-white" /> : <p className="font-semibold text-sm bg-white/5 p-2 rounded-xl border border-white/5">{dataEntrega ? new Date(dataEntrega).toLocaleDateString("pt-BR") : "dd/mm/aaaa"}</p>}
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 block mb-1">Código da Aeronave</label>
                            {isEditing ? <input type="text" value={codigo} onChange={(e) => setCodigo(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-sm outline-none" /> : <p className="font-semibold text-sm bg-white/5 p-2 rounded-xl border border-white/5">{codigo || "Ex: AN-124"}</p>}
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 block mb-1">Modelo</label>
                            {isEditing ? <input type="text" value={modelo} onChange={(e) => setModelo(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-sm outline-none" /> : <p className="font-semibold text-sm bg-white/5 p-2 rounded-xl border border-white/5">{modelo || "Ex: Antonov"}</p>}
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 block mb-1">Tipo de Aeronave</label>
                            {isEditing ? (
                                <select value={tipo} onChange={(e) => setTipo(e.target.value)} className="w-full bg-[#11151c] border border-white/10 rounded-xl p-2.5 text-sm outline-none text-white">
                                    <option value="Comercial">Comercial</option>
                                    <option value="Militar">Militar</option>
                                    <option value="Privado">Privado</option>
                                </select>
                            ) : <p className="font-semibold text-sm bg-white/5 p-2 rounded-xl border border-white/5">{tipo}</p>}
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 block mb-1">Capacidade (Passageiros)</label>
                            {isEditing ? <input type="number" value={capacidade} onChange={(e) => setCapacidade(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-sm outline-none" /> : <p className="font-semibold text-sm bg-white/5 p-2 rounded-xl border border-white/5">{capacidade || "Ex: 150"}</p>}
                        </div>
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 block mb-1">Alcance Máximo (km)</label>
                        {isEditing ? <input type="number" value={alcance} onChange={(e) => setAlcance(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-sm outline-none" /> : <p className="font-semibold text-sm bg-white/5 p-2 rounded-xl border border-white/5">{alcance || "Ex: 5400"}</p>}
                    </div>

                    {/* ── SEÇÃO 2: PEÇAS DA AERONAVE ── */}
                    <div className="bg-white/3 border border-white/5 rounded-2xl p-4">
                        <p className="text-sm font-bold text-gray-300 mb-3">Peças da Aeronave</p>
                        <div className="flex flex-col gap-3">
                            {pecas.map((p, i) => (
                                <div key={i} className="grid grid-cols-4 gap-2 bg-black/20 p-3 rounded-xl items-center border border-white/5">
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Nome da Peça</label>
                                        {isEditing ? <input type="text" value={p.nome || ""} onChange={(e) => handlePecaChange(i, "nome", e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" /> : <p className="text-sm font-semibold">{p.nome}</p>}
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Origem</label>
                                        {isEditing ? (
                                            <select value={p.origem || "Nacional"} onChange={(e) => handlePecaChange(i, "origem", e.target.value)} className="bg-[#11151c] border border-white/10 rounded-lg p-1 text-xs w-full text-white">
                                                <option value="Nacional">Nacional</option>
                                                <option value="Importada">Importada</option>
                                            </select>
                                        ) : <span className="text-xs text-gray-400 font-medium">{p.origem || "Nacional"}</span>}
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Fornecedor</label>
                                        {isEditing ? <input type="text" value={p.fornecedor || ""} onChange={(e) => handlePecaChange(i, "fornecedor", e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" /> : <p className="text-xs text-gray-300">{p.fornecedor}</p>}
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Status</label>
                                        {isEditing ? (
                                            <select value={p.status} onChange={(e) => handlePecaChange(i, "status", e.target.value)} className="bg-[#11151c] border border-white/10 rounded-lg p-1 text-xs w-full text-white">
                                                <option value="Pronta">Pronta</option>
                                                <option value="Pendente">Pendente</option>
                                            </select>
                                        ) : <StatusBadge status={p.status} />}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── SEÇÃO 3: ETAPAS DE PRODUÇÃO ── */}
                    <div className="bg-white/3 border border-white/5 rounded-2xl p-4">
                        <p className="text-sm font-bold text-gray-300 mb-3">Etapas de Produção</p>
                        <div className="flex flex-col gap-3">
                            {etapas.map((e, i) => (
                                <div key={i} className="grid grid-cols-4 gap-2 bg-black/20 p-3 rounded-xl items-center border border-white/5">
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Nome da Etapa</label>
                                        {isEditing ? <input type="text" value={e.nome || ""} onChange={(ev) => handleEtapaChange(i, "nome", ev.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" /> : <p className="text-sm font-semibold">{e.nome}</p>}
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Prazo</label>
                                        {isEditing ? <input type="date" value={e.prazo ? e.prazo.split('T')[0] : ""} onChange={(ev) => handleEtapaChange(i, "prazo", ev.target.value)} className="bg-[#11151c] text-xs border border-white/10 rounded-lg p-1 w-full text-white" /> : <span className="text-xs text-gray-400 font-medium">{e.prazo ? new Date(e.prazo).toLocaleDateString("pt-BR") : "dd/mm/aaaa"}</span>}
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Responsável</label>
                                        {isEditing ? (
                                            <select value={e.funcionarioId || ""} onChange={(ev) => handleEtapaChange(i, "funcionarioId", ev.target.value)} className="bg-[#11151c] border border-white/10 rounded-lg p-1 text-xs w-full text-blue-400 font-medium">
                                                <option value="">Responsável</option>
                                                {listaFuncionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                                            </select>
                                        ) : <span className="text-xs text-blue-400 font-bold">{listaFuncionarios.find(f => f.id === Number(e.funcionarioId))?.nome || "Sem resp."}</span>}
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Status</label>
                                        {isEditing ? (
                                            <select value={e.status} onChange={(ev) => handleEtapaChange(i, "status", ev.target.value)} className="bg-[#11151c] border border-white/10 rounded-lg p-1 text-xs w-full text-white">
                                                <option value="Pendente">Pendente</option>
                                                <option value="Em andamento">Em andamento</option>
                                                <option value="Concluída">Concluída</option>
                                            </select>
                                        ) : <StatusBadge status={e.status} />}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── SEÇÃO 4: TESTES TÉCNICOS ── */}
                    <div className="bg-white/3 border border-white/5 rounded-2xl p-4">
                        <p className="text-sm font-bold text-gray-300 mb-3">Testes Técnicos</p>
                        <div className="flex flex-col gap-3">
                            {testes.map((t, i) => (
                                <div key={i} className="grid grid-cols-3 gap-2 bg-black/20 p-3 rounded-xl items-center border border-white/5">
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Tipo do Teste</label>
                                        {isEditing ? (
                                            <select value={t.tipo} onChange={(ev) => handleSpacerChange(i, "tipo", ev.target.value)} className="bg-[#11151c] border border-white/10 rounded-lg p-1 text-xs w-full text-white">
                                                <option value="Teste Elétrico">Teste Elétrico</option>
                                                <option value="Teste de Pressurização">Teste de Pressurização</option>
                                                <option value="Teste de Motor">Teste de Motor</option>
                                            </select>
                                        ) : <p className="text-sm font-semibold">{t.tipo}</p>}
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Técnico Responsável</label>
                                        {isEditing ? (
                                            <select value={t.funcionarioId || ""} onChange={(ev) => handleSpacerChange(i, "funcionarioId", ev.target.value)} className="bg-[#11151c] border border-white/10 rounded-lg p-1 text-xs w-full text-blue-400 font-medium">
                                                <option value="">Técnico</option>
                                                {listaFuncionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                                            </select>
                                        ) : <span className="text-xs text-blue-400 font-bold">{listaFuncionarios.find(f => f.id === Number(t.funcionarioId))?.nome || "Sem téc."}</span>}
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mb-0.5">Resultado</label>
                                        {isEditing ? (
                                            <select value={t.resultado} onChange={(ev) => handleSpacerChange(i, "resultado", ev.target.value)} className="bg-[#11151c] border border-white/10 rounded-lg p-1 text-xs w-full text-white">
                                                <option value="Aprovado">Aprovado</option>
                                                <option value="Pendente">Pendente</option>
                                                <option value="Reprovado">Reprovado</option>
                                            </select>
                                        ) : <StatusBadge status={t.resultado} />}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}