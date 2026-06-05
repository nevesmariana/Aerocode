import type {
    PecaCreateData
  } from "../entities/PecaRepository";
  
  import {
    PrismaPecaRepository
  } from "../repositories/prisma/PrismaPecaRepository";
  
  const repository =
    new PrismaPecaRepository();
  
  export class PecaService {
  
    async create(
      data: PecaCreateData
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
      data: Partial<PecaCreateData>
    ) {
  
      return repository.update(id, data);
    }
  
    async patch(
      id: number,
      data: Partial<PecaCreateData>
    ) {
  
      return repository.patch(id, data);
    }
  
    async delete(id: number) {
  
      return repository.delete(id);
    }
  }