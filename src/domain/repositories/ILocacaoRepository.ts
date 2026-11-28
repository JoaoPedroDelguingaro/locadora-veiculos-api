import { Locacao } from "../entities/locacao";

export interface ILocacaoRepository {
    salvar(locacao: Partial<Locacao>): Promise<Locacao>;
    listar(): Promise<Locacao[]>;
    buscarPorId(id: number): Promise<Locacao | null>;
}