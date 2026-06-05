import { PrismaFuncionarioRepository } from "../repositories/prisma/PrismaFuncionarioRepository";

const repository = new PrismaFuncionarioRepository();

export class FuncionarioService {
  async create(data: any) {
    return repository.create(data);
  }

  async findAll() {
    return repository.findAll();
  }

  async findById(id: number) {
    return repository.findById(id);
  }

  async update(id: number, data: any) {
    return repository.update(id, data);
  }
  
  async patch(id: number, data: any) {
    return repository.patch(id, data);
  }

  async delete(id: number) {
    return repository.delete(id);
  }
}