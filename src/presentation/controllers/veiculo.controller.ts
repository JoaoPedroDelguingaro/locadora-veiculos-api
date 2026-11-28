import { Body, Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { VeiculoService } from "../../service/veiculo.service";
import { VeiculoDto } from "../dtos/veiculo.dto";
import { CriarVeiculoDto } from "../dtos/cria-veiculo";

@Controller('veiculos')
export class VeiculoController{
    constructor(private readonly service: VeiculoService){}

    @Post()
    async criar(@Body() dto: CriarVeiculoDto): Promise<VeiculoDto> {
        return await this.service.criarVeiculo(dto);
    }

    @Get()
    async listar(): Promise<VeiculoDto[]> {
        return await this.service.listar();
    }

    @Get(':id')
    async buscar(@Param('id', ParseIntPipe) id: number): Promise<VeiculoDto> {
        return await this.service.buscar(id);
    }
}