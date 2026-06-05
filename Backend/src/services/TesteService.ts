import type {
  TesteCreateData
} from "../entities/TesteRepository";

import {
  PrismaTesteRepository
} from "../repositories/prisma/PrismaTesteRepository";

const repository =
  new PrismaTesteRepository();

export class TesteService {

  async create(
    data: TesteCreateData
  ) {

    return repository.create(data);
  }

  async findAll() {

    return repository.findAll();
  }

  async findById(id: number) {

    return repository.findById(id);
  }

  async update(
    id: number,
    data: Partial<TesteCreateData>
  ) {

    return repository.update(id, data);
  }

  async patch(
    id: number,
    data: Partial<TesteCreateData>
  ) {

    return repository.patch(id, data);
  }

  async delete(id: number) {

    return repository.delete(id);
  }
}