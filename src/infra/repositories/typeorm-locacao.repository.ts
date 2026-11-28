import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILocacaoRepository } from "../../domain/repositories/ILocacaoRepository";
import { LocacaoSchema } from "../schemas/locacao.schema";
import { Repository } from "typeorm";
import { Locacao } from "../../domain/entities/locacao";

@Injectable()
export class TypeOrmLocacaoRepository implements ILocacaoRepository {
    constructor(
        @InjectRepository(LocacaoSchema)
        private readonly repositorio: Repository<Locacao>,
    ) {}

    async salvar(dados: Partial<Locacao>): Promise<Locacao> {
        return await this.repositorio.save(dados);
    }

    async listar(): Promise<Locacao[]> {
        return await this.repositorio.find({ order: { id: 'ASC' } });
    }

    async buscarPorId(id: number): Promise<Locacao | null> {
        return await this.repositorio.findOneBy({ id });
    }
}