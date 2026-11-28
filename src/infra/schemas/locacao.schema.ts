import { Locacao } from '../../domain/entities/locacao';
import { EntitySchema } from 'typeorm';

export const LocacaoSchema = new EntitySchema<Locacao>({
    name: 'Locacao',
    target: Locacao,
    tableName: 'locacoes',
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true,
        },
        veiculoId: {
            name: 'veiculo_id',
            type: Number,
        },
        nomeCliente: {
            name: 'nome_cliente',
            type: String,
        },
        dias: {
            type: Number,
        },
        valorTotal: {
            name: 'valor_total',
            type: 'decimal',
        },
        ativa: {
            type: Boolean,
            default: true,
        },
    },
});