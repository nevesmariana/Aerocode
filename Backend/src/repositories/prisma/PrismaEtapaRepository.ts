import { prisma }
from "../../lib/prisma";

import type {
  EtapaCreateData,
  EtapaRepository,
  EtapaResponse
} from "../../entities/EtapaRepository";

export class PrismaEtapaRepository
implements EtapaRepository {

  async create(
    data: EtapaCreateData
  ): Promise<EtapaResponse> {

    return prisma.etapa.create({
      data,
    });
  }

  async findAll():
    Promise<EtapaResponse[]> {

    return prisma.etapa.findMany({

      include: {
        aeronave: true,
        funcionarios: true,
      },
    });
  }

  async findById(
    id: number
  ): Promise<EtapaResponse | null> {

    return prisma.etapa.findUnique({
      where: { id },

      include: {
        aeronave: true,
        funcionarios: true,
      },
    });
  }

  async update(
    id: number,
    data: Partial<EtapaCreateData>
  ): Promise<EtapaResponse> {

    return prisma.etapa.update({
      where: { id },
      data,
    });
  }

  async patch(
    id: number,
    data: Partial<EtapaCreateData>
  ): Promise<EtapaResponse> {

    return prisma.etapa.update({
      where: { id },
      data,
    });
  }

  async delete(
    id: number
  ): Promise<void> {

    await prisma.etapa.delete({
      where: { id },
    });
  }
}