export class LocaisService {
    constructor(repo) {
        this.repo = repo;
    }

    listar() {
        return this.repo.listarTodos();
    }

    criar({ nome, cidade }) {
        return this.repo.criar({ nome, cidade });
    }
}
