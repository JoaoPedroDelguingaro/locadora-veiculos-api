import { Body, Controller, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CriarLocacaoDto } from "../dtos/cria-locacao.dto";
import { LocacaoDto } from "../dtos/locacao.dto";
import { LocacaoService } from "../../service/locacao.service";

@Controller('locacoes')
export class LocacaoController{
    constructor(private readonly service: LocacaoService){}

    @Post()
    async alugar(@Body() dto: CriarLocacaoDto): Promise<LocacaoDto>{
        const locacao = await this.service.alugar(dto);
        return new LocacaoDto(locacao)
    }

    @Get()
    async listar(): Promise<LocacaoDto[]>{
        const locacoes = await this.service.listar();
        return locacoes.map((l) => new LocacaoDto(l));
    }

    @Put(':id/devolver')
    async devolver(@Param('id', ParseIntPipe) id: number): Promise<LocacaoDto>{
        const locacao = await this.service.devolver(id);
        return new LocacaoDto(locacao)
    }
}