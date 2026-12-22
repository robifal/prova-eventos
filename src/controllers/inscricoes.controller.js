export class InscricoesController {
    constructor(service) {
        this.service = service;
        this.criar = this.criar.bind(this);
        this.listarPorEvento = this.listarPorEvento.bind(this);
    }

    async criar(req, res, next) {
        try {
            const inscricao = await this.service.inscrever(req.body);
            res.status(201).json(inscricao);
        } catch (e) { next(e); }
    }

    async listarPorEvento(req, res, next) {
        try {
            const eventoId = Number(req.params.id);
            const participantes = await this.service.listarPorEvento(eventoId);
            res.json(participantes);
        } catch (e) { next(e); }
    }
}
