// Registro confirmado
import { useEffect, useState } from "react";
import ModalCreate from "../components/ModalCreate";
import ModalDetails from "../components/ModalDetails";
import { Plus, Search, ArrowRight } from "lucide-react";

const tipoBadge = (tipo) => {
    const map = {
        COMERCIAL: "bg-blue-600/20 text-blue-400",
        MILITAR: "bg-red-600/20 text-red-400",
        PRIVADO: "bg-purple-600/20 text-purple-400",
    };

    return map[tipo] || "bg-blue-600/20 text-blue-400";
};

export default function Aeronaves() {

    const [aeronaves, setAeronaves] = useState([]);
    const [openCreate, setOpenCreate] = useState(false);
    const [selectedAircraft, setSelected] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        carregarAeronaves();
    }, []);

    async function carregarAeronaves() {
        try {
            const response = await fetch(
                "http://localhost:3000/aeronaves"
            );

            const data = await response.json();

            setAeronaves(data);
        } catch (error) {
            console.error(error);
        }
    }

    const filtered = aeronaves.filter(
        (a) =>
            a.codigo.toLowerCase().includes(search.toLowerCase()) ||
            a.modelo.toLowerCase().includes(search.toLowerCase())
    );

    const handleSave = (nova) =>
        setAeronaves((prev) => [...prev, nova]);

    return (
        <div className="mt-8">

            {/* TOPO */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-5xl font-black">Aeronaves</h1>
                    <p className="text-gray-400 mt-3">Gerencie aeronaves e relatórios.</p>
                </div>
                <button
                    onClick={() => setOpenCreate(true)}
                    className="bg-blue-600 hover:bg-blue-500 transition-all px-6 py-4 rounded-2xl font-bold flex items-center gap-3 w-fit"
                >
                    <Plus size={20} />
                    Adicionar Aeronave
                </button>
            </div>

            {/* PESQUISA */}
            <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 flex items-center gap-3 w-full max-w-[400px] mb-10">
                <Search size={18} className="text-gray-400" />
                <input
                    type="text"
                    placeholder="Buscar aeronave..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-transparent outline-none w-full text-white placeholder-gray-500"
                />
            </div>

            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filtered.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-xl hover:scale-[1.02] hover:border-blue-500/40 transition-all duration-300"
                    >
                        <div className="p-6">
                            <div className={`inline-flex px-3 py-1 rounded-xl text-xs font-bold mb-4 ${tipoBadge(item.tipo)}`}>
                                {item.tipo}
                            </div>
                            <h2 className="text-3xl font-black">{item.codigo}</h2>
                            <p className="text-gray-300 text-lg mt-2">{item.modelo}</p>
                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div>
                                    <p className="text-gray-500 text-sm">Capacidade</p>
                                    <p className="font-semibold mt-1">{item.capacidade}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">Alcance</p>
                                    <p className="font-semibold mt-1">{item.alcance}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelected(item)}
                                className="mt-8 w-full bg-white/5 hover:bg-blue-600 transition-all py-4 rounded-2xl font-bold flex items-center justify-center gap-3"
                            >
                                Ver detalhes
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* MODAIS */}
            {selectedAircraft && (
                <ModalDetails aircraft={selectedAircraft} onClose={() => setSelected(null)} />
            )}

            {openCreate && (
                <ModalCreate onClose={() => setOpenCreate(false)} onSave={handleSave} />
            )}
        </div>
    );
}
