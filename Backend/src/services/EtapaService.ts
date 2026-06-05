import type {
    EtapaCreateData
  } from "../entities/EtapaRepository";
  
  import {
    PrismaEtapaRepository
  } from "../repositories/prisma/PrismaEtapaRepository";
  
  const repository =
    new PrismaEtapaRepository();
  
  export class EtapaService {
  
    async create(
      data: EtapaCreateData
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
      data: Partial<EtapaCreateData>
    ) {
  
      return repository.update(id, data);
    }
  
    async patch(
      id: number,
      data: Partial<EtapaCreateData>
    ) {
  
      return repository.patch(id, data);
    }
  
    async delete(id: number) {
  
      return repository.delete(id);
    }
  }