import { prisma }
from "../../lib/prisma";

import type {
  RelatorioRepository,
  RelatorioResponse
} from "../../entities/RelatorioRepository";

export class PrismaRelatorioRepository
implements RelatorioRepository {

  async gerarRelatorio(
    aeronaveId: number
  ): Promise<RelatorioResponse | null> {

    const aeronave =
      await prisma.aeronave.findUnique({

      where: {
        id: aeronaveId
      },

      include: {
        pecas: true,
        etapas: {
          include: {
            funcionarios: true,
          },
        },
        testes: true,
        relatorios: true,
      },
    });

    if (!aeronave) {
      return null;
    }

    return {

      id:
        aeronave.relatorios[0]?.id || 0,

      cliente:
        aeronave.relatorios[0]?.cliente
        || "Não informado",

      dataEntrega:
        aeronave.relatorios[0]?.dataEntrega
        || "Não informada",

      conteudo:
        aeronave.relatorios[0]?.conteudo
        || null,

      aeronave: {
        id: aeronave.id,
        codigo: aeronave.codigo,
        modelo: aeronave.modelo,
        tipo: aeronave.tipo,
        capacidade: aeronave.capacidade,
        alcance: aeronave.alcance,
      },

      pecas: aeronave.pecas,

      etapas: aeronave.etapas,

      testes: aeronave.testes,
    };
  }
}