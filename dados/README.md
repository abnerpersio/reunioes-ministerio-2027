# Dados do livreto 2027

Reuniões do Calendário de Reuniões 2027 da Regional Jundiaí, guardadas para uso futuro. **O site ainda não lê estes arquivos**: ele continua usando o `reunioes.js`.

## Arquivos

- `livreto-2027.json`: 101 reuniões (Jundiaí, Regional online, nacionais e a única que cita Louveira) e as 4 coletas extraordinárias.
- `filtros.json`: um filtro por perfil, com os `id` das reuniões. O `cjm` é o filtro atual do site: 16 em `compromissos` e 3 em `outras`.

Ficaram de fora as reuniões das outras cidades e as estaduais de SP.

## Campos de cada reunião

- `id`: sigla e ordem no livreto. É fixo e não muda quando a data muda.
- `data`, `inicio`, `fim`: `fim` só existe quando o livreto informa.
- `dataLivreto`: data impressa, só quando a reunião foi remarcada.
- `abrangencia`: `regional` ou `nacional`.
- `local`: `null` nas nacionais e nas que são só online.
- `convocados`: quem o livreto diz que participa. Sem o campo, o livreto não diz.
- `partes`: na RLM e na RRM, o horário e os convocados de cada parte.

## Novo perfil

Acrescente uma chave em `filtros.json` com `nome`, `compromissos` e `outras`.
