import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { VeiculoSchema } from './schemas/veiculo.schema';
import { LocacaoSchema } from './schemas/locacao.schema';

export const opcoesBanco: TypeOrmModuleOptions = {
    type: 'postgres',
    host: 'db',
    port: 5432,
    username: 'postgres',
    password: '123',
    database: 'locadora',
    entities: [VeiculoSchema, LocacaoSchema],
    synchronize: true,
};