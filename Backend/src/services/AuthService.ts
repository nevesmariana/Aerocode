import bcrypt from "bcrypt";

import { prisma }
from "../lib/prisma";

export class AuthService {

  async login(
    usuario: string,
    senha: string
  ) {

    const funcionario =
      await prisma.funcionario.findUnique({

      where: {
        usuario
      },
    });

    if (!funcionario) {

      throw new Error(
        "Usuário não encontrado"
      );
    }

    const senhaCorreta =
      await bcrypt.compare(
        senha,
        funcionario.senha
      );

    if (!senhaCorreta) {

      throw new Error(
        "Senha inválida"
      );
    }

    return funcionario;
  }
}