import { Locacao } from "../../domain/entities/locacao";

export class LocacaoDto{
    id: number;
    veiculoId: number;
    nomeCliente: string;
    dias: number;
    valorTotal: string;
    ativa: boolean;

    constructor(locacao: Locacao) {
        this.id = locacao.id;
        this.veiculoId = locacao.veiculoId;
        this.nomeCliente = locacao.nomeCliente;
        this.dias = locacao.dias;
        this.valorTotal = `R$ ${Number(locacao.valorTotal).toFixed(2)}`;
        this.ativa = locacao.ativa;
    }
}