import { Veiculo } from "../entities/veiculo";

export interface IVeiculoRepository {
    salvar(veiculo: Partial<Veiculo>): Promise<Veiculo>;
    listar(): Promise<Veiculo[]>;
    buscarPorId(id: number): Promise<Veiculo | null>;
    buscarPorPlaca(placa: string): Promise<Veiculo | null>
}