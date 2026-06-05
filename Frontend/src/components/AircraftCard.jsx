import React from "react";

const typeColors = {
    COMERCIAL: { bg: "#1a3a5c", text: "#4da6ff", label: "Comercial" },
    MILITAR: { bg: "#3a1a1a", text: "#ff6b6b", label: "Militar" },
    PRIVADO: { bg: "#1a3a2a", text: "#4dffaa", label: "Privado" },
};

const planeImages = [
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80",
    "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=400&q=80",
    "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=400&q=80",
    "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=400&q=80",
    "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=400&q=80",
    "https://images.unsplash.com/photo-1542296332-2e4473faf563?w=400&q=80",
];

export default function AircraftCard({ aircraft, onViewDetails, index = 0 }) {
    const type = typeColors[aircraft.tipo?.toUpperCase()] || typeColors.COMERCIAL;
    const image = planeImages[index % planeImages.length];

    return (
        <div className="aircraft-card" onClick={() => onViewDetails(aircraft)}>
            <div className="card-image-wrapper">
                <img src={image} alt={aircraft.modelo} className="card-image" />
                <div className="card-overlay" />
                <span className="card-badge" style={{ background: type.bg, color: type.text }}>
                    {type.label}
                </span>
            </div>
            <div className="card-body">
                <div className="card-code">{aircraft.codigo}</div>
                <div className="card-model">{aircraft.modelo}</div>
                <div className="card-stats">
                    <div className="stat">
                        <span className="stat-icon">👤</span>
                        <div>
                            <div className="stat-label">Capacidade</div>
                            <div className="stat-value">{aircraft.capacidade}</div>
                        </div>
                    </div>
                    <div className="stat">
                        <span className="stat-icon">🎯</span>
                        <div>
                            <div className="stat-label">Alcance</div>
                            <div className="stat-value">{aircraft.alcance}</div>
                        </div>
                    </div>
                </div>
                <button className="card-btn" onClick={(e) => { e.stopPropagation(); onViewDetails(aircraft); }}>
                    Ver detalhes <span>→</span>
                </button>
            </div>
        </div>
    );
}
