import { ConflictException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import type { IVeiculoRepository } from "../domain/repositories/IVeiculoRepository";
import { CriarVeiculoDto } from "../presentation/dtos/cria-veiculo";
import { VeiculoDto } from "../presentation/dtos/veiculo.dto";

@Injectable()
export class VeiculoService{
    constructor(
        @Inject('IVeiculoRepository')
        private readonly repository: IVeiculoRepository
    ){}

    async criarVeiculo(dto: CriarVeiculoDto): Promise<VeiculoDto> {
        const placaLimpa = dto.placa.trim().toUpperCase();

        const veiculoExistente = await this.repository.buscarPorPlaca(placaLimpa);
        if (veiculoExistente) {
            throw new ConflictException(`Já existe um veículo cadastrado com a placa: ${placaLimpa}`);
        }
        const veiculo = await this.repository.salvar({ ...dto, placa: placaLimpa});
        return new VeiculoDto(veiculo);
    }

    async listar(): Promise<VeiculoDto[]> {
        const veiculos = await this.repository.listar();
        return veiculos.map((v) => new VeiculoDto(v));
    }

    async buscar(id: number): Promise<VeiculoDto> {
        const veiculo = await this.repository.buscarPorId(id);
        if (!veiculo) {
            throw new NotFoundException(`Veículo do código: ${id} não existe`);
        }
        return new VeiculoDto(veiculo);
    }
}