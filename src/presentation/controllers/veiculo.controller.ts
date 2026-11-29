import { Body, Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { VeiculoService } from "../../service/veiculo.service";
import { VeiculoDto } from "../dtos/veiculo.dto";
import { CriarVeiculoDto } from "../dtos/cria-veiculo";

@Controller('veiculos')
export class VeiculoController{
    constructor(private readonly service: VeiculoService){}

    @Post()
    async criar(@Body() dto: CriarVeiculoDto): Promise<VeiculoDto> {
        const veiculo = await this.service.criarVeiculo(dto);
        return new VeiculoDto(veiculo);
    }

    @Get()
    async listar(): Promise<VeiculoDto[]> {
        const veiculos = await this.service.listar();
        return veiculos.map((v) => new VeiculoDto(v))
    }

    @Get(':id')
    async buscar(@Param('id', ParseIntPipe) id: number): Promise<VeiculoDto> {
        const veiculo = await this.service.buscar(id);
        return new VeiculoDto(veiculo);
    }
}