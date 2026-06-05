import { prisma }
from "../../lib/prisma";

import type {
  PecaCreateData,
  PecaRepository,
  PecaResponse
} from "../../entities/PecaRepository";

export class PrismaPecaRepository
implements PecaRepository {

  async create(
    data: PecaCreateData
  ): Promise<PecaResponse> {

    return prisma.peca.create({
      data,
    });
  }

  async findAll():
    Promise<PecaResponse[]> {

    return prisma.peca.findMany({
      include: {
        aeronave: true,
      },
    });
  }

  async findById(
    id: number
  ): Promise<PecaResponse | null> {

    return prisma.peca.findUnique({
      where: { id },

      include: {
        aeronave: true,
      },
    });
  }

  async update(
    id: number,
    data: Partial<PecaCreateData>
  ): Promise<PecaResponse> {

    return prisma.peca.update({
      where: { id },
      data,
    });
  }

  async patch(
    id: number,
    data: Partial<PecaCreateData>
  ): Promise<PecaResponse> {

    return prisma.peca.update({
      where: { id },
      data,
    });
  }

  async delete(
    id: number
  ): Promise<void> {

    await prisma.peca.delete({
      where: { id },
    });
  }
}