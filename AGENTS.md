# Diretrizes para Agentes de Código (`AGENTS.md`)

## 1. Padrão Obrigatório de Commit

Sempre que finalizar tarefas ou for solicitado a gerar um commit, utilize o formato de dois parâmetros `-m` com `git add .` e escreva tudo em **português do Brasil**, mantendo tom técnico, direto e orientado a resultados medidos.

### Estrutura do Comando

```bash
git add .
git commit -m "<tipo>: <resumo objetivo das principais entregas>" -m "- <Escopo/Página/Componente>: <descrição detalhada do que mudou, motivo técnico/negócio e resultado medido>.
- <Escopo/Página/Componente>: <descrição detalhada>.
- Tamanho: <impacto no bundle JS, número de páginas/rotas e peso de imagens/assets, se aplicável>.
- Verificação: <status do build, links internos, referências removidas, auditoria de acessibilidade/contraste e responsividade>."
```

## 2. Regras de Formatação

1. **Título (`-m` principal):**
   - Use prefixos do Conventional Commits: `feat:`, `fix:`, `perf:`, `style:`, `refactor:`, `chore:`, `docs:`.
   - Liste as entregas principais separadas por vírgula, em letras minúsculas após os dois-pontos (exceto nomes próprios e siglas).
   - Seja específico sobre o que entrou ou saiu (ex.: nome de páginas, seções ou componentes).

2. **Corpo (`-m` secundário — lista com `- `):**
   - Agrupe as mudanças por **contexto, tela ou componente** (ex.: `- Celular:`, `- Rodapé:`, `- Contato:`, `- Tamanho:`).
   - Descreva explicitamente o que foi alterado, adicionado ou removido (incluindo rotas, arquivos, configurações ou classes relevantes) e quais comportamentos foram mantidos.
   - **Métricas antes/depois:** Sempre que houver impacto mensurável, inclua os números comparativos (`de X para Y`), como telas de rolagem, altura em `px`, tamanho de bundle em `KB`/`MB` (bruto e comprimido) e quantidade de páginas.

3. **Último Tópico Obrigatório (`- Verificação:`):**
   - Todo commit de entrega ou refatoração deve encerrar com o tópico `- Verificação:` validando: resultado do build (SSR e total de páginas), ausência de links internos quebrados e referências órfãs, auditoria de acessibilidade/contraste (`axe-core` em `1440 px` e `390 px`) e ausência de rolagem horizontal no celular (`390 px`).

## 3. Exemplo de Referência

```bash
git add .
git commit -m "feat: celular em 2 colunas, remoção das páginas de Contato, Política de Privacidade e Termos e Condições" -m "- Celular: cartões de produto, blog, depoimentos, diferenciais, dados rápidos e 'Veja também' passam a usar 2 colunas compactas (título e textos menores, descrição limitada a 2 ou 3 linhas, links de ação empilhados). A seção Sobre mostra uma imagem só e a prévia do blog na home mostra os 2 posts mais recentes. Resultado medido: a tela Produtos cai de 21,9 para 8,9 telas de rolagem e a soma das 6 páginas medidas cai 36%.
- Rodapé: no celular, Produtos e Navegação ficam lado a lado e a marca e o Fale conosco ocupam a largura toda (de 1.330 px para 1.062 px). Títulos trocados de h4 para h2, corrigindo a ordem dos níveis de título apontada na auditoria de acessibilidade.
- Política de Privacidade e Termos e Condições: removidas as páginas, a rota, os links do rodapé e o arquivo de textos (data/legal.ts). CNPJ e razão social permanecem no rodapé. O site não coleta dados próprios; mapa, vídeos e fontes do Google continuam como conteúdo de terceiros, e a política deve voltar se forem adicionados analytics, formulário ou pixel.
- Contato: removidos a página, o formulário, o item do menu, o link do rodapé, a configuração FORM_ENVIO e as classes de estilo dos campos. Horários e mapa continuam na seção Visite a Grafiw da home e os canais ficam no Fale conosco do rodapé.
- Tamanho: o JavaScript cai de 461 KB para 394 KB (de 137 KB para 118 KB comprimido), o que elimina o aviso de orçamento do pacote inicial. O site passa de 44 para 41 páginas, mas as imagens (5,3 MB de 7,6 MB) não mudaram.
- Verificação: build com SSR e 41 páginas, 0 links internos quebrados, 0 referências às páginas removidas, 0 falhas de contraste (axe-core) em 1440 px e em 390 px e sem rolagem horizontal no celular."
```
