import { AppError } from '../utils/appError.js';

export class ParticipantesService {
    constructor(repo) {
        this.repo = repo;
    }

    async criar({ nome, email }) {
        const existente = await this.repo.buscarPorEmail(email);
        if (existente) throw new AppError('email já cadastrado', 409);
        return this.repo.criar({ nome, email });
    }
}
