import { prisma } from '../config/database.js';

export class InscricoesRepositoryPrisma {
    buscarPorParticipanteEvento(participanteId, eventoId) {
        return prisma.inscricao.findFirst({ where: { participanteId, eventoId } });
    }

    contarPorEvento(eventoId) {
        return prisma.inscricao.count({ where: { eventoId } });
    }

    listarPorEvento(eventoId) {
        return prisma.inscricao.findMany({ where: { eventoId }, include: { participante: true } });
    }

    criar({ participanteId, eventoId }) {
        return prisma.inscricao.create({ data: { participanteId, eventoId } });
    }
}
