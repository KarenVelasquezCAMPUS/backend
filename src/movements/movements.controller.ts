import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { MovementsService } from './movements.service';
import { CreateMovementDto, UpdateMovementDto } from './dto/movements.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('movements')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('movimientos')
export class MovementsController {
    constructor(private readonly movementsService: MovementsService) { }

    @Post()
    create(@Body() createMovementDto: CreateMovementDto, @Request() req: any) {
        const { categoryId, ...rest } = createMovementDto;
        return this.movementsService.create({
            ...rest,
            user: { connect: { id: req.user.userId } },
            category: categoryId ? { connect: { id: categoryId } } : undefined,
        });
    }

    @Get()
    findAll(@Request() req: any) {
        return this.movementsService.findAll(req.user.userId);
    }

    @Get('resumen-mensual')
    getMonthlySummary(
        @Request() req: any,
        @Query('month') month: number,
        @Query('year') year: number,
    ) {
        return this.movementsService.getMonthlySummary(
            req.user.userId,
            Number(month),
            Number(year),
        );
    }

    @Get(':id')
    findOne(@Param('id') id: string, @Request() req: any) {
        return this.movementsService.findOne(+id, req.user.userId);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateMovementDto: UpdateMovementDto, @Request() req: any) {
        return this.movementsService.update(+id, req.user.userId, updateMovementDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string, @Request() req: any) {
        return this.movementsService.remove(+id, req.user.userId);
    }
}
