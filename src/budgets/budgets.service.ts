import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class BudgetsService {
    constructor(private prisma: PrismaService) { }

    create(data: Prisma.BudgetCreateInput) {
        return this.prisma.budget.create({ data });
    }

    findAll(userId: number) {
        return this.prisma.budget.findMany({
            where: { userId },
            include: { category: true },
        });
    }

    findOne(id: number, userId: number) {
        return this.prisma.budget.findFirst({
            where: { id, userId },
            include: { category: true },
        });
    }

    update(id: number, userId: number, data: Prisma.BudgetUpdateInput) {
        return this.prisma.budget.updateMany({
            where: { id, userId },
            data,
        });
    }

    remove(id: number, userId: number) {
        return this.prisma.budget.deleteMany({ where: { id, userId } });
    }
}
