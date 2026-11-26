# Privacidade e segurança

## Escopo desta declaração

Este documento descreve o comportamento observável no pacote LogMe96 v1.5.0. Não constitui auditoria independente de segurança nem substitui a revisão do código e dos serviços de terceiros.

## Dados tratados pela extensão

O LogMe96 utiliza `chrome.storage.local` para guardar preferências e dados de organização, incluindo idioma, tema, layout, favoritos, serviços recentes, atalhos personalizados, visibilidade, ordem e coleções.

O catálogo-base de serviços está distribuído no arquivo `services.json`.

## O que a extensão não faz

O pacote não implementa:

- Armazenamento de senhas.
- Leitura ou preenchimento de credenciais.
- Acesso a cookies dos sites.
- Leitura do conteúdo das páginas de terceiros.
- Transmissão de dados para um backend próprio.
- Analytics ou telemetria integrados.
- Automação de login nos provedores.

A permissão declarada no manifesto é `storage`.

## URLs personalizadas

Os atalhos personalizados aceitam apenas endereços HTTPS. A validação rejeita URLs que incluam usuário ou senha embutidos. Ao exportar um backup, a extensão remove parâmetros de consulta com nomes comuns associados a senhas, tokens, segredos, credenciais, chaves e assinaturas, além de remover fragmentos que contenham nomes reconhecidos como sensíveis.

Esse filtro reduz a exposição acidental, mas não pode garantir que todo segredo possível seja identificado. Evite inserir informações confidenciais em qualquer parte de uma URL.

## Backups

O backup é um arquivo JSON local. Ele pode conter URLs de atalhos personalizados e dados de organização. Proteja o arquivo como qualquer outro dado pessoal ou operacional. A importação substitui as preferências salvas atuais após confirmação e validação.

## Autenticação de terceiros

O usuário autentica-se diretamente nos sites de destino. As sessões são controladas pelo perfil normal ou anônimo do Chrome. O LogMe96 não garante isolamento entre contas em janelas normais do mesmo perfil.

## Recomendações

- Use o Gerenciador de senhas do Chrome para credenciais.
- Não inclua senhas, tokens ou chaves nas URLs.
- Baixe a extensão somente de uma origem em que confie.
- Revise o código e as alterações antes de instalar versões modificadas.
- Proteja os backups exportados.
- Para sessões realmente independentes, use perfis separados do navegador.

## Reportar vulnerabilidade

Antes de publicar um endereço de contato de segurança, o mantenedor deve definir um canal oficial de recebimento e um prazo de resposta. Até que esse canal seja configurado, reporte problemas por uma issue privada ou pelo mecanismo de contato seguro disponível na hospedagem do repositório. Evite publicar detalhes exploráveis de uma vulnerabilidade ainda não corrigida.
