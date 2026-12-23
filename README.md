# Reuniões do ministério 2027

Site estático com as reuniões do ministério de 2027 na Regional Jundiaí que interessam a um Cooperador de Jovens e Menores (CJM). Mostra o próximo compromisso, o calendário do ano e a lista por mês, com busca e filtros, sempre a partir da data do dia.

Resumo pessoal, não oficial. Em caso de dúvida, vale o livreto da Regional.

## Estrutura

- `index.html`: marcação
- `style.css`: estilos, com tema claro e escuro
- `reunioes.js`: dados das reuniões
- `app.js`: lógica da página, sem dependências
- `scripts/gerar-ics.mjs`: gera um `.ics` por reunião e o `meus-compromissos.ics`, com alertas

## Rodar localmente

```sh
node scripts/gerar-ics.mjs ics
npx serve .
```

## Alterar reuniões

Edite o array `E` em `reunioes.js`. Cada item segue a ordem: data (`mm-dd`), sigla, hora, título, local, `'c'` se for do escopo do CJM, observação.

## Alertas

Definidos em `ALERTAS`, no `scripts/gerar-ics.mjs`: 7 dias e 2 horas antes. O alerta de 1 dia fica de fora porque o Calendário da Apple já acrescenta o alerta padrão na importação. As reuniões em Jundiaí levam 30 minutos de deslocamento.

## Publicação

O workflow em `.github/workflows/pages.yml` publica no GitHub Pages a cada push na `main`.
