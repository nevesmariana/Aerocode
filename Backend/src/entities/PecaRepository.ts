import {
    StatusPeca,
    TipoPeca
  } from "@prisma/client";
  
  export interface PecaCreateData {
    nome: string;
    tipo: TipoPeca;
    fornecedor: string;
    status: StatusPeca;
  
    aeronaveId: number;
  }
  
  export interface PecaResponse {
    id: number;
  
    nome: string;
    tipo: TipoPeca;
    fornecedor: string;
    status: StatusPeca;
  
    aeronaveId: number;
  }
  
  export interface PecaRepository {
  
    create(
      data: PecaCreateData
    ): Promise<PecaResponse>;
  
    findAll():
      Promise<PecaResponse[]>;
  
    findById(
      id: number
    ): Promise<PecaResponse | null>;
  
    update(
      id: number,
      data: Partial<PecaCreateData>
    ): Promise<PecaResponse>;
  
    patch(
      id: number,
      data: Partial<PecaCreateData>
    ): Promise<PecaResponse>;
  
    delete(id: number): Promise<void>;
  }