import { BadRequestException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { Locacao } from "src/domain/entities/locacao";
import type { ILocacaoRepository } from "../domain/repositories/ILocacaoRepository";
import type { IVeiculoRepository } from "../domain/repositories/IVeiculoRepository";

export type DadosLocacaoDto = {
    veiculoId: number;
    nomeCliente: string;
    dias: number;
}

@Injectable()
export class LocacaoService {
    constructor(
        @Inject('ILocacaoRepository')
        private readonly locacaoRepository: ILocacaoRepository,
        @Inject('IVeiculoRepository')
        private readonly veiculoRepository: IVeiculoRepository,
    ) { }

    async alugar(dados: DadosLocacaoDto): Promise<Locacao> {
        const veiculo = await this.veiculoRepository.buscarPorId(dados.veiculoId);
        if (!veiculo) {
            throw new NotFoundException(`Veículo ${dados.veiculoId} não existe`);
        }

        if (!veiculo.disponivel) {
            throw new BadRequestException('Este veículo já está alugado');
        }

        const valorTotal = Number(veiculo.valorDiaria) * dados.dias;

        veiculo.disponivel = false;
        await this.veiculoRepository.salvar(veiculo);

        const locacao = await this.locacaoRepository.salvar({
            veiculoId: dados.veiculoId,
            nomeCliente: dados.nomeCliente,
            dias: dados.dias,
            valorTotal,
            ativa: true,
        });

        return locacao;
    }

    async listar(): Promise<Locacao[]> {
        const locacoes = await this.locacaoRepository.listar();
        return locacoes;
    }

    async devolver(id: number): Promise<Locacao> {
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
        return locacaoAtualizada;
    }
}