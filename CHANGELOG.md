# Histórico de alterações

## [1.5.0] — 2026-11-22

### Recursos e experiência
- Catálogo integrado com 300 serviços.
- Painel completo aberto em uma nova aba do Chrome.
- Interface em inglês por padrão, com suporte a português, espanhol, alemão e francês.
- Pesquisa com `/` e `Ctrl/⌘ + K`.
- Filtros por categoria, favoritos, recentes, atalhos personalizados e coleções.
- Criação, edição e remoção de atalhos personalizados com nome, URL HTTPS, monograma e cor.
- Coleções personalizadas com edição de membros e abertura dos serviços como abas em uma nova janela.
- Reordenação e controle de visibilidade dos atalhos.
- Tema claro/escuro e layouts grade/compacto/lista.
- Comparação de dois serviços em janelas lado a lado.
- Abertura do mesmo serviço em duas a quatro janelas.
- Modo de abertura em janela normal e anônima, sujeito à permissão do Chrome.
- Exportação e importação de backup JSON local.

### Segurança e privacidade
- Permissão declarada limitada a `storage`.
- Validação de URLs HTTPS para atalhos personalizados.
- Rejeição de URLs personalizadas com credenciais embutidas.
- Validação de formato, versão, tamanho e estrutura do backup.
- Remoção de parâmetros e fragmentos com nomes comuns de credenciais durante a exportação.
- Nenhum armazenamento de senhas, backend ou analytics integrado.

### Validação registrada
- Verificação de sintaxe dos scripts JavaScript e validade dos JSON.
- Verificação dos 300 IDs únicos, categorias, idiomas e seletores da interface.
- Exercícios automatizados com APIs do Chrome simuladas para fluxos de backup, atalhos, coleções, ordenação e janelas.

### Limitações documentadas
- Não cria perfis de navegador nem sessões independentes arbitrárias.
- Não automatiza autenticação em serviços de terceiros.
- Não inclui integração Native Messaging.
- Não está publicada na Chrome Web Store.
