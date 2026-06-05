import { useState, useEffect } from "react";
import {
    LayoutDashboard,
    Plane,
    Wrench,
    Users
} from "lucide-react";
import ModalPerfil from "./ModalPerfil"; // Certifique-se de que o arquivo ModalPerfil.jsx está na mesma pasta

export default function Sidebar({ setPagina }) {
    const [open, setOpen] = useState(false);
    const [perfilOpen, setPerfilOpen] = useState(false);

    // Estado para armazenar os dados dinâmicos do usuário logado
    const [userLogado, setUserLogado] = useState({ nome: "Usuário", nivelPermissao: "Acesso" });

    // Busca os dados salvos no localStorage assim que a Sidebar carrega
    useEffect(() => {
        const dadosUser = localStorage.getItem("usuarioLogado");
        if (dadosUser) {
            setUserLogado(JSON.parse(dadosUser));
        }
    }, []);

    const menu = [
        {
            icon: <LayoutDashboard size={22} />,
            label: "Home",
            page: "dashboard"
        },
        {
            icon: <Plane size={22} />,
            label: "Aeronaves",
            page: "aeronaves"
        },
        {
            icon: <Wrench size={22} />,
            label: "Produção",
            page: "producao"
        },
        {
            icon: <Users size={22} />,
            label: "Funcionários",
            page: "funcionarios"
        }
    ];

    return (
        <>
            {/* SIDEBAR */}
            <aside className={`
                fixed left-0 top-0 h-screen z-50
                bg-[#0d1117]/95 border-r border-white/10 backdrop-blur-xl
                flex flex-col justify-between py-6
                transition-all duration-300
                ${open ? "w-64 px-4" : "w-24 px-3"}
            `}>

                <div>
                    {/* BOTÃO AVIÃO */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="bg-blue-600 hover:bg-blue-500 transition-all duration-300 w-14 h-14 rounded-2xl shadow-lg shadow-blue-500/30 flex items-center justify-center mx-auto"
                    >
                        <Plane size={26} className="text-white" />
                    </button>

                    {/* MENU */}
                    <nav className="flex flex-col gap-4 mt-10 w-full">
                        {menu.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => setPagina(item.page)}
                                className={`
                                    flex items-center gap-4 h-16 w-full rounded-2xl
                                    bg-white/5 hover:bg-blue-600 border border-white/5 text-white
                                    transition-all duration-300
                                    ${open ? "justify-start px-5" : "justify-center"}
                                `}
                            >
                                <div className="flex items-center justify-center min-w-[24px]">
                                    {item.icon}
                                </div>
                                {open && (
                                    <span className="font-semibold text-[15px] whitespace-nowrap">
                                        {item.label}
                                    </span>
                                )}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* BOTÃO DO PERFIL (Onde o código antigo havia cortado) */}
                <button
                    onClick={() => setPerfilOpen(true)}
                    className="
                        bg-white/5 hover:bg-white/10
                        border border-white/10 rounded-2xl p-3
                        transition-all flex items-center gap-3 w-full text-white
                    "
                >
                    {/* FOTO/LETRA INICIAL DINÂMICA */}
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center font-black text-lg shrink-0">
                        {userLogado.nome ? userLogado.nome.charAt(0).toUpperCase() : "U"}
                    </div>

                    {open && (
                        <div className="text-left truncate">
                            <p className="font-bold text-sm truncate">
                                {userLogado.nome}
                            </p>
                            <p className="text-xs text-gray-400 capitalize">
                                {userLogado.nivelPermissao?.toLowerCase() || "Acesso"}
                            </p>
                        </div>
                    )}
                </button>

            </aside>

            {/* MODAL ISOLADO E CONECTADO AO BANCO */}
            <ModalPerfil
                isOpen={perfilOpen}
                onClose={() => setPerfilOpen(false)}
            />
        </>
    );
}