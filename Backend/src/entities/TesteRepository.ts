import {
  ResultadoTeste,
  TipoTeste
} from "@prisma/client";

export interface TesteCreateData {

  tipo: TipoTeste;

  resultado: ResultadoTeste;

  aeronaveId: number;
}

export interface TesteResponse {

  id: number;

  tipo: TipoTeste;

  resultado: ResultadoTeste;

  aeronaveId: number;
}

export interface TesteRepository {

  create(
    data: TesteCreateData
  ): Promise<TesteResponse>;

  findAll():
    Promise<TesteResponse[]>;

  findById(
    id: number
  ): Promise<TesteResponse | null>;

  update(
    id: number,
    data: Partial<TesteCreateData>
  ): Promise<TesteResponse>;

  patch(
    id: number,
    data: Partial<TesteCreateData>
  ): Promise<TesteResponse>;

  delete(id: number): Promise<void>;
}