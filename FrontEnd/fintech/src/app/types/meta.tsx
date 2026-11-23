export type Meta = {
  id: number; // confirme o nome no JSON do GET /api/metas
  idUsuario: number;
  nome: string;
  descricao?: string;
  valorMeta: number;
  valorInvestido: number;
};