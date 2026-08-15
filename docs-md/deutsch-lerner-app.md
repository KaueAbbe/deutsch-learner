# Deutsch Lerner — Prompt para Claude Code

## Contexto

Crie um aplicativo web pessoal para estudo de alemão. O app roda inteiramente no navegador, sem servidor e sem backend. Todos os dados devem ser persistidos via `localStorage`. Não use nenhuma dependência externa — HTML, CSS e JavaScript puros em um único arquivo `index.html`.

---

## Estrutura geral

O app tem três seções principais acessíveis por uma navegação fixa:

1. **Caderno** — registro de palavras
2. **Treino** — sessão de revisão com repetição espaçada
3. **Gramática** — anotações de regras gramaticais

---

## Seção 1 — Caderno

### Formulário de adição de palavra

Campos:
- **Artigo** — select com opções: `der`, `die`, `das`, `—` (para palavras sem artigo, como verbos e advérbios)
- **Palavra** — input de texto (obrigatório)
- **Significado** — input de texto em português (obrigatório)
- **Plural** — input de texto (opcional; exibir dica: "ex: die Bücher")
- **Exemplo** — input de texto (opcional; uma frase de exemplo em alemão)

Botão **Adicionar palavra**.

### Lista de palavras

- Exibir todas as palavras cadastradas em cards ou lista
- Cada item mostra: artigo + palavra / significado / plural se houver
- Ações por palavra: **Editar** e **Remover**
- Campo de busca para filtrar por palavra ou significado

### Dados de cada palavra no localStorage

```json
{
  "id": "uuid-gerado",
  "artigo": "der",
  "palavra": "Hund",
  "significado": "cachorro",
  "plural": "die Hunde",
  "exemplo": "Der Hund schläft.",
  "nivel": 0,
  "proximaRevisao": "2024-01-01T00:00:00.000Z",
  "criadoEm": "2024-01-01T00:00:00.000Z"
}
```

---

## Seção 2 — Treino

### Lógica de repetição espaçada

Usar um sistema simples baseado em intervalos (inspirado no SM-2 simplificado):

| Avaliação do usuário | Próxima revisão |
|---|---|
| Não sabia | +1 dia |
| Quase | +3 dias |
| Sabia bem | +7 dias |

Na primeira vez que uma palavra é adicionada, `nivel = 0` e `proximaRevisao = agora`.

A sessão de treino mostra apenas palavras onde `proximaRevisao <= agora`.

### Fluxo de uma sessão

1. App filtra palavras com revisão pendente e embaralha a ordem
2. Exibe contador: "Palavra 1 de 12"
3. **Fase de pergunta:**
   - Mostra o artigo + palavra em alemão em destaque
   - Mostra o exemplo (se houver) em fonte menor
   - Botão **Revelar resposta**
4. **Fase de resposta:**
   - Revela o significado em português e o plural (se houver)
   - Três botões de avaliação: **Não sabia** / **Quase** / **Sabia bem**
   - Ao clicar, atualiza `nivel` e `proximaRevisao` no localStorage e avança para a próxima palavra
5. **Fim da sessão:**
   - Tela de resumo: quantas palavras revisadas, distribuição das avaliações
   - Botão para voltar ao Caderno

### Estado sem palavras para revisar

Se não há palavras pendentes, exibir mensagem informando quando será a próxima revisão agendada (a data mais próxima entre todas as palavras).

---

## Seção 3 — Gramática

### Funcionalidade

- Adicionar anotações de regras gramaticais com **título** e **corpo de texto**
- O corpo suporta texto simples com quebras de linha preservadas
- Listar todas as anotações em cards
- Ações: **Editar** e **Remover**

### Exemplos de uso esperado pelo usuário

- "Declinação do artigo definido no Akkusativ"
- "Verbos separáveis — regra de posição no Perfekt"
- "Uso de werden vs. sein no Passiv"

### Dados no localStorage

```json
{
  "id": "uuid-gerado",
  "titulo": "Akkusativ — artigos",
  "corpo": "der → den\ndie → die\ndas → das",
  "criadoEm": "2024-01-01T00:00:00.000Z"
}
```

---

## Design e UX

- Interface limpa, sem poluição visual — foco no conteúdo
- Paleta sóbria: fundo claro, tipografia de alto contraste, um único acorde de cor (sugestão: azul-ardósia ou verde-musgo) para ações principais
- Artigos com cores distintas para facilitar memorização: **der** em azul, **die** em vermelho, **das** em verde — convenção amplamente usada no ensino de alemão
- Totalmente responsivo — deve funcionar bem no celular e no desktop
- Navegação por abas no topo (ou bottom nav no mobile)
- Feedback visual imediato ao adicionar, editar ou remover itens
- Sem animações desnecessárias

---

## Requisitos técnicos

- **Um único arquivo** `index.html` com CSS e JS embutidos (`<style>` e `<script>`)
- Sem frameworks, sem bibliotecas externas, sem CDN
- Gerar IDs únicos com `crypto.randomUUID()` ou fallback simples com `Date.now() + Math.random()`
- Toda persistência via `localStorage` com chaves:
  - `deutsch_palavras` — array de palavras
  - `deutsch_gramatica` — array de anotações
- Tratar o caso de `localStorage` vazio (primeira execução): iniciar com arrays vazios

---

## Fora do escopo desta versão

- Login ou autenticação
- Sincronização entre dispositivos
- Importação de PDF ou arquivos externos
- Áudio ou pronúncia
- Múltiplos modos de treino (apenas Alemão → Português por ora)
- Temas claro/escuro

---

## Entregável

Um único arquivo `index.html` funcionando completamente offline no navegador.
