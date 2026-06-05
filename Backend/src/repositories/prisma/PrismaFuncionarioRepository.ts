import { prisma } from "../../lib/prisma";
import type {
  FuncionarioCreateData,
  FuncionarioRepository,
  FuncionarioResponse,
} from "../../entities/FuncionarioRepository";
import bcrypt from "bcrypt";

export class PrismaFuncionarioRepository
  implements FuncionarioRepository {

  async create(data: any): Promise<FuncionarioResponse> {
    // 2. CRIPTOGRAFAR A SENHA ANTES DE SALVAR NO BANCO
    const saltRounds = 10;
    const senhaCriptografada = await bcrypt.hash(data.senha, saltRounds);

    const funcionario = await prisma.funcionario.create({
      data: {
        nome: data.nome,
        telefone: data.telefone,
        endereco: data.endereco,
        senha: senhaCriptografada,
        codigoFuncionario: data.codigoFuncionario || `AERO-${Math.floor(1000 + Math.random() * 9000)}`,
        usuario: data.usuario || data.login,
        nivelPermissao: data.nivelPermissao || data.cargo
      }
    });

    return funcionario;
  }


  async findAll(): Promise<FuncionarioResponse[]> {
    return prisma.funcionario.findMany({
      select: {
        id: true,
        codigoFuncionario: true,
        nome: true,
        telefone: true,
        endereco: true,
        usuario: true,
        nivelPermissao: true,
      },
    });
  }

  async findById(
    id: number
  ): Promise<FuncionarioResponse | null> {
    return prisma.funcionario.findUnique({
      where: { id },

      select: {
        id: true,
        codigoFuncionario: true,
        nome: true,
        telefone: true,
        endereco: true,
        usuario: true,
        nivelPermissao: true,
      },
    });
  }

  async update(
    id: number,
    data: Partial<FuncionarioCreateData>
  ): Promise<FuncionarioResponse> {

    const funcionario = await prisma.funcionario.update({
      where: { id },
      data,
    });

    return {
      id: funcionario.id,
      codigoFuncionario: funcionario.codigoFuncionario,
      nome: funcionario.nome,
      telefone: funcionario.telefone,
      endereco: funcionario.endereco,
      usuario: funcionario.usuario,
      nivelPermissao: funcionario.nivelPermissao,
    };
  }

  async patch(
    id: number,
    data: Partial<FuncionarioCreateData>
  ): Promise<FuncionarioResponse> {

    const funcionario = await prisma.funcionario.update({
      where: { id },
      data,
    });

    return {
      id: funcionario.id,
      codigoFuncionario: funcionario.codigoFuncionario,
      nome: funcionario.nome,
      telefone: funcionario.telefone,
      endereco: funcionario.endereco,
      usuario: funcionario.usuario,
      nivelPermissao: funcionario.nivelPermissao,
    };
  }

  async delete(id: number): Promise<void> {

    await prisma.funcionario.delete({
      where: { id },
    });
  }
}