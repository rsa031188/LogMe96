<div align="center">
  <img src="icons/icon128.png" width="88" alt="LogMe96 icon">
  <h1>LogMe96</h1>
  <p><strong>Sua central de acesso, organização e produtividade para serviços online.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white" alt="Chrome Manifest V3">
    <img src="https://img.shields.io/badge/Vers%C3%A3o-1.5.0-202A36" alt="Versão 1.5.0">
    <img src="https://img.shields.io/badge/Cat%C3%A1logo-300%20servi%C3%A7os-16A085" alt="300 serviços">
    <img src="https://img.shields.io/badge/Idiomas-5-8E6AC8" alt="5 idiomas">
    <img src="https://img.shields.io/badge/Armazenamento-local-16A085" alt="Armazenamento local">
  </p>
  <p><em>Menos tempo procurando ferramentas. Mais tempo fazendo o trabalho acontecer.</em></p>
</div>

---

## Visão geral

O **LogMe96** é uma extensão para Google Chrome desenvolvida sobre **Manifest V3**. Ela reúne, em um painel de acesso rápido, um catálogo integrado de 300 serviços online e ferramentas para organizar a rotina de navegação: pesquisa instantânea, filtros, favoritos, histórico recente, coleções, atalhos próprios e abertura coordenada de janelas.

Em vez de manter dezenas de favoritos espalhados pela barra do navegador, o usuário encontra seus serviços em uma interface única, personalizável e persistente. O painel abre em uma aba completa do Chrome, oferecendo espaço para pesquisar, organizar e trabalhar com vários serviços lado a lado.

> **Importante:** o LogMe96 organiza e abre endereços de serviços. Ele não realiza autenticação automática, não armazena senhas e não cria perfis ou sessões independentes de navegador.

## Por que usar o LogMe96?

| Benefício | O que oferece |
|---|---|
| **Acesso centralizado** | Catálogo integrado com 300 serviços online, organizado por categorias. |
| **Navegação mais rápida** | Busca por nome ou domínio, filtros e atalhos de teclado. |
| **Organização por contexto** | Favoritos, serviços recentes, coleções e ordem personalizada. |
| **Fluxo de trabalho flexível** | Compare dois serviços ou abra o mesmo endereço em duas a quatro janelas. |
| **Personalização** | Atalhos HTTPS próprios, cores, monogramas, tema e layout. |
| **Continuidade** | Backup JSON para exportar e restaurar preferências e configurações. |
| **Acessibilidade internacional** | Interface em português, inglês, espanhol, alemão e francês. |
| **Privacidade por concepção** | Preferências armazenadas localmente, sem servidor ou analytics integrados. |

## Recursos em detalhes

### 1. Catálogo de 300 serviços

O catálogo acompanha a extensão no arquivo `services.json`. Cada registro possui identificador, nome, categoria, domínio e URL de destino. Na versão 1.5.0, os serviços estão distribuídos em 20 grupos:

| Categoria interna | Quantidade | Categoria interna | Quantidade |
|---|---:|---|---:|
| Inteligência artificial (`ai`) | 35 | Streaming (`streaming`) | 30 |
| ERP (`erp`) | 25 | Redes Meta (`social_meta`) | 20 |
| Escritório (`office`) | 20 | Desenvolvimento (`development`) | 18 |
| Produtividade (`productivity`) | 16 | Reuniões (`meetings`) | 15 |
| Google (`google`) | 12 | Redes sociais (`social`) | 12 |
| CRM (`crm`) | 12 | Microsoft (`microsoft`) | 10 |
| Nuvem (`cloud`) | 10 | Design (`design`) | 10 |
| Finanças (`finance`) | 10 | Compras (`shopping`) | 10 |
| Educação (`education`) | 10 | Desenvolvimento em nuvem (`cloud_dev`) | 10 |
| Marketing (`marketing`) | 8 | Viagens (`travel`) | 7 |

Os nomes exibidos e as categorias são traduzidos pela camada de internacionalização. O catálogo-base é fornecido com a extensão; os atalhos personalizados são armazenados separadamente nas preferências locais.

### 2. Pesquisa, filtros e descoberta

- Pesquise serviços pelo nome ou domínio.
- Combine a pesquisa com os filtros de categoria.
- Restrinja a visualização a favoritos, serviços recentes ou atalhos personalizados.
- Use os filtros de coleção para trabalhar por projeto, cliente, equipe ou contexto.
- A lista é atualizada conforme os critérios são alterados.

**Atalhos de pesquisa:** pressione `/` ou `Ctrl/⌘ + K` para focar a busca.

### 3. Favoritos e serviços recentes

Marque serviços importantes como favoritos e consulte os acessos recentes. A lista de recentes mantém até 12 identificadores. Esses dados são persistidos no armazenamento local do Chrome.

### 4. Coleções personalizadas

Crie coleções para agrupar serviços por projeto, função ou rotina — por exemplo, *Marketing*, *Desenvolvimento*, *Clientes* ou *Operação diária*.

É possível:

1. Criar uma coleção e atribuir um nome.
2. Filtrar o catálogo pela coleção selecionada.
3. Adicionar ou remover serviços no modo de edição de membros.
4. Renomear ou excluir uma coleção.
5. Abrir os serviços ativos da coleção em uma nova janela do Chrome, como abas.

A versão atual aceita até 100 coleções. Cada coleção mantém os identificadores dos serviços associados.

### 5. Atalhos personalizados

Adicione ferramentas internas, painéis de clientes ou serviços que não estejam no catálogo-base. Cada atalho permite configurar:

- Nome com até 60 caracteres.
- Endereço HTTPS (até 2.048 caracteres no campo de entrada).
- Monograma visual de até quatro caracteres.
- Cor personalizada para o cartão.

Os atalhos podem ser editados e removidos. O sistema valida o endereço, rejeita protocolos diferentes de HTTPS, URLs com usuário/senha embutidos e duplicações de endereço normalizado.

### 6. Organização visual

Adapte o painel à sua forma de trabalhar:

- **Tema escuro ou claro:** escolha a aparência mais confortável.
- **Grade confortável:** cartões em uma disposição ampla.
- **Compacto:** cartões menores para visualizar mais itens.
- **Lista:** uma coluna para leitura linear.
- **Reordenação:** mova atalhos para cima ou para baixo; a ordem escolhida fica salva no dispositivo.
- **Gerenciamento de visibilidade:** oculte atalhos que não fazem parte da rotina atual e reative-os quando necessário.

### 7. Comparação e abertura de janelas

O LogMe96 oferece três modos de abertura:

| Modo | Comportamento | Uso recomendado |
|---|---|---|
| **Comparar 2** | Abre dois serviços selecionados em duas janelas normais, posicionadas lado a lado. | Comparar painéis, referências ou ferramentas. |
| **2 contas** | Abre o mesmo serviço em uma janela normal e outra anônima. | Trabalhar com uma sessão normal e uma sessão anônima. |
| **Abrir 2–4 janelas** | Abre o mesmo endereço em duas, três ou quatro janelas normais, organizadas em duas colunas. | Visualizar o mesmo painel em diferentes janelas. |

**Limite importante sobre sessões:** janelas normais compartilham o mesmo perfil e os mesmos dados de sessão do Chrome. Todas as janelas anônimas abertas compartilham a mesma sessão anônima. Portanto, abrir quatro janelas não equivale a criar quatro contas independentes. O modo **2 contas** depende de o usuário habilitar a opção **Permitir no modo anônimo** nas configurações da extensão (`chrome://extensions`).

Para contas realmente isoladas, utilize perfis separados do Chrome ou navegadores diferentes. A extensão não inicia outro navegador de forma autônoma. Uma integração com aplicativos locais exigiria um componente auxiliar instalado e uma integração Native Messaging — não incluídos nesta distribuição.

### 8. Backup e restauração

Use **Exportar backup** para baixar um arquivo JSON com as preferências e configurações pessoais. Use **Importar backup** para restaurá-las em uma instalação compatível.

O backup contempla:

- Idioma da interface.
- Tema e layout.
- Favoritos e serviços recentes.
- Atalhos personalizados.
- Atalhos ocultos e ordem personalizada.
- Coleções, membros e coleção selecionada.

O catálogo-base de 300 serviços não é duplicado no backup. A importação valida o formato e a versão, limita o arquivo a **2 MB** e substitui as preferências atualmente salvas. Faça uma exportação antes de importar caso queira preservar o estado atual.

**Proteção de URLs:** durante a exportação, parâmetros de consulta e fragmentos com nomes comuns de credenciais, tokens e chaves são removidos. Isso não substitui boas práticas: não coloque segredos em URLs, especialmente no caminho do endereço.

## Experiência visual

A interface foi concebida como um painel de produtividade, não como uma simples lista de favoritos. A hierarquia visual conduz o usuário do contexto geral para a ação:

1. **Cabeçalho:** identidade LogMe96, seletor de idioma e contador de serviços.
2. **Barra de aparência:** tema e densidade de apresentação.
3. **Área de destaque:** mensagem principal e orientação de uso.
4. **Pesquisa e categorias:** descoberta rápida e refinamento do catálogo.
5. **Coleções:** organização de atalhos por contexto.
6. **Barra de ações:** favoritos, recentes, gerenciamento, comparação e janelas.
7. **Área de serviços:** cartões com ações de acesso e gerenciamento.
8. **Rodapé de privacidade:** lembrete de que as senhas devem ser gerenciadas pelo Chrome.

A interface utiliza CSS responsivo, com ajustes para telas menores. A apresentação dos cartões pode ser alternada entre grade, compacto e lista.

<!-- Sugestão para o mantenedor: adicione capturas reais em docs/images/ e substitua os exemplos abaixo por imagens do build publicado. -->

### Capturas de tela recomendadas

Para tornar o repositório ainda mais demonstrativo, inclua estas capturas reais da extensão:

| Arquivo sugerido | O que mostrar |
|---|---|
| `docs/images/dashboard-dark.png` | Painel completo no tema escuro, com busca e categorias. |
| `docs/images/dashboard-light.png` | O mesmo painel no tema claro. |
| `docs/images/collections.png` | Coleções e edição de membros. |
| `docs/images/custom-shortcut.png` | Formulário de criação de atalho personalizado. |
| `docs/images/window-modes.png` | Exemplo dos modos de abertura de janelas. |
| `docs/images/backup.png` | Ações de exportação e importação de backup. |

Não são incluídas capturas fictícias: as imagens devem ser obtidas da extensão em execução para representar fielmente a versão publicada.

## Instalação no Google Chrome

> A versão 1.5.0 deste pacote é distribuída para instalação manual. Ela **não está publicada na Chrome Web Store**.

1. Baixe o ZIP desta versão e extraia o conteúdo.
2. Abra `chrome://extensions` no Google Chrome.
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação**.
5. Selecione a pasta `LogMe96` extraída — a pasta que contém `manifest.json`.
6. Fixe o ícone LogMe96 na barra de extensões para facilitar o acesso.
7. Clique no ícone: o painel será aberto em uma nova aba.

### Atualizar uma instalação existente

1. Faça um backup pelo painel, se desejar preservar suas preferências.
2. Substitua os arquivos da pasta da extensão pelos arquivos da nova versão.
3. Volte a `chrome://extensions` e clique em **Recarregar** no cartão do LogMe96.

### Permitir o modo anônimo (opcional)

Para utilizar o modo **2 contas**:

1. Abra `chrome://extensions`.
2. Localize o LogMe96 e abra **Detalhes**.
3. Ative **Permitir no modo anônimo**.
4. Retorne ao painel e use o modo **2 contas**.

O Chrome controla essa permissão; ela não é ativada automaticamente pela extensão.

## Requisitos e compatibilidade

- Google Chrome com suporte a extensões Manifest V3.
- Permissão de armazenamento local (`storage`).
- Conexão com a internet para acessar os serviços de terceiros.
- Permissão de navegação anônima do Chrome, somente se o modo **2 contas** for utilizado.

O pacote declara apenas a permissão `storage`. Não declara permissões de acesso a todas as páginas, cookies, histórico de navegação ou gerenciamento de senhas.

## Arquitetura técnica

A extensão é implementada com tecnologias nativas da plataforma Chrome: HTML, CSS e JavaScript, sem dependência de servidor remoto ou etapa de build identificada no pacote.

```mermaid
flowchart TD
    U[Usuário] --> I[Ícone da extensão]
    I --> SW[Service Worker - Manifest V3]
    SW --> TAB[Nova aba dashboard.html]
    TAB --> UI[Interface HTML + CSS]
    UI --> JS[popup.js - lógica da aplicação]
    JS --> I18N[i18n.js - idiomas e categorias]
    JS --> CAT[services.json - catálogo base]
    JS <--> STORE[chrome.storage.local]
    JS --> API[Chrome APIs: tabs e windows]
    API --> WEB[Serviços online de terceiros]
```

### Componentes do pacote

| Arquivo | Responsabilidade |
|---|---|
| `manifest.json` | Identidade, versão, ícones, Manifest V3, permissões e service worker. |
| `service-worker.js` | Escuta o clique no ícone e abre `dashboard.html` em uma nova aba. |
| `dashboard.html` | Estrutura da interface do painel completo. |
| `dashboard.css` | Ajustes de layout e responsividade do painel. |
| `popup.js` | Inicialização, renderização, filtros, coleções, atalhos, janelas e backup. Apesar do nome histórico, é utilizado pelo painel completo. |
| `popup.css` | Estilos principais, componentes e temas da interface. |
| `i18n.js` | Traduções da interface e nomes de categorias em cinco idiomas. |
| `services.json` | Catálogo-base com 300 serviços. |
| `icons/` | Ícones PNG de 16, 32, 48 e 128 pixels. |

### Fluxo de inicialização

1. O painel aplica os textos do idioma inicial.
2. Carrega `services.json` por meio de `chrome.runtime.getURL()`.
3. Recupera as preferências com `chrome.storage.local.get()`.
4. Valida e normaliza atalhos personalizados, identificadores, coleções e ordem.
5. Aplica idioma, tema e layout.
6. Renderiza categorias, filtros e cartões.

### Modelo de dados do catálogo

Cada serviço-base utiliza a seguinte estrutura conceitual:

```json
{
  "id": "gmail",
  "name": "Gmail",
  "category": "google",
  "domain": "mail.google.com",
  "url": "https://mail.google.com"
}
```

Os atalhos personalizados acrescentam `custom: true`, `icon` e `color`, além dos campos de identificação, nome, categoria, domínio e URL.

### Persistência local

As preferências são armazenadas por meio de `chrome.storage.local`. Entre as chaves utilizadas estão `favorites`, `language`, `customServices`, `recent`, `disabledServices`, `uiPreferences`, `collections`, `serviceOrder` e `activeCollection`.

O catálogo oficial é carregado do arquivo distribuído com a extensão; não é necessário copiá-lo para o armazenamento local.

## Privacidade e segurança

A privacidade é uma característica estrutural do LogMe96:

- Não existe backend ou serviço de analytics integrado ao pacote.
- A extensão não lê, preenche, transmite ou armazena senhas.
- Não acessa cookies nem o conteúdo das páginas abertas nos serviços.
- Não implementa automação de login ou autenticação nos provedores.
- As preferências e os dados de organização ficam no armazenamento local do Chrome.
- Atalhos personalizados aceitam somente URLs HTTPS e rejeitam credenciais embutidas na URL.
- O backup remove parâmetros e fragmentos que correspondam a nomes comuns de segredos; ainda assim, o usuário deve evitar inserir credenciais em URLs.

O Gerenciador de senhas do Chrome continua sendo o local recomendado para guardar e preencher credenciais: [passwords.google.com](https://passwords.google.com/).

Consulte [Política de segurança e privacidade](docs/SECURITY.md) para os limites e recomendações operacionais.

## Desenvolvimento e validação

### Tecnologias

- HTML5 e CSS3.
- JavaScript.
- Chrome Extensions API — Manifest V3.
- `chrome.storage.local`, `chrome.action`, `chrome.tabs`, `chrome.windows` e verificação de acesso anônimo.
- JSON para o catálogo e para os arquivos de backup.

### Executar localmente

Não há etapa de compilação indicada nesta distribuição. Para desenvolver:

1. Clone ou baixe o repositório.
2. Abra `chrome://extensions`.
3. Ative o Modo do desenvolvedor.
4. Carregue a pasta que contém `manifest.json`.
5. Após alterar os arquivos, use **Recarregar** na página de extensões.
6. Abra o painel e valide o fluxo alterado.

### Verificações documentadas para a versão 1.5.0

A validação registrada para esta entrega incluiu:

- Sintaxe dos três scripts JavaScript.
- JSON válido no manifesto e no catálogo.
- 300 IDs únicos no catálogo.
- Oito grupos de categorias apresentados pela camada de internacionalização.
- Presença de traduções da interface em cinco idiomas.
- Correspondência entre seletores JavaScript e IDs HTML.
- Testes com APIs do Chrome simuladas para backup e importação, arquivo inválido, saneamento de URLs, edição de atalhos, membros de coleções, abertura de coleção, reordenação e criação de quatro janelas normais.

Essas verificações não substituem testes manuais no Chrome real. A autenticação em serviços de terceiros, a publicação na Chrome Web Store e testes completos com leitores de tela não fazem parte da validação declarada desta entrega.

## Limitações conhecidas

- O LogMe96 abre serviços de terceiros; nomes, URLs, interfaces e políticas de login desses serviços podem mudar independentemente da extensão.
- A autenticação é realizada pelo próprio serviço e pelo perfil do Chrome utilizado.
- Janelas normais do mesmo perfil compartilham cookies e sessões.
- Janelas anônimas abertas simultaneamente compartilham a mesma sessão anônima.
- A extensão não cria perfis de navegador nem inicia outros navegadores.
- Native Messaging não está implementado neste pacote.
- A versão ainda não foi publicada na Chrome Web Store.
- Testes de autenticação de terceiros e validação completa com tecnologias assistivas não foram realizados nesta entrega.

## Roteiro de evolução sugerido

As ideias abaixo são possibilidades de evolução, não funcionalidades já implementadas:

- Processo automatizado de atualização e validação do catálogo.
- Testes automatizados de interface em navegadores reais.
- Capturas de tela e demonstrações de fluxos para a documentação.
- Avaliação de integração opcional com Native Messaging para fluxos que necessitem de aplicativos externos.
- Preparação e revisão do pacote para eventual publicação na Chrome Web Store.

## Contribuição

Contribuições são bem-vindas. Para propor uma melhoria:

1. Abra uma *issue* descrevendo o problema ou a proposta.
2. Explique o comportamento esperado e, quando possível, inclua passos para reproduzir.
3. Para alterações visuais, inclua capturas reais antes/depois.
4. Para alterações no catálogo, preserve IDs únicos, URLs HTTPS e a estrutura dos registros.
5. Para alterações de interface, considere os cinco idiomas suportados.
6. Envie um *pull request* com escopo claro e uma descrição dos testes realizados.

## Documentação complementar

- [Guia do usuário](docs/USER_GUIDE.md)
- [Arquitetura e estrutura técnica](docs/ARCHITECTURE.md)
- [Privacidade e segurança](docs/SECURITY.md)
- [Histórico de alterações](CHANGELOG.md)

## Licença

A licença de distribuição não está declarada nos arquivos desta versão. Antes de reutilizar, modificar ou redistribuir o código, o mantenedor deve adicionar um arquivo `LICENSE` com os termos aplicáveis.

---

<div align="center">
  <strong>LogMe96 — seus serviços favoritos, organizados em um só lugar.</strong><br>
  <sub>Documentação referente ao pacote LogMe96 v1.5.0.</sub>
</div>
