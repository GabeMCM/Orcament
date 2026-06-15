# Pagliaro Gerador de Orcamento

SPA estatica para GitHub Pages. Nao precisa de backend, build, Node ou instalacao de dependencias.

## Arquivos

- `index.html`: gerador do orcamento para uso do vendedor.
- `orcamento.html`: proposta final para imprimir ou salvar em PDF.
- `css/styles.css`: layout responsivo.
- `js/data.js`: tabelas de planos e opcional Pet adicional.
- `js/calculo.js`: regra do plano familiar, preco comercial, preco tecnico, opcoes de negociacao e combinacoes com Pet adicional.
- `js/app.js`: interacao do gerador.
- `js/quote.js`: renderizacao da proposta.

## Como abrir

Abra `index.html` no navegador ou publique a raiz do repositorio no GitHub Pages.

## Regra do plano familiar

O calculo considera a composicao familiar. Menores de 18 anos nao entram na media familiar.

Pesos por faixa:

- 18-30: 24
- 31-45: 33
- 46-55: 20
- 56-65: 14
- 66-75: 6
- 76+: 3

Pesos tecnicos:

- 18-30: populacao 24, mortalidade 0,0008, peso 0,0192
- 31-45: populacao 33, mortalidade 0,0020, peso 0,0660
- 46-55: populacao 20, mortalidade 0,0060, peso 0,1200
- 56-65: populacao 14, mortalidade 0,0140, peso 0,1960
- 66-75: populacao 6, mortalidade 0,0350, peso 0,2100
- 76+: populacao 3, mortalidade 0,0850, peso 0,2550

Beneficiarios pagos seguem:

- ate 45 anos: 10%
- 46 a 65 anos: 8%
- 66+ anos: 5%

Todos os valores ficam em centavos no JavaScript para evitar erro de arredondamento.

## Preco de negociacao

O sistema calcula dois modelos:

- Preco comercial: peso populacional por faixa etaria.
- Preco tecnico: peso populacional multiplicado por fator de mortalidade.

Se os dois precos forem iguais, nao existe desconto autorizado.

Se forem diferentes:

- preco minimo = (comercial + tecnico x 2) / 3 na menor tabela permitida do plano;
- preco maximo = preco tecnico na maior tabela permitida do plano.

O vendedor escolhe uma das cinco opcoes fixas. Elas partem do preco maximo, passam por 75%, 50% e 25% da faixa de negociacao, e terminam no minimo autorizado. Os fatores de mortalidade ficam em `FATORES_MORTALIDADE_FAIXA_ETARIA` no arquivo `js/calculo.js`.

O botao `?` no bloco de negociacao mostra todos os precos encontrados por tabela permitida.

## Fluxo comercial

1. O vendedor informa nome, WhatsApp e cliente.
2. Escolhe o plano: Suporte, Vida, Confort ou Premium.
3. Informa as idades de todos os participantes.
4. Marca como avulso quem nao estiver incluso na regra do plano escolhido.
5. O vendedor escolhe uma das opcoes de preco dentro da faixa autorizada.
6. O vendedor informa a quantidade de pets adicionais, se houver, e gera a proposta final.

## Participantes inclusos

O sistema nao limita adultos por quantidade, porque filhos e netos podem ter 18 anos ou mais e ainda assim serem inclusos.

- Suporte: titular, conjuge, filhos solteiros e netos.
- Vida: tudo do Suporte, mais pai, mae, sogro e sogra.
- Confort: tudo do Vida, mais ate 2 familiares adicionais.
- Premium: tudo do Confort, mais 2 familiares adicionais, totalizando ate 4 familiares adicionais.

## Tabela base

O motor respeita as tabelas permitidas por plano:

- Suporte: 40, 50 e 60.
- Vida: 40, 50 e 60.
- Confort: 40, 50 e 60.
- Premium: 40 e 50.
