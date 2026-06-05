import { prisma }
from "../../lib/prisma";

import type {
  TesteCreateData,
  TesteRepository,
  TesteResponse
} from "../../entities/TesteRepository";

export class PrismaTesteRepository
implements TesteRepository {

  async create(
    data: TesteCreateData
  ): Promise<TesteResponse> {

    return prisma.teste.create({
      data,
    });
  }

  async findAll():
    Promise<TesteResponse[]> {

    return prisma.teste.findMany({

      include: {
        aeronave: true,
      },
    });
  }

  async findById(
    id: number
  ): Promise<TesteResponse | null> {

    return prisma.teste.findUnique({
      where: { id },

      include: {
        aeronave: true,
      },
    });
  }

  async update(
    id: number,
    data: Partial<TesteCreateData>
  ): Promise<TesteResponse> {

    return prisma.teste.update({
      where: { id },
      data,
    });
  }

  async patch(
    id: number,
    data: Partial<TesteCreateData>
  ): Promise<TesteResponse> {

    return prisma.teste.update({
      where: { id },
      data,
    });
  }

  async delete(
    id: number
  ): Promise<void> {

    await prisma.teste.delete({
      where: { id },
    });
  }
}