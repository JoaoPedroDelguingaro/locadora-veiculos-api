import { Veiculo } from "../../domain/entities/veiculo";

export class VeiculoDto {
    id: number;
    placa: string;
    modelo: string;
    valorDiaria: string;
    disponivel: boolean;

    constructor(veiculo: Veiculo) {
        this.id = veiculo.id;
        this.placa = veiculo.placa;
        this.modelo = veiculo.modelo;
        this.valorDiaria = `R$ ${Number(veiculo.valorDiaria).toFixed(2)}`;
        this.disponivel = veiculo.disponivel;
    }
}