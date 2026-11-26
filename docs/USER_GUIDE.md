# Guia do usuário — LogMe96

Este guia apresenta os principais fluxos da extensão LogMe96 v1.5.0.

## 1. Abrir o painel

Depois de instalar a extensão, fixe o ícone LogMe96 na barra do Chrome. Clique nele para abrir o painel em uma nova aba.

## 2. Encontrar um serviço

1. Digite o nome ou domínio na caixa de pesquisa.
2. Se preferir, pressione `/` ou `Ctrl/⌘ + K` para focar a pesquisa.
3. Selecione uma categoria para reduzir os resultados.
4. Use os filtros **Favoritos**, **Recentes** ou **Personalizados** quando quiser restringir ainda mais a lista.
5. Clique no cartão ou na ação de abertura do serviço para acessar o site.

## 3. Favoritar e organizar

Marque os serviços usados com frequência como favoritos. Para alterar a ordem, ative **Reordenar** e use os controles de mover para cima ou para baixo. A ordem fica salva localmente.

Em **Gerenciar atalhos**, você pode controlar quais serviços aparecem no painel. Um atalho oculto não é apagado: pode ser reativado no modo de gerenciamento.

## 4. Criar um atalho personalizado

1. Clique em **Adicionar serviço**.
2. Informe um nome.
3. Informe uma URL que comece com `https://`.
4. Opcionalmente, escolha um monograma de até quatro caracteres e uma cor.
5. Salve o formulário.

Para editar um atalho, use a ação de edição do cartão. Para removê-lo, use a ação de exclusão correspondente.

**Dica de segurança:** não adicione senhas, tokens ou chaves em URLs. A extensão não é um cofre de credenciais.

## 5. Criar uma coleção

1. Na área **Coleções**, escolha **Nova coleção**.
2. Informe um nome com até 40 caracteres.
3. Selecione a coleção criada.
4. Ative **Editar membros**.
5. Use as ações dos cartões para adicionar ou remover serviços.
6. Ao terminar, encerre o modo de edição.

Para abrir a coleção, selecione-a e clique em **Abrir coleção**. Os serviços ativos serão abertos como abas em uma nova janela.

## 6. Comparar dois serviços

1. Ative **Comparar 2**.
2. Selecione dois serviços.
3. Confirme a abertura.

O Chrome abrirá duas janelas normais, posicionadas lado a lado quando as dimensões de tela permitirem.

## 7. Abrir o mesmo serviço em várias janelas

1. Ative **Abrir 2–4 janelas**.
2. Selecione um serviço.
3. Escolha duas, três ou quatro janelas.
4. Confirme a abertura.

As janelas são organizadas em duas colunas. Elas pertencem ao mesmo perfil normal do Chrome e compartilham a sessão de navegação.

## 8. Usar o modo 2 contas

O modo abre o mesmo serviço uma vez em uma janela normal e outra em uma janela anônima. Para funcionar, é necessário habilitar **Permitir no modo anônimo** em `chrome://extensions` > LogMe96 > Detalhes.

Isso não equivale a criar duas sessões anônimas: a janela normal usa a sessão do perfil e todas as janelas anônimas compartilham a sessão anônima.

## 9. Exportar e importar configurações

- **Exportar backup:** baixa um arquivo JSON com suas preferências, favoritos, atalhos personalizados, coleções, visibilidade e ordem.
- **Importar backup:** valida o arquivo e substitui as preferências salvas atuais.

O arquivo deve ter no máximo 2 MB e seguir o formato LogMe96. O catálogo-base não é incluído no backup. Recomenda-se exportar o estado atual antes de importar outro arquivo.

## 10. Personalizar a aparência e o idioma

No topo do painel, selecione:

- Tema **escuro** ou **claro**.
- Layout **grade**, **compacto** ou **lista**.
- Idioma **português**, **inglês**, **espanhol**, **alemão** ou **francês**.

As preferências ficam salvas localmente.

## Dúvidas frequentes

### O LogMe96 guarda minhas senhas?

Não. A extensão não lê, armazena, preenche ou transmite senhas. Utilize o Gerenciador de senhas do Chrome.

### Posso abrir quatro contas diferentes ao mesmo tempo?

Não apenas com quatro janelas normais. Elas compartilham o mesmo perfil e a mesma sessão. Para contas isoladas, use perfis diferentes do Chrome ou navegadores separados.

### O modo 2 contas abre duas sessões independentes?

Ele abre uma janela normal e uma anônima. A sessão anônima é separada da sessão normal, mas todas as janelas anônimas compartilham a mesma sessão anônima.

### O backup inclui os 300 serviços?

Não. O catálogo-base já acompanha o pacote. O backup contém apenas preferências e dados de organização do usuário.

### O LogMe96 funciona sem internet?

O painel e os dados locais podem carregar, mas os sites de terceiros precisam de conexão para serem acessados e utilizados.
