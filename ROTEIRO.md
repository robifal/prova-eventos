# Roteiro: a prova em 1h30

Os minutos são sugestão minha, para somar 90. Os pontos vêm do `autograder/check.mjs`:
núcleo 50 e bônus 20. Os comentários do corretor dizem que outros 50 são avaliação do professor.

## Ordem e tempo

| Tempo | O que fazer | Pontos | Só avance quando |
|---|---|---:|---|
| 0–5 | Ler o `routes/index.js` e os `TODO`; `npm install`; copiar o `.env` | – | instalou |
| 5–15 | `schema.prisma` com os 4 models e a migração | – | a migração rodou |
| 15–32 | **Local** completo: repository, service, controller, validação, rota | 13 | POST dá 201, sem cidade dá 400 |
| 32–52 | **Evento** completo, com o `include` e o 404 | 29 | GET mostra o nome do local |
| 52–57 | Tela: método `pagina` e as rotas `/` e `/eventos` | 8 | a tabela aparece |
| 57–62 | Rodar o corretor e fazer commit | – | 50/70 |
| 62–70 | **Participante** (bônus) | 6 | e-mail repetido dá 409 |
| 70–83 | **Inscrição** (bônus) | 14 | 70/70 |
| 83–90 | Corretor de novo, reler e entregar | – | commit feito |

**Por que uma entidade por vez?** Cada uma pronta já vale ponto e pode ser testada. Quem escreve
todos os repositories, depois todos os services, só descobre os erros no fim, todos juntos.

**Por que os 4 models logo no começo?** Para migrar uma vez só. Se você se enrolar no N-N,
faça só Local e Evento e deixe o resto para depois.

**Se atrasar:** aos 65 minutos sem o núcleo pronto, esqueça o bônus.

## O caminho de um pedido

```
rota -> validação -> controller -> service -> repository -> banco
```

| Camada | Pergunta que ela responde | Se der errado |
|---|---|---|
| validação | os dados vieram no formato certo? | responde 400 |
| controller | o que leio do `req` e o que devolvo no `res`? | `next(e)` |
| service | a regra permite? | `throw new AppError(msg, status)` |
| repository | como busco ou gravo? | devolve `null` se não achar |

Dúvida sobre onde pôr um código? Precisa do `res`: controller. Precisa do `prisma`: repository.
É uma regra: service.

## O molde (igual nas 4 entidades)

```js
// repository
buscarPorId(id) { return prisma.local.findUnique({ where: { id } }); }
criar({ nome, cidade }) { return prisma.local.create({ data: { nome, cidade } }); }

// service
const local = await this.locaisRepo.buscarPorId(localId);
if (!local) throw new AppError('local inexistente', 404);

// controller
async criar(req, res, next) {
    try {
        const local = await this.service.criar(req.body);
        res.status(201).json(local);
    } catch (e) { next(e); }
}

// rotas
const locais = new LocaisController(new LocaisService(new LocaisRepositoryPrisma()));
router.post('/api/locais', validarLocal, locais.criar);
```

## Os porquês que mais importam

- **A chave estrangeira fica no lado N.** Cada evento tem um só local, então cabe uma coluna
  `localId` nele. O local teria de guardar uma lista, e uma coluna não guarda lista.
- **`bind` no construtor.** Em `router.get('/x', locais.listar)` você entrega a função solta, sem o
  objeto. Sem o `bind`, o `this` fica `undefined` e `this.service` quebra.
- **`await` antes do `if`.** Sem ele, `local` é uma Promise, que conta como verdadeira. O `if (!local)`
  nunca entra, e sai 500 no lugar do 404.
- **`include: { local: true }`.** O Prisma só traz as colunas da própria tabela. Sem o `include`, vem
  o `localId`, mas não o nome do local.
- **A inscrição é um model próprio.** Uma pessoa vai a vários eventos e um evento tem várias pessoas,
  então a ligação precisa de tabela. O `@@unique` impede o par repetido no próprio banco.
- **A ordem das regras da inscrição.** Primeiro existe (404), depois repetida (409), depois vaga (422).
  O corretor repete a inscrição num evento de 1 vaga já cheio e espera **409**. Se a vaga for
  conferida antes, sai 422 e você perde o ponto.

## Status

| Código | Quando |
|---|---|
| 200 | leu |
| 201 | criou |
| 400 | formato errado ou campo faltando |
| 404 | não existe |
| 409 | conflito: e-mail ou par repetido |
| 422 | formato certo, mas a regra não deixa (sem vaga) |

## Deu erro?

| Sintoma | Procure |
|---|---|
| 500 onde devia ser 404 | `await` esquecido |
| `Cannot read properties of undefined (reading 'service')` | `bind` esquecido |
| o pedido fica carregando sem fim | validação sem `next()` ou `catch` sem `next(e)` |
| `ERR_MODULE_NOT_FOUND` | caminho do import, `./` ou `.js` |
| `prisma.evento` é `undefined` ou a tabela não existe | faltou migrar; depois, reinicie o servidor |
| `Route.get() requires a callback` | nome do método errado na rota |
| evento sem o nome do local | `include` esquecido |

## Como treinar

1. Leia esta solução na ordem da tabela, uma entidade por vez.
2. Feche tudo, clone o esqueleto vazio e refaça só Local e Evento, sem olhar.
3. No outro dia, faça a prova inteira com cronômetro.
4. Anote onde travou: isso é o que vai para o caderno.
