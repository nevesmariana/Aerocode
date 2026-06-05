import { prisma } from "../../lib/prisma";

import type {
  AeronaveCreateData,
  AeronaveRepository,
  AeronaveResponse,
} from "../../entities/AeronaveRepository";

export class PrismaAeronaveRepository
  implements AeronaveRepository {

  async create(
    data: AeronaveCreateData
  ): Promise<AeronaveResponse> {

    const aeronave =
      await prisma.aeronave.create({
        data,
      });

    return aeronave;
  }

  async findAll(): Promise<any[]> {
    return prisma.aeronave.findMany({
      include: {
        pecas: true,
        etapas: true,
        testes: true,
        relatorios: true,
      }
    });
  }

  async findById(id: number): Promise<any | null> {
    return prisma.aeronave.findUnique({
      where: { id },
      include: {
        pecas: true,
        etapas: true,
        testes: true,
        relatorios: true,
      }
    });
  }

  async update(
    id: number,
    data: Partial<AeronaveCreateData>
  ): Promise<AeronaveResponse> {

    return prisma.aeronave.update({
      where: { id },
      data,
    });
  }

  async patch(
    id: number,
    data: Partial<AeronaveCreateData>
  ): Promise<AeronaveResponse> {

    return prisma.aeronave.update({
      where: { id },
      data,
    });
  }

  async delete(
    id: number
  ): Promise<void> {

    await prisma.aeronave.delete({
      where: { id },
    });
  }
}