import type {
    AeronaveCreateData
  } from "../entities/AeronaveRepository";
  
  import { PrismaAeronaveRepository }
  from "../repositories/prisma/PrismaAeronaveRepository";
  
  const repository =
    new PrismaAeronaveRepository();
  
  export class AeronaveService {
  
    async create(
      data: AeronaveCreateData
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
      data: Partial<AeronaveCreateData>
    ) {
  
      return repository.update(id, data);
    }
  
    async patch(
      id: number,
      data: Partial<AeronaveCreateData>
    ) {
  
      return repository.patch(id, data);
    }
  
    async delete(id: number) {
  
      return repository.delete(id);
    }
  }