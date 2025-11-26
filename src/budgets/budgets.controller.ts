import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { BudgetsService } from './budgets.service';
import { CreateBudgetDto, UpdateBudgetDto } from './dto/budgets.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('budgets')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('presupuestos')
export class BudgetsController {
    constructor(private readonly budgetsService: BudgetsService) { }

    @Post()
    create(@Body() createBudgetDto: CreateBudgetDto, @Request() req: any) {
        const { categoryId, ...rest } = createBudgetDto;
        return this.budgetsService.create({
            ...rest,
            user: { connect: { id: req.user.userId } },
            category: { connect: { id: categoryId } },
        });
    }

    @Get()
    findAll(@Request() req: any) {
        return this.budgetsService.findAll(req.user.userId);
    }

    @Get(':id')
    findOne(@Param('id') id: string, @Request() req: any) {
        return this.budgetsService.findOne(+id, req.user.userId);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateBudgetDto: UpdateBudgetDto, @Request() req: any) {
        return this.budgetsService.update(+id, req.user.userId, updateBudgetDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string, @Request() req: any) {
        return this.budgetsService.remove(+id, req.user.userId);
    }
}
