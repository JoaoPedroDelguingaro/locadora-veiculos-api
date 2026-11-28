import { Body, Controller, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CriarLocacaoDto } from "../dtos/cria-locacao.dto";
import { LocacaoDto } from "../dtos/locacao.dto";
import { LocacaoService } from "../../service/locacao.service";

@Controller('locacoes')
export class LocacaoController{
    constructor(private readonly service: LocacaoService){}

    @Post()
    async alugar(@Body() dto: CriarLocacaoDto): Promise<LocacaoDto>{
        return this.service.alugar(dto);
    }

    @Get()
    async listar(): Promise<LocacaoDto[]>{
        return this.service.listar();
    }

    @Put(':id/devolver')
    async devolver(@Param('id', ParseIntPipe) id: number): Promise<LocacaoDto>{
        return this.service.devolver(id);
    }
}