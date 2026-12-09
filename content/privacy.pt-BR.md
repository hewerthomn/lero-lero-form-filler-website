# Política de Privacidade — Lero Lero – Form Filler

Última atualização: 7 de dezembro de 2026

Esta política se aplica ao **Lero Lero – Form Filler**, versão 2.2.0 e posteriores. Todos os recursos estão disponíveis sem conta ou pagamento.

## Resumo

O Lero Lero prioriza o processamento local no preenchimento de formulários. Conteúdo de formulários, valores gerados, profiles, templates, valores fixos e registros temporários de inspeção da página não são enviados ao desenvolvedor.

A extensão também oferece provedores opcionais de IA **BYOK (Bring Your Own Key)**. As credenciais são armazenadas no armazenamento privado local da extensão e não são enviadas ao desenvolvedor. Requisições remotas de IA seguem diretamente ao provedor escolhido e habilitado pelo usuário. O Lero Lero não envia formulários automaticamente para IA: uma requisição ocorre apenas após configurar um provedor e acionar um recurso de IA.

## Dados tratados pela extensão

### Metadados de sites e formulários

Após o usuário acionar a extensão na página, ela pode ler metadados necessários para detectar e preencher campos, incluindo tipo, rótulo, `name`, `id`, placeholder, autocomplete, rótulos de acessibilidade, seletores, restrições de validação, opções de seleção e valores de radio/checkbox.

O editor visual de profiles intencionalmente **não** captura o valor textual atual de inputs de texto ou textareas em seu registro de inspeção. Metadados não textuais, como opções de seleção e valores de radio, podem ser incluídos porque são necessários para configurar e visualizar regras de preenchimento.

Esses metadados permanecem locais, exceto quando incluídos em uma requisição de IA explicitamente acionada.

### URL da página atual

Após o acionamento da extensão, a URL atual é utilizada localmente para identificar o profile aplicável e criar regras de correspondência. A extensão não solicita acesso ao histórico do Chrome, não mantém um banco de histórico de navegação e não envia URLs de páginas ao desenvolvedor.

### Configurações, profiles, templates e valores fixos

Configurações e profiles são armazenados em `chrome.storage.local`. Profiles podem conter regras de URL, seletores CSS, geradores, templates, dependências e valores fixos fornecidos pelo usuário.

O usuário pode inserir informações pessoais em valores fixos ou templates. Esses valores permanecem no armazenamento local da extensão, exceto se o usuário incluir explicitamente essas informações em uma requisição de IA ou enviar o formulário preenchido ao site utilizado.

### Credenciais e configuração de IA BYOK

A extensão pode se conectar a:

- Ollama local em `127.0.0.1:11434` ou `localhost:11434`;
- Google Gemini;
- API HTTPS escolhida pelo usuário que implemente o contrato compatível com OpenAI para `/models` e `/chat/completions`.

Chaves de API remotas são armazenadas separadamente de profiles e configurações em IndexedDB da origem da extensão. O SecretRepository criptografa os segredos localmente com AES-256-GCM e uma chave Web Crypto não extraível gerada para a origem da extensão. Segredos não são incluídos em exportações de profiles ou configurações, descritores de provedores expostos a scripts da página ou logs.

Configurações não secretas, como modelo, estado de habilitação e URL base compatível com OpenAI, podem ser armazenadas localmente em `chrome.storage.local`.

### Conteúdo de requisições de IA

A extensão não envia dados de formulários a um provedor de IA apenas porque ele está configurado. Ao acionar explicitamente uma ação assistida por IA, a extensão pode enviar o prompt e o contexto mínimo de campos/formulário necessário para a ação diretamente ao provedor selecionado. Para o preenchimento guiado, esses metadados limitados podem incluir rótulo, tipo semântico e de controle, idioma/estilo do texto, restrições de validação e orientações de formato derivadas de `pattern` ou placeholder HTML. Placeholders estruturados são reduzidos a máscaras de formato quando possível; orientações em linguagem natural são tratadas como metadados não confiáveis e limitados.

Para **Gemini e provedores remotos compatíveis com OpenAI**, esse conteúdo sai do navegador e é tratado pelo provedor conforme seus próprios termos e política de privacidade. O desenvolvedor não opera um proxy e não recebe prompts, respostas ou chaves de API.

Para **Ollama**, requisições são enviadas apenas ao endpoint local explicitamente habilitado. Não há fallback para a internet.

### Estado temporário do editor e preenchimento guiado

O seletor visual e editor de profiles podem manter registros temporários de inspeção em `chrome.storage.session`, incluindo metadados de campos e identificadores de aba/janela necessários para voltar ao campo ou destacá-lo. O preenchimento guiado mantém valores atuais dos formulários apenas no estado transitório de página/execução necessário à interação. Por padrão, esses valores não são capturados de modo persistente.

### Valores gerados

Nomes, endereços, identificadores, textos, datas, e-mails e outros valores fictícios são gerados localmente, exceto quando o usuário escolhe explicitamente uma ação de geração por IA. Valores inseridos em páginas não são enviados ao desenvolvedor nem persistidos pela extensão apenas por terem sido gerados ou preenchidos.

## Como os dados são utilizados

Dados de sites e formulários são utilizados exclusivamente para as funcionalidades de preenchimento declaradas: detectar campos, gerar dados fictícios adequados, aplicar regras e templates, identificar profiles locais, visualizar/destacar regras, realizar preenchimento guiado e oferecer assistência opcional por IA iniciada pelo usuário.

Credenciais BYOK são usadas apenas para autenticar requisições diretas ao provedor selecionado. O conteúdo da requisição de IA é usado apenas para atender à ação específica acionada.

O Lero Lero não usa dados tratados para publicidade, criação de perfis comportamentais, avaliação de crédito, marketing não relacionado ou analytics comportamental.

## Compartilhamento e transferência

O Lero Lero não vende, aluga ou transfere dados tratados a anunciantes ou corretores de dados.

Quando o usuário aciona explicitamente uma ação de IA remota, o conteúdo da requisição segue diretamente ao provedor terceiro selecionado para **funcionalidade do aplicativo**. Chaves de API são enviadas apenas ao provedor correspondente e nunca ao desenvolvedor.

## Retenção e exclusão

Ao atualizar de versões anteriores, a extensão remove apenas os registros locais obsoletos de licença e instalação. Configurações, profiles e credenciais de provedores existentes são preservados. Registros históricos de contas/pagamentos no servidor estão sujeitos a obrigações distintas de retenção e exclusão; entre em contato com o suporte para questões relacionadas a esses registros.

- Configurações e profiles permanecem no armazenamento local até o usuário alterá-los/removê-los, limpar os dados da extensão ou desinstalá-la.
- Dados temporários do editor/sessão ficam no estado de sessão/execução e podem ser limpos ao encerrar o fluxo/sessão.
- Chaves de API permanecem no armazenamento local criptografado até o usuário remover a chave, limpar os dados da extensão ou desinstalá-la.
- Valores gerados não são retidos apenas por terem sido inseridos em uma página.
- Arquivos JSON de configuração são criados apenas quando o usuário solicita a exportação. Credenciais de provedores de IA são excluídas das exportações.

Provedores de IA terceiros podem reter ou tratar requisições conforme suas configurações, termos e políticas. Revise o provedor escolhido, especialmente antes de enviar informações sensíveis.

## Permissões

A extensão solicita:

- `storage` — configurações locais, profiles e configuração de provedores;
- `contextMenus` — ação explícita de preencher o campo selecionado pelo menu de contexto;
- `activeTab` — acesso temporário à aba atual após acionamento explícito, em vez de acesso permanente a sites;
- `scripting` — injeção dos scripts de preenchimento empacotados na extensão na aba temporariamente autorizada.

Não há permissões obrigatórias de acesso a hosts.

O acesso de rede para IA é opcional e solicitado apenas quando o usuário habilita um provedor:

- Origens locais do Ollama são declaradas em `optional_host_permissions`; o Chrome solicita apenas a origem local escolhida;
- Gemini usa a permissão de host opcional `https://generativelanguage.googleapis.com/*`;
- O recurso genérico compatível com OpenAI declara um padrão HTTPS opcional para permitir a escolha do provedor, mas em tempo de execução solicita apenas a **origem exata selecionada** (por exemplo, `https://api.example.com/*`) após a habilitação explícita.

O acesso opcional de hosts para IA não é usado para obter acesso permanente de navegação a sites. O acesso normal a páginas/formulários continua usando `activeTab` após uma ação do usuário.

A extensão não solicita as permissões `history`, `cookies`, `downloads`, `identity` ou `tabs` ampla para esses fluxos.

## Segurança e código remoto

A extensão usa Manifest V3, não utiliza código executável hospedado remotamente nem `eval` ou `new Function`. Scripts injetados via `chrome.scripting` são empacotados na extensão. Respostas de IA são tratadas como dados, não como código executável.

Segredos dos provedores permanecem em contextos confiáveis da extensão. Módulos e credenciais de IA não são injetados em contextos de execução das páginas.

## Uso limitado da Chrome Web Store

O Lero Lero – Form Filler usa informações obtidas por meio dos recursos de extensão do Chrome apenas para oferecer ou aprimorar sua finalidade única declarada e funcionalidades de preenchimento voltadas ao usuário, incluindo assistência por IA explicitamente acionada. Seu uso de informações está em conformidade com a **Política de Dados do Usuário da Chrome Web Store, incluindo os requisitos de Uso Limitado**.

## Contato

Para questões sobre esta política, utilize o canal de suporte/contato publicado na página do Lero Lero – Form Filler na Chrome Web Store.
