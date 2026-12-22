// texto obrigatorio: precisa ser string e nao pode ser so espaco
const textoValido = (valor) => typeof valor === 'string' && valor.trim() !== '';

// id ou quantidade: inteiro maior que zero
const inteiroPositivo = (valor) => Number.isInteger(valor) && valor > 0;

export function validarLocal(req, res, next) {
    const { nome, cidade } = req.body;
    const erros = [];
    if (!textoValido(nome)) erros.push('nome é obrigatório');
    if (!textoValido(cidade)) erros.push('cidade é obrigatória');
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}

export function validarEvento(req, res, next) {
    const { titulo, data, vagas, localId } = req.body;
    const erros = [];
    if (!textoValido(titulo)) erros.push('titulo é obrigatório');
    if (!textoValido(data) || !/^\d{4}-\d{2}-\d{2}$/.test(data)) erros.push('data deve ser AAAA-MM-DD');
    if (!inteiroPositivo(vagas)) erros.push('vagas deve ser um inteiro maior que zero');
    if (!inteiroPositivo(localId)) erros.push('localId deve ser um inteiro válido');
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}

// bonus
export function validarParticipante(req, res, next) {
    const { nome, email } = req.body;
    const erros = [];
    if (!textoValido(nome)) erros.push('nome é obrigatório');
    if (!textoValido(email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) erros.push('email inválido');
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}

export function validarInscricao(req, res, next) {
    const { participanteId, eventoId } = req.body;
    const erros = [];
    if (!inteiroPositivo(participanteId)) erros.push('participanteId deve ser um inteiro válido');
    if (!inteiroPositivo(eventoId)) erros.push('eventoId deve ser um inteiro válido');
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}
