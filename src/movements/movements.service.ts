import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class MovementsService {
    constructor(private prisma: PrismaService) { }

    create(data: Prisma.MovementCreateInput) {
        return this.prisma.movement.create({ data });
    }

    findAll(userId: number) {
        return this.prisma.movement.findMany({
            where: { userId },
            include: { category: true },
            orderBy: { date: 'desc' },
        });
    }

    findOne(id: number, userId: number) {
        return this.prisma.movement.findFirst({
            where: { id, userId },
            include: { category: true },
        });
    }

    update(id: number, userId: number, data: Prisma.MovementUpdateInput) {
        return this.prisma.movement.updateMany({
            where: { id, userId },
            data,
        });
    }

    remove(id: number, userId: number) {
        return this.prisma.movement.deleteMany({ where: { id, userId } });
    }

    async getMonthlySummary(userId: number, month: number, year: number) {
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0);

        const movements = await this.prisma.movement.findMany({
            where: {
                userId,
                date: {
                    gte: startDate,
                    lte: endDate,
                },
            },
        });

        const income = movements
            .filter((m) => m.type === 'INGRESO')
            .reduce((sum, m) => sum + Number(m.amount), 0);
        const expense = movements
            .filter((m) => m.type === 'GASTO')
            .reduce((sum, m) => sum + Number(m.amount), 0);

        return {
            income,
            expense,
            balance: income - expense,
            movements,
        };
    }
}
