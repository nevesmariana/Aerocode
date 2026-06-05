import type {
  FastifyReply,
  FastifyRequest
} from "fastify";

import {
  AuthService
} from "../services/AuthService";

const service =
  new AuthService();

export class AuthController {

  async login(
    request: FastifyRequest<{
      Body: {
        usuario: string;
        senha: string;
      }
    }>,
    reply: FastifyReply
  ) {

    const {
      usuario,
      senha
    } = request.body;

    const funcionario =
      await service.login(
        usuario,
        senha
      );

    const token =
      await reply.jwtSign({

        id: funcionario.id,

        usuario:
          funcionario.usuario,

        nivelPermissao:
          funcionario.nivelPermissao
      });

    return reply.send({

      token,

      funcionario: {
        id: funcionario.id,
        nome: funcionario.nome,
        usuario: funcionario.usuario,
        nivelPermissao: funcionario.nivelPermissao,
        telefone: funcionario.telefone,
        endereco: funcionario.endereco
      }
    });
  }
}