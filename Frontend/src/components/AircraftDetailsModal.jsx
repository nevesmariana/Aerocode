import React from "react";

const statusColors = {
    PRONTA: { bg: "#0d3321", text: "#22c55e", label: "PRONTA" },
    "EM TRANSPORTE": { bg: "#1a2e4a", text: "#60a5fa", label: "EM TRANSPORTE" },
    "EM PRODUÇÃO": { bg: "#2d1a4a", text: "#a78bfa", label: "EM PRODUÇÃO" },
    PENDENTE: { bg: "#2d2010", text: "#f59e0b", label: "PENDENTE" },
    CONCLUÍDA: { bg: "#0d3321", text: "#22c55e", label: "CONCLUÍDA" },
    "EM ANDAMENTO": { bg: "#1a2e4a", text: "#60a5fa", label: "EM ANDAMENTO" },
    APROVADO: { bg: "#0d3321", text: "#22c55e", label: "APROVADO" },
};

function StatusBadge({ status }) {
    const s = statusColors[status?.toUpperCase()] || { bg: "#1a1a1a", text: "#aaa", label: status };
    return (
        <span style={{ background: s.bg, color: s.text, padding: "2px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>
            {s.label}
        </span>
    );
}

export default function AircraftDetailsModal({ aircraft, onClose }) {
    if (!aircraft) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="details-modal" onClick={(e) => e.stopPropagation()}>
                <div className="details-header">
                    <div>
                        <div className="details-client-row">
                            <div><span className="details-meta-label">Cliente</span><div className="details-meta-value">{aircraft.cliente || "Aero Linhas S.A."}</div></div>
                            <div><span className="details-meta-label">Data de entrega</span><div className="details-meta-value">{aircraft.dataEntrega || "30/06/2026"}</div></div>
                        </div>
                    </div>
                    <button className="modal-close" onClick={onClose}>✕</button>
                </div>

                {/* Aeronave Info */}
                <section className="details-section">
                    <h3 className="section-title">Aeronave</h3>
                    <div className="details-grid-2">
                        <div><span className="details-meta-label">Código da aeronave</span><div className="details-meta-value">{aircraft.codigo}</div></div>
                        <div><span className="details-meta-label">Modelo</span><div className="details-meta-value">{aircraft.modelo}</div></div>
                    </div>
                    <div className="details-grid-2" style={{ marginTop: 12 }}>
                        <div>
                            <span className="details-meta-label">Tipo de aeronave</span>
                            <div style={{ marginTop: 4 }}>
                                <span className="type-badge">{aircraft.tipo || "COMERCIAL"}</span>
                            </div>
                        </div>
                        <div><span className="details-meta-label">Capacidade</span><div className="details-meta-value">{aircraft.capacidade}</div></div>
                    </div>
                    <div style={{ marginTop: 12 }}>
                        <span className="details-meta-label">Alcance</span>
                        <div className="details-meta-value">{aircraft.alcance}</div>
                    </div>
                </section>

                {/* Peças */}
                <section className="details-section">
                    <h3 className="section-title">Peças</h3>
                    <table className="details-table">
                        <thead>
                            <tr>
                                <th>Nome da peça</th><th>Tipo de peça</th><th>Fornecedor</th><th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(aircraft.pecas || [
                                { nome: "Motor CFM LEAP-1B", tipo: "Motor", fornecedor: "CFM International", status: "PRONTA" },
                                { nome: "Trem de Pouso", tipo: "Estrutural", fornecedor: "Messier-Bugatti", status: "EM TRANSPORTE" },
                                { nome: "Asa Direita", tipo: "Estrutural", fornecedor: "Embraer", status: "EM PRODUÇÃO" },
                            ]).map((p, i) => (
                                <tr key={i}>
                                    <td>{p.nome}</td><td>{p.tipo}</td><td>{p.fornecedor}</td>
                                    <td><StatusBadge status={p.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                {/* Etapas */}
                <section className="details-section">
                    <h3 className="section-title">Etapas</h3>
                    <table className="details-table">
                        <thead>
                            <tr>
                                <th>Nome da etapa</th><th>Prazo</th><th>Responsável</th><th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(aircraft.etapas || [
                                { nome: "Projeto Estrutural", prazo: "10/05/2026", responsavel: "Carlos Mendes", status: "CONCLUÍDA" },
                                { nome: "Fabricação das Peças", prazo: "20/05/2026", responsavel: "Juliana Costa", status: "EM ANDAMENTO" },
                                { nome: "Montagem da Fuselagem", prazo: "05/06/2026", responsavel: "Pedro Almeida", status: "PENDENTE" },
                                { nome: "Instalação de Sistemas", prazo: "15/06/2026", responsavel: "Carlos Mendes", status: "PENDENTE" },
                            ]).map((e, i) => (
                                <tr key={i}>
                                    <td>{e.nome}</td><td>{e.prazo}</td><td>{e.responsavel}</td>
                                    <td><StatusBadge status={e.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                {/* Testes */}
                <section className="details-section">
                    <h3 className="section-title">Testes</h3>
                    <table className="details-table">
                        <thead>
                            <tr><th>Tipo do teste</th><th>Resultado</th></tr>
                        </thead>
                        <tbody>
                            {(aircraft.testes || [
                                { tipo: "Teste Elétrico", resultado: "APROVADO" },
                                { tipo: "Teste Hidráulico", resultado: "APROVADO" },
                                { tipo: "Teste Aerodinâmico", resultado: "PENDENTE" },
                            ]).map((t, i) => (
                                <tr key={i}>
                                    <td>{t.tipo}</td>
                                    <td><StatusBadge status={t.resultado} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </div>
        </div>
    );
}
