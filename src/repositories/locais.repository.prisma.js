import { prisma } from '../config/database.js';

export class LocaisRepositoryPrisma {
    listarTodos() {
        return prisma.local.findMany();
    }

    buscarPorId(id) {
        return prisma.local.findUnique({ where: { id } });
    }

    criar({ nome, cidade }) {
        return prisma.local.create({ data: { nome, cidade } });
    }
}
