// Operador autenticado
import { useState } from "react";
import {
    Plane,
    Lock,
    User,
    Phone,
    MapPin,
    Shield
} from "lucide-react";

export default function Login({ setLogado }) {
    const [isLogin, setIsLogin] = useState(true);

    // LOGIN
    const [usuario, setUsuario] = useState("");
    const [senha, setSenha] = useState("");

    // CADASTRO
    const [nome, setNome] = useState("");
    const [telefone, setTelefone] = useState("");
    const [endereco, setEndereco] = useState("");
    const [cargo, setCargo] = useState("OPERADOR");

    async function entrar() {
        if (!usuario || !senha) {
            alert("Preencha os campos!");
            return;
        }

        try {
            const res = await fetch("http://localhost:3000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ usuario, senha })
            });

            if (!res.ok) {
                alert("Usuário ou senha incorretos!");
                return;
            }

            const data = await res.json();

            localStorage.setItem("token", data.token);
            localStorage.setItem("usuarioLogado", JSON.stringify(data.funcionario));

            setLogado(true);

        } catch (error) {
            console.error("Erro ao autenticar:", error);
            alert("Erro ao conectar com o servidor.");
        }
    }

    async function cadastrar() {
        if (!nome || !telefone || !endereco || !usuario || !senha || !cargo) {
            alert("Preencha todos os campos!");
            return;
        }

        try {
            const matriculaAleatoria = Math.floor(1000 + Math.random() * 9000);
            const novoFuncionario = {
                nome,
                telefone,
                endereco,
                senha,
                codigoFuncionario: `AERO-${matriculaAleatoria}`,
                usuario: usuario,
                nivelPermissao: cargo
            };

            const res = await fetch("http://localhost:3000/funcionarios", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novoFuncionario)
            });

            if (!res.ok) throw new Error("Erro ao salvar funcionário");

            alert("Usuário cadastrado com sucesso!");
            setIsLogin(true);

            setNome("");
            setTelefone("");
            setEndereco("");
            setUsuario("");
            setSenha("");
            setCargo("OPERADOR");
        } catch (error) {
            console.error("Erro no cadastro:", error);
            alert("Erro ao conectar com o servidor para realizar o cadastro.");
        }
    }
    return (
        <div className="min-h-screen bg-[#0b0f14] flex items-center justify-center text-white relative overflow-hidden py-10">
            {/* FUNDO */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="absolute w-[500px] h-[500px] bg-blue-500/20 blur-[140px] rounded-full"></div>

            {/* CARD */}
            <div className="relative z-10 w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-[40px] p-10 shadow-2xl">
                {/* LOGO */}
                <div className="flex flex-col items-center mb-10">
                    <div className="bg-blue-600 p-5 rounded-3xl shadow-lg shadow-blue-500/30">
                        <Plane size={36} />
                    </div>
                    <h1 className="text-4xl font-black italic mt-6">AEROCODE</h1>
                    <p className="text-gray-400 mt-2 text-center text-sm">Plataforma de Gestão Aeronáutica</p>
                </div>

                {/* LOGIN */}
                {isLogin ? (
                    <div className="space-y-6">
                        <div>
                            <label className="text-sm text-gray-400 block mb-2">Usuário</label>
                            <div className="bg-white/5 border border-white/10 rounded-2xl flex items-center px-4">
                                <User size={18} className="text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Digite seu usuário"
                                    value={usuario}
                                    onChange={(e) => setUsuario(e.target.value)}
                                    className="bg-transparent outline-none w-full p-4"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm text-gray-400 block mb-2">Senha</label>
                            <div className="bg-white/5 border border-white/10 rounded-2xl flex items-center px-4">
                                <Lock size={18} className="text-gray-400" />
                                <input
                                    type="password"
                                    placeholder="Digite sua senha"
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    className="bg-transparent outline-none w-full p-4"
                                />
                            </div>
                        </div>

                        <button
                            onClick={entrar}
                            className="w-full bg-blue-600 hover:bg-blue-500 transition-all py-4 rounded-2xl font-bold shadow-lg shadow-blue-500/20"
                        >
                            Entrar
                        </button>

                        <p className="text-center text-gray-400 text-sm">
                            Não possui conta?{" "}
                            <button onClick={() => setIsLogin(false)} className="text-blue-400 hover:text-blue-300 font-semibold">
                                Criar conta
                            </button>
                        </p>
                    </div>
                ) : (
                    /* CADASTRO */
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-400 block mb-1">Nome Completo</label>
                            <div className="bg-white/5 border border-white/10 rounded-2xl flex items-center px-4">
                                <User size={18} className="text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Digite seu nome"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                    className="bg-transparent outline-none w-full p-3"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm text-gray-400 block mb-1">Telefone</label>
                            <div className="bg-white/5 border border-white/10 rounded-2xl flex items-center px-4">
                                <Phone size={18} className="text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Digite seu telefone"
                                    value={telefone}
                                    onChange={(e) => setTelefone(e.target.value)}
                                    className="bg-transparent outline-none w-full p-3"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm text-gray-400 block mb-1">Endereço</label>
                            <div className="bg-white/5 border border-white/10 rounded-2xl flex items-center px-4">
                                <MapPin size={18} className="text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Digite seu endereço"
                                    value={endereco}
                                    onChange={(e) => setEndereco(e.target.value)}
                                    className="bg-transparent outline-none w-full p-3"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm text-gray-400 block mb-1">Função / Cargo Operacional</label>
                            <div className="bg-white/5 border border-white/10 rounded-2xl flex items-center px-4">
                                <Shield size={18} className="text-gray-400" />
                                <select
                                    value={cargo}
                                    onChange={(e) => setCargo(e.target.value)}
                                    className="bg-transparent outline-none w-full p-3 text-white appearance-none cursor-pointer"
                                >
                                    <option value="OPERADOR" className="bg-[#111827] text-white">Operador</option>
                                    <option value="ENGENHEIRO" className="bg-[#111827] text-white">Engenheiro</option>
                                    <option value="ADMINISTRADOR" className="bg-[#111827] text-white">Administrador</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm text-gray-400 block mb-1">Usuário de Login</label>
                            <div className="bg-white/5 border border-white/10 rounded-2xl flex items-center px-4">
                                <User size={18} className="text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Escolha seu usuário"
                                    value={usuario}
                                    onChange={(e) => setUsuario(e.target.value)}
                                    className="bg-transparent outline-none w-full p-3"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm text-gray-400 block mb-1">Senha</label>
                            <div className="bg-white/5 border border-white/10 rounded-2xl flex items-center px-4">
                                <Lock size={18} className="text-gray-400" />
                                <input
                                    type="password"
                                    placeholder="Crie uma senha"
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    className="bg-transparent outline-none w-full p-3"
                                />
                            </div>
                        </div>

                        <button
                            onClick={cadastrar}
                            className="w-full bg-blue-600 hover:bg-blue-500 transition-all py-4 rounded-2xl font-bold shadow-lg shadow-blue-500/20 mt-2"
                        >
                            Criar Conta
                        </button>

                        <p className="text-center text-gray-400 text-sm mt-2">
                            Já possui conta?{" "}
                            <button onClick={() => setIsLogin(true)} className="text-blue-400 hover:text-blue-300 font-semibold">
                                Fazer login
                            </button>
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}