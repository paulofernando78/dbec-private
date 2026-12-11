# Placement test

Teste de nivelamento público, ligado ao card “Não sabe o seu nível?” da home.

- Página: `/placement-test` (`app/routes/placement-test.tsx`)
- API: `/api/placement` (`functions/api/placement.js`) — responde o teste
- Painel: `/api/placement-attempts` (`functions/api/placement-attempts.js`) — lista, revisa e apaga
- Questões e gabarito: `shared/placement-test.mjs`

## Como funciona

O teste é progressivo: cinco partes de cinco questões, uma para cada nível do
curso (A1, A2, B1, B2, C1). A pessoa começa na parte 1 e só avança quando
acerta 4 das 5 questões. Ao errar a parte, o teste termina.

- Nível exibido: o da última parte aprovada.
- Ponto de entrada: a primeira parte não aprovada, mostrado só como texto no
  resultado (não há botão para o curso). Quem não passa nem a parte 1 começa em
  A1.

O gabarito nunca vai para o browser: a correção acontece em `POST /api/placement`
e o cliente só recebe quais partes passaram, não quais alternativas estavam
certas. A página pede `GET /api/placement`, que devolve as questões sem
`answer`.

O fluxo usa dois estágios no mesmo endpoint:

```text
POST /api/placement { stage: "check",  answers }         → { check: { passed, isLast } }
POST /api/placement { stage: "submit", answers, name, email, phone, wantsContact }
                                                          → { result }
```

## Aviso ao professor

Não existe aviso automático e nem link para o curso. Cada envio grava uma linha
em `placement_attempts` (D1) e o painel do professor é a fonte da verdade. O
resultado mostra o nível, o que a pessoa já domina e por onde começaria o
curso — só como informação.

O único caminho de contato é o botão **“entrar em contato”**, que abre o
WhatsApp do professor com a mensagem já escrita: nome, nível e pontuação. Como
é a própria pessoa que envia, o professor recebe a mensagem no número dela e
responde na mesma conversa.

Se um dia isso precisar ser automático, o CallMeBot resolve sem app Meta
Business verificado, e a WhatsApp Cloud API é a opção com garantia de entrega
(app verificado + template aprovado).

## Painel do professor

O card “Placement Tests” em `/teacher/dashboard` lista os 200 testes mais
recentes com nome, email, nível, data, horário e pontuação. Cada linha tem três
botões:

- **Ver** abre a revisão: todas as questões respondidas, a alternativa marcada
  pela pessoa e o gabarito (verde é a correta, vermelho é o erro).
- **Apagar** remove o teste depois da confirmação (`ConfirmDialog`).
- **WhatsApp** acontece quando o visitante deixou o número.

A revisão sai de `GET /api/placement-attempts?id=12` e a exclusão de
`DELETE /api/placement-attempts?id=12`; ambos exigem sessão de professor. As
respostas ficam em `placement_attempts.answers_json` e o gabarito continua fora
da `/api/placement` pública. Testes gravados antes da coluna `answers_json`
mostram só a pontuação, porque as respostas não foram guardadas.

Datas e horários são gravados em UTC e mostrados em `America/Sao_Paulo`.

## Defesas

- Limite de 6 tentativas por hora por IP (hash SHA-256 de `cf-connecting-ip`,
  nunca o IP em claro).
- Se o `INSERT` falhar, o resultado ainda é devolvido.
- Mude o texto de uma questão e o `id` do item: id repetido em outra questão
  faria o `check` contar a resposta antiga.

## Consultas

```sql
SELECT created_at, name, email, phone, level, correct, answered
FROM placement_attempts
ORDER BY id DESC
LIMIT 50;
```

A tabela nasce sozinha no primeiro teste (`CREATE TABLE IF NOT EXISTS`), então
a migration `012_add_placement_attempts.sql` é opcional.