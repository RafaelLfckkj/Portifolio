# 🚀 Rafael Oliveira | Portfólio

Portfólio pessoal para apresentar minha trajetória, projetos e habilidades
como estudante de Ciência da Computação, com foco em desenvolvimento
Back-end/Full-Stack.

🌐 **Acesse:** [devrafael.com.br](https://www.devrafael.com.br)



![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## Sobre

Sou estudante de Ciência da Computação no UNASP e técnico em Informática
pela mesma instituição. Minha stack principal envolve Java, Spring Boot,
Next.js, TypeScript e SQL.

Este projeto reúne minha apresentação, formação, habilidades, certificados,
currículo e projetos. Também inclui um assistente de IA para ajudar
visitantes a conhecer minha trajetória.

## Preview

![Preview do Portfólio](./public/Projetos/ProjetoPortifolioPrint.png)

## Funcionalidades

- Interface em português e inglês, com preferência de idioma no navegador.
- Assistente integrado ao Gemini para responder sobre minha trajetória e projetos.
- Assistente acessível pelo botão flutuante e pelos cards de projetos.
- Layout responsivo e navegação por sidebar.
- Fundo animado com tsParticles e efeito de digitação com Typed.js.
- Busca de projetos por nome e filtros por categoria.
- Apresentação de habilidades e linha do tempo da formação.
- Visualização e download dos certificados disponíveis.
- Currículo em português e inglês.
- Calendário de contribuições do GitHub.
- Página de contato com redes sociais e formulário de mensagem.

## Tecnologias

| Categoria | Tecnologias |
|---|---|
| Interface | Next.js 16, React 19 e TypeScript |
| Estilização | Tailwind CSS |
| Inteligência Artificial | Gemini API e SDK `@google/genai` |
| Endpoint do assistente | Route Handler do Next.js, com execução no servidor |
| Ícones | Font Awesome e React Icons |
| Animações | tsParticles, Typed.js e AOS |
| Integrações | React GitHub Calendar |
| Hospedagem | Vercel |

## Assistente de IA

A interface envia a pergunta para `POST /api/chat`.
O servidor combina a mensagem com a base de informações do portfólio
e consulta o Gemini.

A chave da API é lida no servidor e não deve ser exposta no código do navegador.

Arquivos principais:

| Arquivo | Responsabilidade |
|---|---|
| `src/app/components/AIAssistantPopup.tsx` | Interface, envio de perguntas e estados de resposta |
| `src/app/api/chat/route.ts` | Validação e integração com o Gemini |
| `src/lib/assistant-context.ts` | Base de informações e instruções do assistente |

A interface atual envia cada pergunta de forma independente e exibe
a última pergunta e sua resposta. O projeto não implementa persistência
de conversas em banco de dados.

### Limites e disponibilidade

- Perguntas recebidas pela API são limitadas a 800 caracteres.
- O tamanho das respostas é limitado na configuração do modelo.
- O Firewall da Vercel foi configurado para limitar `/api/chat`
  a 5 requisições por IP em cada janela fixa de 60 segundos.
- Os contadores desse limite são regionais.
- Essa regra é uma configuração da Vercel e não é aplicada pelo
  servidor de desenvolvimento local.
- As cotas do Gemini são compartilhadas pelo projeto da API.
  O limite por IP não representa um teto global de uso ou de gastos.
- O assistente pode apresentar erros ou ficar temporariamente indisponível.
- As mensagens são enviadas ao Google. Evite compartilhar dados sensíveis.

A base de informações é mantida manualmente. Novos projetos, alterações
na trajetória e mudanças de domínio precisam ser refletidos em
`src/lib/assistant-context.ts`.

## Rodando localmente

Com Node.js e npm instalados:

```bash
git clone https://github.com/RafaelLfckkj/Portifolio.git
cd Portifolio
npm ci
```

Para utilizar o assistente, crie `.env.local` na raiz do projeto:

```env
GEMINI_API_KEY=SUA_CHAVE_DO_GOOGLE_AI_STUDIO
ASSISTANT_ENABLED=true
```

Use sua chave real somente no arquivo local ou nas variáveis do servidor.
Não envie `.env.local` ao GitHub.

Inicie o projeto:

```bash
npm run dev
```

Abra http://localhost:3000.

O restante do portfólio pode ser explorado sem configurar o Gemini;
nesse caso, o assistente ficará indisponível.

## Comandos

| Comando | Função |
|---|---|
| `npm run dev` | Inicia o desenvolvimento local |
| `npm run build` | Gera o build de produção |
| `npm run start` | Executa o build de produção localmente |
| `npm run lint` | Executa a análise estática com ESLint |

## Deploy na Vercel

Cadastre estas variáveis nos ambientes em que o assistente será utilizado:

| Variável | Valor |
|---|---|
| `GEMINI_API_KEY` | Chave da Gemini API |
| `ASSISTANT_ENABLED` | `true` |

Em Preview e Production, o endpoint exige `ASSISTANT_ENABLED=true`.
O ambiente de desenvolvimento permite os testes locais sem essa flag.

Alterações nas variáveis precisam ser utilizadas por um novo deployment.
A regra de limite de uso é configurada separadamente no Firewall da Vercel.

Fluxo utilizado neste projeto:

- Alterações em branches de desenvolvimento geram Previews.
- A versão pública é atualizada pelo deploy da branch `main`.
- O domínio próprio é configurado no projeto da Vercel.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `src/app/page.tsx` | Página inicial |
| `src/app/sobre/` | Formação, habilidades e certificados |
| `src/app/projetos/` | Catálogo, busca e filtros de projetos |
| `src/app/contato/` | Página de contato |
| `src/app/components/` | Componentes reutilizáveis |
| `src/app/api/chat/` | Endpoint do assistente |
| `src/lib/assistant-context.ts` | Informações utilizadas pela IA |
| `public/Certificados/` | Arquivos dos certificados |
| `public/Curriculos/` | Currículos em português e inglês |
| `public/Projetos/` | Imagens dos projetos |

## Próximas melhorias

- [ ] Aprimorar o acompanhamento de uso e disponibilidade da IA.
- [ ] Facilitar a atualização da base de informações dos projetos.
- [ ] Continuar as melhorias de acessibilidade, performance e SEO.
- [ ] Expandir os testes de navegação em diferentes dispositivos.

## Contato

- [LinkedIn](https://www.linkedin.com/in/rafaellfckkj/)
- [GitHub](https://github.com/RafaelLfckkj)
- [Instagram](https://www.instagram.com/rafaellfckkj/)
- [WhatsApp](https://wa.me/5511948751574)

⭐ Se o projeto foi útil ou interessante, uma estrela no repositório é bem-vinda!