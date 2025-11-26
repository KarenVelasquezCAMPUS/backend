import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/categories.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('categories')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('categorias')
export class CategoriesController {
    constructor(private readonly categoriesService: CategoriesService) { }

    @Post()
    create(@Body() createCategoryDto: CreateCategoryDto, @Request() req: any) {
        return this.categoriesService.create({
            ...createCategoryDto,
            user: { connect: { id: req.user.userId } },
        });
    }

    @Get()
    findAll(@Request() req: any) {
        return this.categoriesService.findAll(req.user.userId);
    }

    @Get(':id')
    findOne(@Param('id') id: string, @Request() req: any) {
        return this.categoriesService.findOne(+id, req.user.userId);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto, @Request() req: any) {
        return this.categoriesService.update(+id, req.user.userId, updateCategoryDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string, @Request() req: any) {
        return this.categoriesService.remove(+id, req.user.userId);
    }
}
