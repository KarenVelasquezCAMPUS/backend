import { IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBudgetDto {
    @ApiProperty()
    @IsNumber()
    categoryId: number;

    @ApiProperty()
    @IsNumber()
    month: number;

    @ApiProperty()
    @IsNumber()
    year: number;

    @ApiProperty()
    @IsNumber()
    limit: number;
}

export class UpdateBudgetDto extends CreateBudgetDto { }
