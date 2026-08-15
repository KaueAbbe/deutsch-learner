# Deutsch Lerner

Um caderno inteligente para estudo de alemão — pessoal, offline e sem frescura.

## Objetivo do projeto

O Deutsch Lerner não é um app de lições prontas, no estilo Duolingo. É um **espelho, não um curso**: ele reflete o que a pessoa que estuda já pesquisou e anotou por conta própria, e depois testa essa mesma pessoa sobre esse conteúdo.

A ideia central é que **pesquisar e anotar É o aprendizado** — o app nunca gera declinações, exemplos ou traduções sozinho; tudo isso o usuário digita. O app só guarda, organiza e cobra de volta, com repetição espaçada, mantendo sempre o vínculo entre palavra, significado e um exemplo de uso real.

Foi criado para uso pessoal, com foco atual em alemão (mas com estrutura pensada para outros idiomas no futuro), com sessões curtas e diárias (~15 min), sem depender de nenhum serviço pago.

## Como usar

O app roda inteiramente no navegador — sem instalação de dependências, sem conta, sem backend.

1. **Baixe/clone o repositório.**
2. **Inicie o servidor local** (necessário só para instalar o PWA):
   - Windows: dê duplo clique em `start.bat` (requer [Node.js](https://nodejs.org) instalado), ou
   - Manualmente: `node server.js`
3. O navegador abre em `http://localhost:4321`. Clique no ícone de instalar na barra de endereço para instalar o PWA.
4. Depois de instalado, o app funciona **100% offline** pelo próprio ícone — o servidor local não é mais necessário no dia a dia.

Dentro do app, a navegação tem cinco abas:

- **Caderno** — cadastre palavras (artigo, plural, exemplo) e frases/chunks em alemão↔português.
- **Treino** — sessões de revisão com repetição espaçada, em modos como flashcard de palavra, declinação de artigo, tradução nos dois sentidos e reforço dos itens com mais erro.
- **Gramática** — anotações de regras gramaticais, com tags que conectam a frases do Caderno.
- **Progresso** — dashboard com taxa de acerto, streak de dias seguidos e itens fracos para revisão prioritária.
- **Arquivos** — backup/sincronização manual dos dados (tudo fica salvo no `localStorage`; aqui dá pra vincular um arquivo local para exportar/importar).

## Processo de criação

O projeto começou com dois documentos de contexto, escritos antes de qualquer linha de código:

1. **`ABOUT ME/PROJETO_APRENDA_LINGUAS.md`** (não versionado neste repositório) — definiu a visão geral: para quem é o app (uso pessoal), qual problema resolve (caderno inteligente vs. app de lições), quais mecânicas seriam necessárias (anotação, testes de memória/tradução/escrita, avaliação automática, registro de sessões) e quais restrições valiam a pena (custo zero, facilidade de uso). Esse documento serve como referência viva de contexto, atualizado sempre que decisões importantes de escopo ou prioridade mudam.
2. **[`docs-md/deutsch-lerner-app.md`](docs-md/deutsch-lerner-app.md)** — um prompt técnico detalhado escrito para o Claude Code, traduzindo a visão acima em especificação executável: estrutura de seções, campos de formulário, lógica de repetição espaçada (inspirada no SM-2 simplificado), esquema de dados no `localStorage` e requisitos técnicos (single-file, zero dependências, zero frameworks).

A partir desses dois documentos, o app foi implementado em `index.html` como um único arquivo HTML/CSS/JS puro. A versão inicial cobria três seções (Caderno, Treino, Gramática); o projeto evoluiu além do escopo original em fases sucessivas — frases/chunks com tags gramaticais, múltiplos modos de treino (incluindo declinação determinística caso+gênero → forma, e um modo "Boss Fight"), um dashboard de Progresso com streak e itens fracos, e uma aba de Arquivos para backup via File System Access API — sempre seguindo os princípios inegociáveis definidos desde o início: espelho (não curso), nada de conteúdo automático, vínculo palavra↔significado↔exemplo e minimalismo sóbrio na interface.

> **Nota:** as pastas `ABOUT ME/`, `_bmad/` e `_bmad-output/` (ferramentas e artefatos de planejamento usados durante a criação do projeto) não fazem parte deste repositório — só o app e sua documentação técnica foram publicados.
