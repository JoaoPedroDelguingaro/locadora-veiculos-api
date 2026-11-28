import { Veiculo } from '../../domain/entities/veiculo';
import { EntitySchema } from 'typeorm';

export const VeiculoSchema = new EntitySchema<Veiculo>({
    name: 'Veiculo',
    target: Veiculo,
    tableName: 'veiculos',
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true,
        },
        placa: {
            type: String,
            unique: true,
        },
        modelo: {
            type: String,
        },
        valorDiaria: {
            name: 'valor_diaria',
            type: 'decimal',
        },
        disponivel: {
            type: Boolean,
            default: true,
        },
    },
});