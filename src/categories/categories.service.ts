import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CategoriesService {
    constructor(private prisma: PrismaService) { }

    create(data: Prisma.CategoryCreateInput) {
        return this.prisma.category.create({ data });
    }

    findAll(userId: number) {
        return this.prisma.category.findMany({ where: { userId } });
    }

    findOne(id: number, userId: number) {
        return this.prisma.category.findFirst({ where: { id, userId } });
    }

    update(id: number, userId: number, data: Prisma.CategoryUpdateInput) {
        return this.prisma.category.updateMany({
            where: { id, userId },
            data,
        });
    }

    remove(id: number, userId: number) {
        return this.prisma.category.deleteMany({ where: { id, userId } });
    }
}
