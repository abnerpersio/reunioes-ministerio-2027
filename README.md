# Reuniões do ministério 2027

Site estático com as reuniões do ministério de 2027 na Regional Jundiaí que interessam a um Cooperador de Jovens e Menores (CJM). Mostra o próximo compromisso, o calendário do ano e a lista por mês, com busca e filtros, sempre a partir da data do dia.

Resumo pessoal, não oficial. Em caso de dúvida, vale o livreto da Regional.

## Estrutura

- `index.html`: marcação
- `style.css`: estilos, com tema claro e escuro
- `app.js`: dados e lógica, sem dependências nem build

## Rodar localmente

```sh
npx serve .
```

## Alterar reuniões

Edite o array `E` em `app.js`. Cada item segue a ordem: data (`mm-dd`), sigla, hora, título, local, `'c'` se for do escopo do CJM, observação.

## Publicação

O workflow em `.github/workflows/pages.yml` publica no GitHub Pages a cada push na `main`.
