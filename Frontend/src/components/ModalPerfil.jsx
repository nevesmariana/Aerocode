import { useState, useEffect } from "react";

export default function ModalPerfil({ isOpen, onClose }) {
    const [userData, setUserData] = useState({
        nome: "",
        telefone: "",
        endereco: "",
        usuario: "",
        nivelPermissao: ""
    });

    useEffect(() => {
        if (isOpen) {
            const dadosUser = localStorage.getItem("usuarioLogado");
            if (dadosUser) {
                const user = JSON.parse(dadosUser);
                setUserData({
                    nome: user.nome || user.name || "Não informado",
                    telefone: user.telefone || user.phone || user.celular || "Não informado",
                    endereco: user.endereco || user.address || "Não informado",
                    usuario: user.usuario || user.username || "Não informado",
                    nivelPermissao: user.nivelPermissao || user.role || "Acesso"
                });
            }
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-[#11151c] border border-white/10 rounded-[32px] p-5 md:p-7 relative">

                {/* BOTÃO FECHAR */}
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-white transition flex items-center justify-center font-bold"
                >
                    X
                </button>

                {/* TÍTULO */}
                <h1 className="text-4xl font-black text-center text-white">Meu Perfil</h1>

                {/* FOTO/AVATAR */}
                <div className="w-40 h-40 rounded-full bg-blue-600 flex items-center justify-center text-6xl font-black text-white mx-auto mt-8 shadow-lg shadow-blue-600/20">
                    {userData.nome ? userData.nome.charAt(0).toUpperCase() : "U"}
                </div>

                {/* CAMPOS DE VISUALIZAÇÃO */}
                <div className="mt-10 space-y-4">

                    {/* NOME */}
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4">
                        <label className="text-xs text-gray-400 font-semibold block mb-1">Nome Completo</label>
                        <p className="text-white font-medium">{userData.nome}</p>
                    </div>

                    {/* TELEFONE */}
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4">
                        <label className="text-xs text-gray-400 font-semibold block mb-1">Telefone</label>
                        <p className="text-white font-medium">{userData.telefone}</p>
                    </div>

                    {/* ENDEREÇO */}
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4">
                        <label className="text-xs text-gray-400 font-semibold block mb-1">Endereço</label>
                        <p className="text-white font-medium">{userData.endereco}</p>
                    </div>

                    {/* USUÁRIO */}
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4">
                        <label className="text-xs text-gray-400 font-semibold block mb-1">Nome de Usuário</label>
                        <p className="text-white font-medium">@{userData.usuario}</p>
                    </div>

                    {/* CARGO / PERMISSÃO */}
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4">
                        <label className="text-xs text-gray-400 font-semibold block mb-1">Cargo / Permissão</label>
                        <p className="text-blue-400 font-bold capitalize">{userData.nivelPermissao.toLowerCase()}</p>
                    </div>

                </div>

                {/* BOTÃO FECHAR INFERIOR */}
                <button
                    type="button"
                    onClick={onClose}
                    className="mt-8 w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition rounded-2xl p-4 font-bold"
                >
                    Fechar Perfil
                </button>
            </div>
        </div>
    );
}