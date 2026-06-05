import { useState } from "react";

export default function CreateAircraftModal({
    open,
    setOpen,
    aeronaves,
    setAeronaves
}) {

    const [codigo, setCodigo] = useState("");

    const [modelo, setModelo] = useState("");

    const [tipo, setTipo] = useState("Comercial");

    const [capacidade, setCapacidade] = useState("");

    const [alcance, setAlcance] = useState("");

    const [imagem, setImagem] = useState("");

    if (!open) return null;

    function salvar() {

        const novaAeronave = {
            codigo,
            modelo,
            tipo,
            capacidade,
            alcance,
            imagem,
        };

        setAeronaves([...aeronaves, novaAeronave]);

        setOpen(false);
    }

    return (
        <div className="
            fixed
            inset-0
            bg-black/70
            backdrop-blur-sm
            flex
            items-center
            justify-center
            z-50
        ">

            <div className="
                bg-[#11151c]
                border
                border-white/10
                rounded-[40px]
                p-10
                w-full
                max-w-3xl
            ">

                <div className="flex items-center justify-between mb-10">

                    <h2 className="text-4xl font-black">
                        Nova Aeronave
                    </h2>

                    <button
                        onClick={() => setOpen(false)}
                        className="text-3xl"
                    >
                        ×
                    </button>

                </div>

                <div className="grid grid-cols-2 gap-6">

                    <input
                        type="text"
                        placeholder="Código"
                        value={codigo}
                        onChange={(e) => setCodigo(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4"
                    />

                    <input
                        type="text"
                        placeholder="Modelo"
                        value={modelo}
                        onChange={(e) => setModelo(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4"
                    />

                    <select
                        value={tipo}
                        onChange={(e) => setTipo(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4"
                    >

                        <option>Comercial</option>

                        <option>Militar</option>

                    </select>

                    <input
                        type="text"
                        placeholder="Capacidade"
                        value={capacidade}
                        onChange={(e) => setCapacidade(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4"
                    />

                    <input
                        type="text"
                        placeholder="Alcance"
                        value={alcance}
                        onChange={(e) => setAlcance(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4"
                    />

                    <input
                        type="text"
                        placeholder="URL da imagem"
                        value={imagem}
                        onChange={(e) => setImagem(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4"
                    />

                </div>

                <button
                    onClick={salvar}
                    className="
                        mt-10
                        w-full
                        bg-blue-600
                        hover:bg-blue-500
                        py-5
                        rounded-2xl
                        font-bold
                    "
                >
                    Salvar Aeronave
                </button>

            </div>

        </div>
    );
}