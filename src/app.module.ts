import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { opcoesBanco } from './infra/banco';
import { TypeOrmLocacaoRepository } from './infra/repositories/typeorm-locacao.repository';
import { TypeOrmVeiculoRepository } from './infra/repositories/typeorm-veiculo.repository';
import { LocacaoSchema } from './infra/schemas/locacao.schema';
import { VeiculoSchema } from './infra/schemas/veiculo.schema';
import { LocacaoController } from './presentation/controllers/locacao.controller';
import { VeiculoController } from './presentation/controllers/veiculo.controller';
import { LocacaoService } from './service/locacao.service';
import { VeiculoService } from './service/veiculo.service';

@Module({
  imports: [TypeOrmModule.forRoot(opcoesBanco),
  TypeOrmModule.forFeature([VeiculoSchema, LocacaoSchema])
  ],
  controllers: [VeiculoController, LocacaoController],
  providers: [VeiculoService, LocacaoService,
    {
      provide: 'IVeiculoRepository',
      useClass: TypeOrmVeiculoRepository,
    },
    {
      provide: 'ILocacaoRepository',
      useClass: TypeOrmLocacaoRepository,
    },
  ],
})
export class AppModule {}
