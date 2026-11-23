export type Movimentacao = {
  id: number; 
  idUsuario: number;
  idCategoria: number;
  nome: string;
  valor: number;
  tipoMovimentacao: "RECEITA" | "DESPESA";
  tipoRecorrencia: "FIXA" | "VARIAVEL";
  dataMovimentacao: string; 
};