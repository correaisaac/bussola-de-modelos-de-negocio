# Bússola de Modelos de Negócio

> Uma ferramenta para quem sabe construir software, mas ainda não sabe como ele vai se pagar.

A **Bússola de Modelos de Negócio** ajuda desenvolvedores a escolher um modelo de negócio para o seu aplicativo. Você responde 14 perguntas sobre o app, e a ferramenta mostra as combinações de **quem paga** e **como se cobra** que mais se ajustam a ele. Cada recomendação vem com as regras e as fontes que a sustentam.

O projeto faz parte do Trabalho de Conclusão de Curso de Isaac, no Bacharelado em Ciência da Computação da Universidade Federal do Oeste do Pará (UFOPA). No TCC, a ferramenta é aplicada ao estudo de caso de um aplicativo de diário de emoções.

---

## Como usar

Use direto no navegador: **https://correaisaac.github.io/bussola-de-modelos-de-negocio/**

Não é preciso instalar nada. Para rodar localmente, basta abrir o `index.html` no navegador.

1. Responda às perguntas da coluna da esquerda. Elas estão em três grupos: *quem usa e quem paga*, *uso, escala e custos* e *restrições*.
2. Acompanhe o resultado na coluna da direita. Ele é recalculado a cada resposta.
3. Para ver a ferramenta funcionando com respostas prontas, carregue um dos exemplos no topo da página: o estudo de caso do TCC ou casos conhecidos (Spotify, Duolingo, Vittude e Colab).

O painel de resultado tem oito abas:

| Aba | O que mostra |
| --- | --- |
| **Resultado** | As três melhores combinações, com nota de 0% a 100%, mais os vetos e alertas que se aplicam ao app |
| **Por quê** | Cada regra acionada pelas respostas, com seus pontos, o tipo de evidência e as fontes |
| **Matriz** | A nota de todas as 45 combinações (5 pagadores × 9 formas de cobrança) |
| **Ponto de equilíbrio** | Quantos clientes pagantes cobrem os custos fixos, já descontadas as taxas das lojas no Brasil |
| **Canvas** | Um rascunho do Business Model Canvas, gerado a partir das respostas |
| **Testes** | A validação com casos conhecidos e a análise de sensibilidade |
| **Regras** | As 33 regras da ferramenta, com filtros e detalhamento |
| **Método e fontes** | Como a nota é calculada e as referências em formato ABNT |

---

## Como funciona

### Duas dimensões

Um modelo de negócio de software responde a duas perguntas diferentes, e a Bússola trata cada uma separadamente:

- **Quem paga:** usuário final (B2C), profissional ou empresa (B2B), instituição que paga pelo uso de terceiros (B2B2C), plataforma multilateral ou governo (B2G).
- **Como se cobra:** compra única, assinatura, freemium, compras no aplicativo, anúncios, comissão, cobrança por uso, licença ou serviços.

Separar as duas dimensões permite comparar casos que, de outro modo, se confundiriam. Uma assinatura paga pelo próprio usuário e uma assinatura que a empresa oferece aos funcionários são modelos diferentes, com vendas e relacionamentos diferentes.

### Regras pesadas pela evidência

Cada resposta aciona regras tiradas da literatura. O peso de uma regra não é opinião: ele depende do tipo de evidência por trás dela.

| Força | Evidência | Pontos |
| --- | --- | :---: |
| **Forte** | Estudo empírico com dados de aplicativos, ou meta-análise | 3 |
| **Moderada** | Revisão de literatura, ou vários autores concordando | 2 |
| **Fraca** | Modelo teórico, argumento de prática, exemplo isolado ou decisão do autor | 1 |
| **Veto** | Norma que impede o modelo: ele sai da recomendação | — |
| **Alerta** | Cuidado que não altera a nota | — |

Regras contrárias a um modelo usam a mesma escala, com sinal negativo.

### A nota

A escolha é tratada como uma decisão multicritério, resolvida por **soma ponderada**:

```
nota = ( pontos de quem paga  ÷ maior valor da dimensão
       + pontos da cobrança   ÷ maior valor da dimensão ) × fator de combinação
```

- Dividir pelo maior valor de cada dimensão impede que a dimensão com mais perguntas domine o resultado.
- O **fator de combinação** indica o quanto as duas escolhas costumam andar juntas: comum = 1, possível = 0,5, rara = 0,25 e incompatível = 0.
- A nota máxima é 2, exibida como 100%. Notas negativas viram zero.

### Vetos e alertas

Normas não entram na soma de pontos. Elas ou impedem um modelo, ou avisam de um cuidado:

- **Dados de saúde:** os anúncios são vetados, porque a LGPD proíbe compartilhar esses dados para obter vantagem econômica (art. 11, § 4º).
- **Dados de crianças e adolescentes:** os anúncios e as compras no aplicativo são vetados (LGPD, art. 14).
- **Software como dispositivo médico:** um alerta lembra da RDC nº 657/2022 da Anvisa. Software voltado só para bem-estar fica fora dessa norma.
- **Titularidade do software:** alertas sobre a Lei do Software e a Lei de Inovação para apps feitos no emprego, sob contrato ou na universidade.
- **Lojas de aplicativos:** um alerta com as taxas vigentes no Brasil, que também entram no cálculo do ponto de equilíbrio.

---

## Validação

A ferramenta passa por dois testes, que podem ser refeitos a qualquer momento na aba **Testes**.

1. **Casos conhecidos.** A Bússola é respondida como se fosse Spotify, Duolingo, Vittude e Colab, a partir de fontes públicas de cada empresa. O acerto é **Sim** quando todas as combinações do modelo adotado aparecem entre as três primeiras recomendações, **Parcial** quando só parte delas aparece e **Não** quando nenhuma aparece.

   | Caso | Modelo adotado (fonte) | 1ª recomendação | Acerto |
   | --- | --- | --- | --- |
   | Spotify | Freemium para o usuário final (Spotify Technology S.A., 2026) | B2C · Freemium | Sim |
   | Duolingo | Freemium para o usuário final (Duolingo, Inc., 2026) | B2C · Freemium | Sim |
   | Vittude | Empresa paga pelo uso dos colaboradores (Mari, 2022) | B2B2C · Assinatura | Sim |
   | Colab | Solução SaaS e assessoria técnica para órgão público (Colab Tecnologia e Serviços de Internet S.A., 2024) | B2G · Serviços | Parcial: a assinatura da solução não ficou entre as três primeiras |

2. **Sensibilidade.** As respostas atuais são recalculadas com outras escalas de peso (1-2-4 e pesos iguais) e com outros valores para combinações raras (0 e 0,5), num total de 9 variações. No estudo de caso do TCC, a primeira recomendação se mantém nas 9.

### Como rodar os dois testes

**No navegador**, sem instalar nada:

1. Abra a ferramenta (pelo link acima ou pelo `index.html`).
2. Para o teste de sensibilidade, escolha **Diário de Emoções (estudo de caso)** no seletor **Exemplo**, no topo da página. Esse teste usa as respostas que estiverem preenchidas, então também funciona com as respostas do seu próprio app.
3. Abra a aba **Testes**. O **Teste 1** mostra o quadro dos casos conhecidos, e o **Teste 2**, as 9 variações da sensibilidade. Os dois são recalculados na hora.

**No terminal**, com o Node.js 18 ou mais novo, dentro da pasta do projeto:

```bash
npm run test:casos           # teste 1: Spotify, Duolingo, Vittude e Colab
npm run test:sensibilidade   # teste 2: as 9 variações para o Diário de Emoções
```

Cada linha marcada com ✔ é um caso que deu o resultado descrito no TCC. Para ver as contas de um caso, use `npm run demo -- spotify` (ou `duolingo`, `vittude`, `colab`). Sem o npm, use:

```bash
node --test --test-name-pattern="Spotify|Duolingo|Vittude|Colab" tests/casos.test.js
node --test --test-name-pattern="sensibilidade" tests/casos.test.js
```

---

## Testes automatizados

Além dos dois testes da aba **Testes**, o projeto tem 35 testes unitários que verificam os dados e o cálculo fora do navegador. Eles usam o executor de testes que já vem no Node.js (versão 18 ou mais nova), sem instalar nenhuma biblioteca.

```bash
npm test          # roda os 35 testes, incluindo os dois testes de validação
npm run demo      # mostra o cálculo do Diário de Emoções passo a passo
npm run demo -- spotify   # o mesmo para outro exemplo: spotify, duolingo, vittude ou colab
```

Sem o npm, use `node --test` e `node tests/demonstracao.js`.

Os testes carregam as seções de dados e de lógica do próprio `script.js`, sem copiar o código. Assim, eles verificam exatamente o que roda no site.

| Arquivo | O que verifica |
| --- | --- |
| `tests/dados.test.js` | Integridade dos dados: 5 formas de quem paga, 9 de cobrança, 33 regras, 14 perguntas; toda regra é acionada por uma pergunta e tem fonte cadastrada; escala e fatores conforme o TCC |
| `tests/calculo.test.js` | O cálculo: regras acionadas, peso pela força da evidência, sinal negativo, vetos, alertas sem efeito na nota, normalização pelo máximo, fator de combinação e notas negativas tratadas como zero |
| `tests/casos.test.js` | Os resultados descritos no TCC: Diário de Emoções (75%, 75% e 50%), os quatro casos conhecidos (três acertos e um parcial) e o teste de sensibilidade (9 de 9 variações) |
| `tests/equilibrio.test.js` | O ponto de equilíbrio: a conta do estudo de caso (100 clientes), o arredondamento para cima, o efeito da taxa das lojas e o caso sem margem |

O arquivo `tests/carregar-bussola.js` lê o `script.js` até o início da seção **3. Interface**. Se essa seção mudar de nome, ajuste o carregador.

---

## Estrutura do projeto

```
bussola-de-modelos-de-negocio/
├── index.html     estrutura da página
├── styles.css     visual, tema claro e escuro, layout para celular
├── script.js      dados, cálculo e interface
├── package.json   comandos para rodar os testes e a demonstração
└── tests/         testes unitários e demonstração passo a passo
```

O `script.js` está dividido em três seções, de cima para baixo:

1. **Dados:** os modelos, a escala de pesos, a matriz de combinação, as regras, as perguntas, os exemplos e as fontes. Tudo o que define a recomendação está aqui.
2. **Lógica:** a soma ponderada, os vetos, a normalização e o ponto de equilíbrio.
3. **Interface:** o questionário e as abas do painel.

Para ajustar a ferramenta, mexa só na seção de dados. Alguns exemplos:
- para mudar o peso de uma regra, altere o campo `forca` dela no objeto `REGRAS`;
- para criar uma pergunta, acrescente um item em `GRUPOS` e diga quais regras cada opção aciona.

A lógica não precisa ser tocada.

O projeto usa JavaScript puro, sem frameworks nem etapa de compilação. O `package.json` serve só para os testes: o site não precisa dele. A única dependência externa são as fontes do Google Fonts. Sem internet, a página continua funcionando com as fontes do sistema.

---

## Fundamentação

O método se apoia principalmente em:

- **Teece (2010)** e **Massa, Tucci e Afuah (2017):** o modelo de negócio como forma de criar, entregar e capturar valor.
- **Osterwalder e Pigneur (2011):** o Business Model Canvas.
- **Triantaphyllou (2000)** e **Edwards e Barron (1994):** a soma ponderada e o uso de pesos simples em decisões multicritério.
- **Dybå e Dingsøyr (2008):** a graduação da força da evidência em engenharia de software, que é a base da escala de pesos.
- **Tidhar e Eisenhardt (2020):** o ajuste entre o modelo de receita e a forma como o app cria valor.
- **Franklin, Graybeal e Cooper (2019):** a fórmula do ponto de equilíbrio pela margem de contribuição.
- **Lei nº 13.709/2018 (LGPD)**, **RDC nº 657/2022 da Anvisa**, **Lei nº 9.609/1998** e **Lei nº 10.973/2004:** os vetos e alertas.

A lista completa, com as 38 fontes em formato ABNT NBR 6023, está na aba **Método e fontes** da ferramenta. Cada referência é idêntica à da lista de Referências do TCC e mostra onde é usada (método, regra, caso de teste ou ponto de equilíbrio). No código, as referências ficam no objeto `FONTES` do `script.js`, e as citações curtas no objeto `CIT`: ao mudar uma referência no TCC, mude também ali.

---

## Limitações

- A Bússola **orienta, não decide**. Ela organiza o que a literatura diz sobre cada escolha, mas não substitui conversar com clientes reais e testar se eles pagam.
- Os pesos traduzem evidência em números por um critério declarado, mas esse critério continua sendo uma escolha do autor. A análise de sensibilidade existe para mostrar quando o resultado depende dele.
- As taxas das lojas e as normas citadas são as vigentes no Brasil em novembro de 2026 e podem mudar.
- O ponto de equilíbrio é uma simulação com parâmetros declarados por quem usa a ferramenta. Ele não é uma previsão de vendas.
