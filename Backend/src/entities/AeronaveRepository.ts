import { TipoAeronave } from "@prisma/client";

export interface AeronaveCreateData {
  codigo: string;
  modelo: string;
  tipo: TipoAeronave;
  capacidade: number;
  alcance: number;
}

export interface AeronaveResponse {
  id: number;
  codigo: string;
  modelo: string;
  tipo: TipoAeronave;
  capacidade: number;
  alcance: number;
}

export interface AeronaveRepository {

  create(
    data: AeronaveCreateData
  ): Promise<AeronaveResponse>;

  findAll(): Promise<AeronaveResponse[]>;

  findById(
    id: number
  ): Promise<AeronaveResponse | null>;

  update(
    id: number,
    data: Partial<AeronaveCreateData>
  ): Promise<AeronaveResponse>;

  patch(
    id: number,
    data: Partial<AeronaveCreateData>
  ): Promise<AeronaveResponse>;

  delete(id: number): Promise<void>;
}