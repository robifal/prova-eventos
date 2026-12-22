import { prisma } from '../config/database.js';

export class ParticipantesRepositoryPrisma {
    buscarPorId(id) {
        return prisma.participante.findUnique({ where: { id } });
    }

    buscarPorEmail(email) {
        return prisma.participante.findUnique({ where: { email } });
    }

    criar({ nome, email }) {
        return prisma.participante.create({ data: { nome, email } });
    }
}
