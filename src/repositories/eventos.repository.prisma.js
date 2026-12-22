import { prisma } from '../config/database.js';

export class EventosRepositoryPrisma {
    // include traz o local junto (join)
    listarTodos() {
        return prisma.evento.findMany({ include: { local: true } });
    }

    buscarPorId(id) {
        return prisma.evento.findUnique({ where: { id }, include: { local: true } });
    }

    criar({ titulo, data, vagas, localId }) {
        return prisma.evento.create({ data: { titulo, data, vagas, localId } });
    }
}
