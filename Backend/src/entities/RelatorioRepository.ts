export interface RelatorioResponse {

  id: number;

  cliente: string;

  dataEntrega: string;

  conteudo?: string | null;

  aeronave: {
    id: number;
    codigo: string;
    modelo: string;
    tipo: string;
    capacidade: number;
    alcance: number;
  };

  pecas: any[];

  etapas: any[];

  testes: any[];
}

export interface RelatorioRepository {

  gerarRelatorio(
    aeronaveId: number
  ): Promise<RelatorioResponse | null>;
}