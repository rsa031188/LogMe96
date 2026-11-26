# Arquitetura e estrutura técnica

## Contexto

LogMe96 v1.5.0 é uma extensão Google Chrome baseada em Manifest V3. O pacote é composto por HTML, CSS, JavaScript e dados JSON. Não há backend, API própria ou pipeline de compilação declarado nesta distribuição.

## Diagrama de componentes

```mermaid
flowchart LR
    A[chrome.action] --> B[service-worker.js]
    B --> C[dashboard.html]
    C --> D[popup.css + dashboard.css]
    C --> E[popup.js]
    E --> F[i18n.js]
    E --> G[services.json]
    E <--> H[chrome.storage.local]
    E --> I[chrome.windows]
    E --> J[chrome.runtime]
    I --> K[Serviços externos]
```

## Manifesto

O `manifest.json` declara:

- `manifest_version: 3`.
- Nome LogMe96 — Alternador de Contas.
- Versão `1.5.0`.
- Permissão `storage`.
- Ícones em 16, 32, 48 e 128 pixels.
- `service-worker.js` como service worker de background.
- Ação de extensão com título e ícones próprios.

O clique na ação é tratado pelo service worker, que cria uma nova aba apontando para `dashboard.html` por meio de `chrome.runtime.getURL()` e `chrome.tabs.create()`.

## Camada de interface

`dashboard.html` define o painel e seus pontos de interação. `popup.css` contém os estilos gerais e `dashboard.css` contém ajustes da página completa e regras responsivas. O documento usa atributos `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria` e `data-i18n-title` para localizar textos, placeholders e rótulos acessíveis.

Apesar do nome `popup.js` e `popup.css`, esses arquivos são carregados pelo painel completo `dashboard.html` nesta versão.

## Lógica da aplicação

`popup.js` centraliza:

- Carregamento e normalização dos dados.
- Busca, filtros e renderização dos cartões.
- Favoritos e histórico recente.
- Gerenciamento de visibilidade e ordenação.
- Criação, edição e remoção de atalhos personalizados.
- Criação e manutenção de coleções.
- Abertura de serviços e janelas.
- Exportação, validação e importação de backups.
- Persistência das preferências.

## Internacionalização

`i18n.js` fornece textos da interface, nomes de categorias, agrupamento e ordem de categorias para cinco idiomas: `pt`, `en`, `es`, `de` e `fr`. O idioma padrão utilizado na inicialização é inglês (`en`) quando não há uma preferência válida salva.

## Catálogo

`services.json` contém 300 registros. Os campos-base são:

| Campo | Tipo esperado | Descrição |
|---|---|---|
| `id` | string | Identificador estável e único do serviço. |
| `name` | string | Nome apresentado ao usuário. |
| `category` | string | Chave interna da categoria. |
| `domain` | string | Domínio do serviço. |
| `url` | string | URL de destino. |

Os atalhos criados pelo usuário recebem `custom: true`, `icon` e `color`. Os IDs personalizados são gerados com `crypto.randomUUID()` e prefixo `custom-`.

## Persistência

A aplicação utiliza `chrome.storage.local`. As principais chaves são:

| Chave | Conteúdo |
|---|---|
| `favorites` | IDs favoritos. |
| `language` | Idioma selecionado. |
| `customServices` | Atalhos personalizados. |
| `recent` | Até 12 serviços recentes. |
| `disabledServices` | IDs ocultos no painel. |
| `uiPreferences` | Tema e layout. |
| `collections` | Coleções e IDs associados. |
| `serviceOrder` | Ordem dos serviços. |
| `activeCollection` | Coleção atualmente selecionada. |

Na inicialização, os dados são filtrados e normalizados contra os IDs válidos do catálogo e dos atalhos personalizados. Isso evita manter referências a serviços inexistentes.

## Regras de validação relevantes

- Atalhos personalizados exigem URL HTTPS.
- URLs com usuário ou senha embutidos são rejeitadas.
- Nome de atalho: máximo de 60 caracteres.
- Monograma: máximo de quatro caracteres.
- Nome de coleção: máximo de 40 caracteres.
- Até 100 coleções.
- Backup limitado a 2 MB.
- Backup exige `format: "logme96-backup"` e `version: 1`.
- IDs duplicados e URLs normalizadas duplicadas são rejeitados nos atalhos personalizados.

## Estratégia de janelas

A abertura é feita com `chrome.windows.create()`:

- Comparar 2: cria duas janelas `normal` com serviços diferentes e dimensões calculadas a partir da área disponível da tela.
- 2 contas: cria uma janela `normal` e uma `incognito`, após consultar `chrome.extension.isAllowedIncognitoAccess()`.
- 2–4 janelas: cria duas, três ou quatro janelas `normal` com o mesmo endereço, distribuídas em duas colunas.
- Abrir coleção: passa a lista de URLs dos serviços ativos para uma nova janela, que os apresenta como abas.

Essas operações não criam perfis independentes. A separação de cookies e sessões é determinada pelo Chrome, não pelo LogMe96.

## Backup: estrutura e fluxo

O arquivo exportado contém `format`, `version`, `exportedAt` e `data`. A área `data` armazena preferências e dados de organização. A importação:

1. Verifica o tamanho do arquivo.
2. Solicita confirmação do usuário.
3. Faz parse do JSON.
4. Valida formato e versão.
5. Saneia os atalhos e URLs.
6. Valida coleções, preferências e identificadores.
7. Persiste os dados aceitos em `chrome.storage.local`.
8. Atualiza o estado e redesenha o painel.

O saneamento de URL remove parâmetros de consulta com nomes comuns de credenciais, tokens e chaves, além de fragmentos que contenham nomes sensíveis reconhecidos.

## Orientações para manutenção

- Preserve IDs estáveis e únicos no catálogo.
- Valide URLs antes de acrescentar serviços.
- Atualize os textos em todos os cinco idiomas quando adicionar uma chave de interface.
- Mantenha `manifest.json` com permissões mínimas necessárias.
- Não introduza coleta remota de dados sem revisão explícita de privacidade e documentação.
- Teste importação de backups inválidos e dados antigos após alterar o esquema.
- Teste os modos de janela no Chrome real; mocks não reproduzem todas as restrições do navegador.
