import { ConflictException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { Veiculo } from "src/domain/entities/veiculo";
import type { IVeiculoRepository } from "../domain/repositories/IVeiculoRepository";

export type DadosCriarVeiculo = {
    modelo: string;
    placa: string;
    valorDiaria: number;
};

@Injectable()
export class VeiculoService {
    constructor(
        @Inject('IVeiculoRepository')
        private readonly repository: IVeiculoRepository
    ) {}

    async criarVeiculo(dados: DadosCriarVeiculo): Promise<Veiculo> {
        const placaLimpa = dados.placa.trim().toUpperCase();

        const veiculoExistente = await this.repository.buscarPorPlaca(placaLimpa);
        if (veiculoExistente) {
            throw new ConflictException(`Já existe um veículo cadastrado com a placa: ${placaLimpa}`);
        }
        const veiculo = await this.repository.salvar({ ...dados, placa: placaLimpa });
        return veiculo;
    }

    async listar(): Promise<Veiculo[]> {
        const veiculos = await this.repository.listar();
        return veiculos;
    }

    async buscar(id: number): Promise<Veiculo> {
        const veiculo = await this.repository.buscarPorId(id);
        if (!veiculo) {
            throw new NotFoundException(`Veículo do código: ${id} não existe`);
        }
        return veiculo;
    }
}