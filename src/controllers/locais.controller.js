export class LocaisController {
    constructor(service) {
        this.service = service;
        this.listar = this.listar.bind(this);
        this.criar = this.criar.bind(this);
    }

    async listar(req, res, next) {
        try {
            const locais = await this.service.listar();
            res.json(locais);
        } catch (e) { next(e); }
    }

    async criar(req, res, next) {
        try {
            const local = await this.service.criar(req.body);
            res.status(201).json(local);
        } catch (e) { next(e); }
    }
}
