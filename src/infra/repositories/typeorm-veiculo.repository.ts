import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { VeiculoSchema } from "../schemas/veiculo.schema";
import { IVeiculoRepository } from "../../domain/repositories/IVeiculoRepository";
import { Repository } from "typeorm";
import { Veiculo } from "../../domain/entities/veiculo";

@Injectable()
export class TypeOrmVeiculoRepository implements IVeiculoRepository {
    constructor(
        @InjectRepository(VeiculoSchema)
        private readonly repositorio: Repository<Veiculo>,
    ) {}

    async salvar(dados: Partial<Veiculo>): Promise<Veiculo> {
        return await this.repositorio.save(dados);
    }

    async listar(): Promise<Veiculo[]> {
        return await this.repositorio.find({ order: { id: 'ASC' } });
    }

    async buscarPorId(id: number): Promise<Veiculo | null> {
        return await this.repositorio.findOneBy({ id });
    }

    async buscarPorPlaca(placa: string): Promise<Veiculo | null> {
        return await this.repositorio.findOneBy({ placa })
    }
}