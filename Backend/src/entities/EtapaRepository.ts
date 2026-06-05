import {
    StatusEtapa
  } from "@prisma/client";
  
  export interface EtapaCreateData {
  
    nome: string;
    prazo: string;
  
    status: StatusEtapa;
  
    aeronaveId: number;
  }
  
  export interface EtapaResponse {
  
    id: number;
  
    nome: string;
    prazo: string;
  
    status: StatusEtapa;
  
    aeronaveId: number;
  }
  
  export interface EtapaRepository {
  
    create(
      data: EtapaCreateData
    ): Promise<EtapaResponse>;
  
    findAll():
      Promise<EtapaResponse[]>;
  
    findById(
      id: number
    ): Promise<EtapaResponse | null>;
  
    update(
      id: number,
      data: Partial<EtapaCreateData>
    ): Promise<EtapaResponse>;
  
    patch(
      id: number,
      data: Partial<EtapaCreateData>
    ): Promise<EtapaResponse>;
  
    delete(id: number): Promise<void>;
  }