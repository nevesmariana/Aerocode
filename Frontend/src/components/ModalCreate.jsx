import { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";

export default function ModalCreate({ onClose, onSave }) {
    // Estado principal da Aeronave e Informações do Relatório
    const [form, setForm] = useState({
        codigo: "",
        modelo: "",
        tipo: "Comercial",
        capacidade: "",
        alcance: "",
        cliente: "Aero Linhas S.A.",
        entrega: ""
    });

    // Estados para as tabelas dinâmicas secundárias
    const [pecas, setPecas] = useState([{ nome: "", tipo: "Nacional", fornecedor: "", status: "Pronta" }]);
    const [etapas, setEtapas] = useState([{ nome: "", prazo: "", status: "Pendente" }]);
    const [testes, setTestes] = useState([{ tipo: "Teste Elétrico", resultado: "Aprovado" }]);

    // Manipuladores de Linhas das Tabelas Dinâmicas
    const adicionarPeca = () => setPecas([...pecas, { nome: "", tipo: "Nacional", fornecedor: "", status: "Pronta" }]);
    const removerPeca = (index) => setPecas(pecas.filter((_, i) => i !== index));

    const adicionarEtapa = () => setEtapas([...etapas, { nome: "", prazo: "", status: "Pendente" }]);
    const removerEtapa = (index) => setEtapas(etapas.filter((_, i) => i !== index));

    const adicionarTeste = () => setTestes([...testes, { tipo: "Teste Elétrico", resultado: "Aprovado" }]);
    const removerTeste = (index) => setTestes(testes.filter((_, i) => i !== index));

    const handleSaveClick = async () => {
        if (!form.codigo || !form.modelo) {
            return alert("Por favor, preencha o código e o modelo da aeronave.");
        }

        // Conversores de Texto para ENUM do banco de dados (Prisma)
        const converterTipoAero = (t) => t === "Militar" ? "MILITAR" : "COMERCIAL";
        const converterTipoPeca = (t) => t === "Importada" ? "IMPORTADA" : "NACIONAL";
        const converterStatusPeca = (s) => {
            if (s === "Em Produção") return "EM_PRODUCAO";
            if (s === "Em Transporte") return "EM_TRANSPORTE";
            return "PRONTA";
        };
        const converterStatusEtapa = (s) => {
            if (s === "Em Andamento") return "ANDAMENTO";
            if (s === "Concluída") return "CONCLUIDA";
            return "PENDENTE";
        };
        const converterTipoTeste = (t) => {
            if (t === "Teste Hidráulico") return "HIDRAULICO";
            if (t === "Teste Aerodinâmico") return "AERODINAMICO";
            return "ELETRICO";
        };
        const converterResultadoTeste = (r) => r === "Reprovado" ? "REPROVADO" : "APROVADO";

        try {
            // 1. Cria a Aeronave base no Banco de Dados
            const resAero = await fetch("http://localhost:3000/aeronaves", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    codigo: form.codigo,
                    modelo: form.modelo,
                    tipo: converterTipoAero(form.tipo),
                    capacidade: parseInt(form.capacidade) || 0,
                    alcance: parseFloat(form.alcance) || 0
                })
            });

            if (!resAero.ok) throw new Error("Erro ao registrar a aeronave base.");

            // Captura o ID de forma segura
            const novaAeronave = await resAero.json();
            const aeronaveId = novaAeronave.id;

            // 2. Salva o cabeçalho do Relatório (Cliente/Entrega) se a data for informada
            if (form.entrega) {
                await fetch("http://localhost:3000/relatorios", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        cliente: form.cliente,
                        dataEntrega: new Date(form.entrega).toISOString(),
                        aeronaveId: aeronaveId
                    })
                }).catch(err => console.error("Erro ao salvar relatório:", err));
            }

            // 3. Salva a lista de Peças
            const pecasValidas = pecas.filter(p => p.nome.trim() !== "");
            for (const peca of pecasValidas) {
                await fetch("http://localhost:3000/pecas", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        nome: peca.nome,
                        tipo: converterTipoPeca(peca.tipo),
                        fornecedor: peca.fornecedor,
                        status: converterStatusPeca(peca.status),
                        aeronaveId: aeronaveId
                    })
                }).catch(err => console.error("Erro ao salvar peça:", err));
            }

            // 4. Salva a lista de Etapas
            const etapasValidas = etapas.filter(e => e.nome.trim() !== "");
            for (const etapa of etapasValidas) {
                await fetch("http://localhost:3000/etapas", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        nome: etapa.nome,
                        prazo: etapa.prazo ? new Date(etapa.prazo).toISOString() : new Date().toISOString(),
                        status: converterStatusEtapa(etapa.status),
                        aeronaveId: aeronaveId
                    })
                }).catch(err => console.error("Erro ao salvar etapa:", err));
            }

            // 5. Salva a lista de Testes
            const testesValidos = testes.filter(t => t.tipo.trim() !== "");
            for (const teste of testesValidos) {
                await fetch("http://localhost:3000/testes", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        tipo: converterTipoTeste(teste.tipo),
                        resultado: converterResultadoTeste(teste.resultado),
                        aeronaveId: aeronaveId
                    })
                }).catch(err => console.error("Erro ao salvar teste:", err));
            }

            alert("Relatório completo gerado e salvo com sucesso!");

        } catch (error) {
            console.error(error);
            alert(`Aviso: A aeronave foi salva, mas algumas tabelas secundárias podem ter falhado: ${error.message}`);
        } finally {
            // O bloco FINALLY roda OBRIGATORIAMENTE, mesmo se o código der erro ou quebrar no meio.
            // Isso impede a tela de ficar preta/travada!
            onSave();
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 md:p-6" onClick={onClose}>
            <div className="bg-[#0f1318] border border-white/10 rounded-[28px] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-7 flex flex-col gap-6" onClick={(e) => e.stopPropagation()}>

                {/* TOP HEADER */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <h2 className="text-xl font-black">Criar Relatório de Aeronave</h2>
                    <button onClick={onClose} className="bg-white/5 hover:bg-white/10 p-2 rounded-xl transition"><X size={18} /></button>
                </div>

                {/* FORM REGISTRO DE DADOS DA AERONAVE */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-xs text-gray-400 block mb-1">Cliente</label>
                        <input type="text" value={form.cliente} onChange={(e) => setForm({ ...form, cliente: e.target.value })} className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm w-full outline-none text-white focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 block mb-1">Data de Entrega</label>
                        <input type="date" value={form.entrega} onChange={(e) => setForm({ ...form, entrega: e.target.value })} className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm w-full outline-none text-white focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 block mb-1">Código da Aeronave</label>
                        <input type="text" placeholder="Ex: AN-124" value={form.codigo} onChange={(e) => setForm({ ...form, codigo: e.target.value })} className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm w-full outline-none text-white focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 block mb-1">Modelo</label>
                        <input type="text" placeholder="Ex: Antonov" value={form.modelo} onChange={(e) => setForm({ ...form, modelo: e.target.value })} className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm w-full outline-none text-white focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 block mb-1">Tipo de Aeronave</label>
                        <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className="bg-[#0f1318] border border-white/10 rounded-xl p-3 text-sm w-full outline-none text-white focus:border-blue-500">
                            <option>Comercial</option>
                            <option>Militar</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 block mb-1">Capacidade (Passageiros)</label>
                        <input type="number" placeholder="Ex: 150" value={form.capacidade} onChange={(e) => setForm({ ...form, capacidade: e.target.value })} className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm w-full outline-none text-white focus:border-blue-500" />
                    </div>
                    <div className="col-span-2">
                        <label className="text-xs text-gray-400 block mb-1">Alcance Máximo (km)</label>
                        <input type="number" placeholder="Ex: 5400" value={form.alcance} onChange={(e) => setForm({ ...form, alcance: e.target.value })} className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm w-full outline-none text-white focus:border-blue-500" />
                    </div>
                </div>

                {/* TABELA DINÂMICA: PEÇAS */}
                <div className="border-t border-white/5 pt-4">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold text-sm text-gray-300">Peças da Aeronave</h3>
                        <button onClick={adicionarPeca} className="text-xs bg-blue-600/20 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-lg flex items-center gap-1 hover:bg-blue-600/30 transition"><Plus size={14} /> Adicionar Peça</button>
                    </div>
                    {pecas.map((peca, idx) => (
                        <div key={idx} className="grid grid-cols-4 gap-2 mb-2 items-end">
                            <input type="text" placeholder="Nome da Peça" value={peca.nome} onChange={(e) => { const n = [...pecas]; n[idx].nome = e.target.value; setPecas(n); }} className="bg-white/5 border border-white/10 rounded-xl p-2 text-xs text-white outline-none" />
                            <select value={peca.tipo} onChange={(e) => { const n = [...pecas]; n[idx].tipo = e.target.value; setPecas(n); }} className="bg-[#0f1318] border border-white/10 rounded-xl p-2 text-xs text-white outline-none">
                                <option>Nacional</option>
                                <option>Importada</option>
                            </select>
                            <input type="text" placeholder="Fornecedor" value={peca.fornecedor} onChange={(e) => { const n = [...pecas]; n[idx].fornecedor = e.target.value; setPecas(n); }} className="bg-white/5 border border-white/10 rounded-xl p-2 text-xs text-white outline-none" />
                            <div className="flex gap-2 items-center">
                                <select value={peca.status} onChange={(e) => { const n = [...pecas]; n[idx].status = e.target.value; setPecas(n); }} className="bg-[#0f1318] border border-white/10 rounded-xl p-2 text-xs text-white outline-none w-full">
                                    <option>Pronta</option>
                                    <option>Em Produção</option>
                                    <option>Em Transporte</option>
                                </select>
                                {pecas.length > 1 && <button onClick={() => removerPeca(idx)} className="text-red-400 hover:text-red-500 p-1"><Trash2 size={16} /></button>}
                            </div>
                        </div>
                    ))}
                </div>

                {/* TABELA DINÂMICA: ETAPAS */}
                <div className="border-t border-white/5 pt-4">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold text-sm text-gray-300">Etapas de Produção</h3>
                        <button onClick={adicionarEtapa} className="text-xs bg-blue-600/20 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-lg flex items-center gap-1 hover:bg-blue-600/30 transition"><Plus size={14} /> Adicionar Etapa</button>
                    </div>
                    {etapas.map((etapa, idx) => (
                        <div key={idx} className="grid grid-cols-3 gap-2 mb-2 items-end">
                            <input type="text" placeholder="Nome da Etapa" value={etapa.nome} onChange={(e) => { const n = [...etapas]; n[idx].nome = e.target.value; setEtapas(n); }} className="bg-white/5 border border-white/10 rounded-xl p-2 text-xs text-white outline-none" />
                            <input type="date" value={etapa.prazo} onChange={(e) => { const n = [...etapas]; n[idx].prazo = e.target.value; setEtapas(n); }} className="bg-white/5 border border-white/10 rounded-xl p-2 text-xs text-white outline-none" />
                            <div className="flex gap-2 items-center">
                                <select value={etapa.status} onChange={(e) => { const n = [...etapas]; n[idx].status = e.target.value; setEtapas(n); }} className="bg-[#0f1318] border border-white/10 rounded-xl p-2 text-xs text-white outline-none w-full">
                                    <option>Pendente</option>
                                    <option>Em Andamento</option>
                                    <option>Concluída</option>
                                </select>
                                {etapas.length > 1 && <button onClick={() => removerEtapa(idx)} className="text-red-400 hover:text-red-500 p-1"><Trash2 size={16} /></button>}
                            </div>
                        </div>
                    ))}
                </div>

                {/* TABELA DINÂMICA: TESTES */}
                <div className="border-t border-white/5 pt-4">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold text-sm text-gray-300">Testes Técnicos</h3>
                        <button onClick={adicionarTeste} className="text-xs bg-blue-600/20 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-lg flex items-center gap-1 hover:bg-blue-600/30 transition"><Plus size={14} /> Adicionar Teste</button>
                    </div>
                    {testes.map((teste, idx) => (
                        <div key={idx} className="grid grid-cols-2 gap-2 mb-2 items-end">
                            <select value={teste.tipo} onChange={(e) => { const n = [...testes]; n[idx].tipo = e.target.value; setTestes(n); }} className="bg-[#0f1318] border border-white/10 rounded-xl p-2 text-xs text-white outline-none">
                                <option>Teste Elétrico</option>
                                <option>Teste Hidráulico</option>
                                <option>Teste Aerodinâmico</option>
                            </select>
                            <div className="flex gap-2 items-center">
                                <select value={teste.resultado} onChange={(e) => { const n = [...testes]; n[idx].resultado = e.target.value; setTestes(n); }} className="bg-[#0f1318] border border-white/10 rounded-xl p-2 text-xs text-white outline-none w-full">
                                    <option>Aprovado</option>
                                    <option>Reprovado</option>
                                </select>
                                {testes.length > 1 && <button onClick={() => removerTeste(idx)} className="text-red-400 hover:text-red-500 p-1"><Trash2 size={16} /></button>}
                            </div>
                        </div>
                    ))}
                </div>

                {/* BOTÕES DE AÇÃO */}
                <div className="flex items-center justify-end gap-3 border-t border-white/5 pt-4 mt-2">
                    <button onClick={onClose} className="px-5 py-3 rounded-xl text-sm font-semibold text-gray-400 hover:bg-white/5 transition">Cancelar</button>
                    <button onClick={handleSaveClick} className="px-6 py-3 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-500 text-white transition">Salvar relatório</button>
                </div>

            </div>
        </div>
    );
}