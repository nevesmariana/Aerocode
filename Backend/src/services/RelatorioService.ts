import {
  PrismaRelatorioRepository
} from "../repositories/prisma/PrismaRelatorioRepository";

const repository =
  new PrismaRelatorioRepository();

export class RelatorioService {

  async gerarRelatorio(
    aeronaveId: number
  ) {

    return repository.gerarRelatorio(
      aeronaveId
    );
  }
}