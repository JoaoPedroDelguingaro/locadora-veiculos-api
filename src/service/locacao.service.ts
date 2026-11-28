import { BadRequestException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import type { ILocacaoRepository } from "../domain/repositories/ILocacaoRepository";
import type { IVeiculoRepository } from "../domain/repositories/IVeiculoRepository";
import { CriarLocacaoDto } from "../presentation/dtos/cria-locacao.dto";
import { LocacaoDto } from "../presentation/dtos/locacao.dto";

@Injectable()
export class LocacaoService {
    constructor(
        @Inject('ILocacaoRepository')
        private readonly locacaoRepository: ILocacaoRepository,
        @Inject('IVeiculoRepository')
        private readonly veiculoRepository: IVeiculoRepository,
    ) { }

    async alugar(dto: CriarLocacaoDto): Promise<LocacaoDto> {
        const veiculo = await this.veiculoRepository.buscarPorId(dto.veiculoId);
        if (!veiculo) {
            throw new NotFoundException(`Veículo ${dto.veiculoId} não existe`);
        }

        if (!veiculo.disponivel) {
            throw new BadRequestException('Este veículo já está alugado');
        }

        const valorTotal = Number(veiculo.valorDiaria) * dto.dias;

        veiculo.disponivel = false;
        await this.veiculoRepository.salvar(veiculo);

        const locacao = await this.locacaoRepository.salvar({
            veiculoId: dto.veiculoId,
            nomeCliente: dto.nomeCliente,
            dias: dto.dias,
            valorTotal,
            ativa: true,
        });

        return new LocacaoDto(locacao);
    }

    async listar(): Promise<LocacaoDto[]> {
        const locacoes = await this.locacaoRepository.listar();
        return locacoes.map((l) => new LocacaoDto(l));
    }

    async devolver(id: number): Promise<LocacaoDto> {
        const locacao = await this.locacaoRepository.buscarPorId(id);
        if (!locacao) {
            throw new NotFoundException(`Locação ${id} não existe`);
        }

        if (!locacao.ativa) {
            throw new BadRequestException('Esta locação já foi encerrada');
        }

        locacao.ativa = false;
        const locacaoAtualizada = await this.locacaoRepository.salvar(locacao);

        const veiculo = await this.veiculoRepository.buscarPorId(locacao.veiculoId);
        if (veiculo) {
            veiculo.disponivel = true;
            await this.veiculoRepository.salvar(veiculo);
        }

        return new LocacaoDto(locacaoAtualizada)
    }

}