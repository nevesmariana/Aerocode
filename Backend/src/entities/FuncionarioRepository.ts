export interface FuncionarioCreateData {
    codigoFuncionario: string;
    nome: string;
    telefone: string;
    endereco: string;
    usuario: string;
    senha: string;
    nivelPermissao: "ADMINISTRADOR" | "ENGENHEIRO" | "OPERADOR";
  }
  
  export interface FuncionarioResponse {
    id: number;
    codigoFuncionario: string;
    nome: string;
    telefone: string;
    endereco: string;
    usuario: string;
    nivelPermissao: string;
  }
  
  export interface FuncionarioRepository {
    create(data: FuncionarioCreateData): Promise<FuncionarioResponse>;
  
    findAll(): Promise<FuncionarioResponse[]>;
  
    findById(id: number): Promise<FuncionarioResponse | null>;

    update(
        id: number,
        data: Partial<FuncionarioCreateData>
      ): Promise<FuncionarioResponse>;

    patch(
        id: number,
        data: Partial<FuncionarioCreateData>
      ): Promise<FuncionarioResponse>;
      
      delete(id: number): Promise<void>;
  }

  