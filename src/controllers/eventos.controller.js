export class EventosController {
    constructor(service) {
        this.service = service;
        this.listarApi = this.listarApi.bind(this);
        this.criar = this.criar.bind(this);
        this.pagina = this.pagina.bind(this);
    }

    async listarApi(req, res, next) {
        try {
            const eventos = await this.service.listar();
            res.json(eventos);
        } catch (e) { next(e); }
    }

    async criar(req, res, next) {
        try {
            const evento = await this.service.criar(req.body);
            res.status(201).json(evento);
        } catch (e) { next(e); }
    }

    async pagina(req, res, next) {
        try {
            const eventos = await this.service.listar();
            res.render('eventos/index', { titulo: 'Eventos', eventos });
        } catch (e) { next(e); }
    }
}
