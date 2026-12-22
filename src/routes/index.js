import { Router } from 'express';

import { LocaisRepositoryPrisma } from '../repositories/locais.repository.prisma.js';
import { EventosRepositoryPrisma } from '../repositories/eventos.repository.prisma.js';
import { ParticipantesRepositoryPrisma } from '../repositories/participantes.repository.prisma.js';
import { InscricoesRepositoryPrisma } from '../repositories/inscricoes.repository.prisma.js';

import { LocaisService } from '../services/locais.service.js';
import { EventosService } from '../services/eventos.service.js';
import { ParticipantesService } from '../services/participantes.service.js';
import { InscricoesService } from '../services/inscricoes.service.js';

import { LocaisController } from '../controllers/locais.controller.js';
import { EventosController } from '../controllers/eventos.controller.js';
import { ParticipantesController } from '../controllers/participantes.controller.js';
import { InscricoesController } from '../controllers/inscricoes.controller.js';

import { validarLocal, validarEvento, validarParticipante, validarInscricao } from '../middlewares/validacao.middleware.js';

export function criarRotas() {
    const router = Router();

    // repositories
    const locaisRepo = new LocaisRepositoryPrisma();
    const eventosRepo = new EventosRepositoryPrisma();
    const participantesRepo = new ParticipantesRepositoryPrisma();
    const inscricoesRepo = new InscricoesRepositoryPrisma();

    // services e controllers
    const locais = new LocaisController(new LocaisService(locaisRepo));
    const eventos = new EventosController(new EventosService(eventosRepo, locaisRepo));
    const participantes = new ParticipantesController(new ParticipantesService(participantesRepo));
    const inscricoes = new InscricoesController(new InscricoesService(inscricoesRepo, participantesRepo, eventosRepo));

    // tela
    router.get('/', (req, res) => res.redirect('/eventos'));
    router.get('/eventos', eventos.pagina);

    // api
    router.get('/api/locais', locais.listar);
    router.post('/api/locais', validarLocal, locais.criar);
    router.get('/api/eventos', eventos.listarApi);
    router.post('/api/eventos', validarEvento, eventos.criar);

    // bonus
    router.post('/api/participantes', validarParticipante, participantes.criar);
    router.post('/api/inscricoes', validarInscricao, inscricoes.criar);
    router.get('/api/eventos/:id/participantes', inscricoes.listarPorEvento);

    return router;
}
