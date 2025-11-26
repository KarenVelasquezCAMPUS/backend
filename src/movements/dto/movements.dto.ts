import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum MovementType {
    INGRESO = 'INGRESO',
    GASTO = 'GASTO',
}

export class CreateMovementDto {
    @ApiProperty({ enum: MovementType })
    @IsEnum(MovementType)
    type: MovementType;

    @ApiProperty()
    @IsNumber()
    amount: number;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsNumber()
    categoryId?: number;

    @ApiProperty()
    @IsDateString()
    date: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    paymentMethod: string;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    note?: string;
}

export class UpdateMovementDto extends CreateMovementDto { }
