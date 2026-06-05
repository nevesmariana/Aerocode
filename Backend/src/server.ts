import Fastify from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import { funcionarioRoutes } from "./routes/FuncionarioRoutes";
import { aeronaveRoutes } from "./routes/AeronaveRoutes";
import { pecaRoutes } from "./routes/PecaRoutes";
import { etapaRoutes } from "./routes/EtapaRoutes";
import { testeRoutes } from "./routes/TesteRoutes";
import { relatorioRoutes } from "./routes/RelatorioRoutes";
import { authRoutes } from "./routes/AuthRoutes";

const app = Fastify({
  logger: true,
});

async function start() {
  // Configurando o CORS da forma correta para aceitar PUT, PATCH e as credenciais
  await app.register(cors, {
    origin: "http://localhost:5173", // URL do seu frontend (Vite)
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  });

  // Registrando o JWT antes das rotas
  await app.register(jwt, {
    secret: "aerocode-secret"
  });

  // Rota de teste
  app.get("/", async (request, reply) => {
    return {
      message: "API Aerocode funcionando 🚀",
    };
  });

  // Registrando todas as rotas DENTRO da função assíncrona start para garantir a ordem correta
  await app.register(funcionarioRoutes);
  await app.register(aeronaveRoutes);
  await app.register(pecaRoutes);
  await app.register(etapaRoutes);
  await app.register(testeRoutes);
  await app.register(relatorioRoutes);
  await app.register(authRoutes);

  try {
    await app.listen({
      port: 3000,
    });
    console.log("Servidor rodando na porta 3000");
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

start();