<div align="center">

# Guilherme dos Santos · Portfólio

**Engenheiro de software · Backend Java · Engenharia de produto · IA aplicada**

Portfólio pessoal escrito em HTML, CSS e JavaScript puros, sem framework e sem etapa de build.<br/>
Os projetos são apresentados como estudos de caso de engenharia.

[![Acessar o portfólio](https://img.shields.io/badge/acessar_o_portf%C3%B3lio-3d7dff?style=for-the-badge&logo=googlechrome&logoColor=white)](https://guilhermedosantoss.github.io/Portfolio/)
[![Estudo de caso](https://img.shields.io/badge/estudo_de_caso-9463ff?style=for-the-badge&logo=readthedocs&logoColor=white)](https://guilhermedosantoss.github.io/Portfolio/pedacinhos-de-maria.html)
[![LinkedIn](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/guilhermedevjava/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES2020-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Sem dependências JS](https://img.shields.io/badge/depend%C3%AAncias_JS-zero-22dcff?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

<br/>

<img src="docs/screenshots/home-hero.webp" alt="Seção inicial do portfólio: título product engineer, cartão de código e rede de partículas ao fundo" width="100%" />

</div>

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Preview](#preview)
- [Projetos em destaque](#projetos-em-destaque)
- [Funcionalidades](#funcionalidades)
- [Design e experiência](#design-e-experiência)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Performance e boas práticas](#performance-e-boas-práticas)
- [Execução local](#execução-local)
- [Autor](#autor)

---

## Sobre o projeto

O site reúne trajetória, competências e projetos para recrutadores, tech leads e engineering managers. A proposta é mostrar o raciocínio de engenharia por trás de cada entrega, e não só a lista de tecnologias: o problema de negócio, a solução, as decisões de arquitetura e as evidências de qualidade.

Ele tem duas páginas:

| Página | Conteúdo |
|---|---|
| [`index.html`](index.html) | Apresentação, sobre, trajetória, stack, projetos e contato |
| [`pedacinhos-de-maria.html`](pedacinhos-de-maria.html) | Estudo de caso completo do sistema Pedacinhos de Maria, com vídeo demonstrativo e diagramas de arquitetura |

**Acesse:** <https://guilhermedosantoss.github.io/Portfolio/>

---

## Preview

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home-sobre.webp" alt="Seção sobre, com retrato e texto de apresentação" /></td>
    <td width="50%"><img src="docs/screenshots/home-stack.webp" alt="Seção de tecnologias organizada por categoria" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Sobre</sub></td>
    <td align="center"><sub>Tecnologias e práticas</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/home-projetos.webp" alt="Card do projeto Pedacinhos de Maria na home, com vídeo e indicadores" /></td>
    <td width="50%"><img src="docs/screenshots/home-contato.webp" alt="Seção de contato com WhatsApp, e-mail, LinkedIn e GitHub" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Projeto em destaque</sub></td>
    <td align="center"><sub>Contato</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/mobile.webp" alt="Versão mobile: seção inicial, card do projeto e estudo de caso" width="760" />
  <br/><sub>Experiência mobile: layout, navegação e tipografia próprios para telas pequenas</sub>
</p>

---

## Projetos em destaque

### 01 · Restaurante Pedacinhos de Maria

Sistema de pedidos e operação para um restaurante familiar real. O cliente monta o pedido pelo celular, sem login, e ele aparece na tela da cozinha no mesmo instante. Um backend Java 21 em monólito modular atende quatro frontends, com tempo real via WebSocket/STOMP e pagamento no balcão ou PIX Copia e Cola.

O projeto tem uma **página dedicada de estudo de caso** e um **vídeo demonstrativo** integrado ao portfólio.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/estudo-de-caso-hero.webp" alt="Topo do estudo de caso com indicadores do projeto" /></td>
    <td width="50%"><img src="docs/screenshots/video-modal.webp" alt="Vídeo demonstrativo aberto em modal, com o celular do cliente e o quadro da cozinha" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Estudo de caso</sub></td>
    <td align="center"><sub>Vídeo demonstrativo em modal</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/estudo-de-caso-arquitetura.webp" alt="Diagrama de arquitetura geral: frontends, backend, MongoDB Atlas, OpenPix, Meta e pipeline AWS" /></td>
    <td width="50%"><img src="docs/screenshots/estudo-de-caso-testes.webp" alt="Seção de testes com a contagem por suíte" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Diagramas de arquitetura</sub></td>
    <td align="center"><sub>Qualidade e testes</sub></td>
  </tr>
</table>

O estudo de caso tem onze seções. Os principais conteúdos:

1. **Demonstração:** vídeo de 3 minutos, legendado, com capítulos clicáveis que abrem o vídeo no ponto indicado.
2. **Problema de negócio e solução:** com o comparativo entre pagamento no balcão e online.
3. **As quatro interfaces:** Landing Page, Customer App, Kitchen Dashboard e Admin, com capturas reais.
4. **Arquitetura em cinco diagramas, organizados em abas:** visão geral, módulos do backend, pedido e tempo real, fluxo do PIX e máquinas de estado.
5. **Stack, infraestrutura e esteira de CI/CD.**
6. **Segurança e confiabilidade:** cada ameaça com a proteção correspondente e o comportamento em falhas.
7. **Testes:** os números do CI registrados no README do projeto, com link para o commit e a execução.
8. **Decisões, trade-offs e desafios técnicos.**
9. **Estado atual:** o que está em produção, o que está implementado e testado, e o que aguarda homologação.

[Ver estudo de caso](https://guilhermedosantoss.github.io/Portfolio/pedacinhos-de-maria.html) · [Repositório](https://github.com/GuilhermeDoSantoss/pedacinhos-de-maria) · [Sistema publicado](https://pedacinhos-de-maria.onrender.com/)

### 02 · Simulador de PIX

Simulador de pagamentos instantâneos em Java e Spring Boot: autenticação JWT, idempotência com Redis, processamento assíncrono com Kafka, detecção de fraude comportamental e PostgreSQL.

[Repositório](https://github.com/GuilhermeDoSantoss/pix-simulator)

### 03 · Portfólio · Personal Trainer Gabriel Venancio

Site profissional para um personal trainer, com serviços, trajetória e canais de contato. Desenvolvido como freelance, em HTML, CSS e JavaScript.

[Repositório](https://github.com/GuilhermeDoSantoss/portfolio.cliente.gabvenancio) · [Site](https://personal-gabriel.vercel.app/)

### 04 · Inside Football · Agente Esportivo

Site institucional para um agente de futebol, com elenco de atletas, serviços e contato. Desenvolvido como freelance, em HTML, CSS e JavaScript.

[Repositório](https://github.com/GuilhermeDoSantoss/cliente.daniel) · [Site](https://insidefootbal.netlify.app/)

---

## Funcionalidades

### Animações

| Recurso | Implementação |
|---|---|
| Preloader | Encerrado no evento `load`, com teto de 1,5 s, sem espera artificial |
| Entrada do hero | Revelação letra a letra do título e texto rotativo com efeito de digitação |
| Rede de partículas | Canvas com conexões entre pontos que reagem ao cursor |
| Revelação na rolagem | Palavras, blocos e cards entram em sequência (*stagger*) via `IntersectionObserver` |
| Parallax | Camadas do hero com profundidade vinculada à rolagem |
| Contadores | Animados apenas para números reais, formatados em pt-BR |
| Linha do tempo | Trilha da trajetória preenchida conforme a rolagem |
| Diagramas | Pacotes animados percorrendo as conexões da arquitetura |

### Interatividade

- **Cards e botões:** spotlight e borda iluminada que seguem o cursor, *tilt* 3D nos cards e botões magnéticos.
- **Cursor:** brilho discreto acompanhando o ponteiro.
- **Navegação:** navbar flutuante com indicador da seção ativa, barra de progresso de leitura e menu mobile animado.
- **Vídeo:** player em modal com controles, volume, tela cheia e capítulos. Fecha com Esc, com o botão ou com clique fora.
- **Estudo de caso:** abas acessíveis por teclado nos diagramas, índice lateral com a seção atual destacada e blocos expansíveis para detalhes técnicos.
- **Contato:** botão flutuante de WhatsApp.

### Responsividade

O layout foi validado em cinco resoluções: 390 × 844, 820 × 1180, 1366 × 768, 1440 × 900 e 2560 × 1080. No mobile a composição é própria, não uma redução do desktop. Os efeitos de cursor ficam restritos a dispositivos com ponteiro fino.

---

## Design e experiência

**Identidade visual.** Fundo escuro profundo com azul elétrico, roxo e ciano, gradientes animados nos destaques, glassmorphism em pontos específicos (navegação, cartão de código, selos e modal), e grade técnica discreta ao fundo.

**Tipografia.**

| Fonte | Uso |
|---|---|
| Space Grotesk | Títulos e números |
| Inter | Texto corrido |
| JetBrains Mono | Rótulos, tags e informações técnicas |

**Design system.** Tokens em CSS Custom Properties (cores, gradientes, raios, sombras, curvas de easing e durações) e componentes reutilizados nas duas páginas: `card`, `pill`, `chip`, `btn`, `metrics`, `video`.

**Acessibilidade.**

- **Estrutura:** HTML semântico, hierarquia de títulos e link "pular para o conteúdo".
- **Teclado:** estados de `:focus-visible`, abas com setas, Home e End, e foco devolvido ao poster quando o modal é fechado com Esc ou pelo botão.
- **Leitores de tela:** atributos ARIA e textos alternativos em todas as imagens.
- **Movimento reduzido:** `prefers-reduced-motion` desativa as animações sem esconder conteúdo.
- **Sem JavaScript:** a página continua legível, os diagramas ficam abertos e o vídeo vira link direto.

**SEO.** Meta description, Open Graph, URL canônica e dados estruturados `Person` em JSON-LD.

---

## Tecnologias

| Camada | Tecnologia | Finalidade |
|---|---|---|
| Estrutura | HTML5 | Marcação semântica das duas páginas |
| Estilo | CSS3 | Custom Properties, Grid, Flexbox, `clamp()`, keyframes |
| Comportamento | JavaScript (ES2020+) | Animações e interações, sem bibliotecas |
| APIs do navegador | `IntersectionObserver`, `requestAnimationFrame`, Canvas 2D, `<dialog>` | Revelação, rolagem, partículas e modal |
| Fontes | Google Fonts | Space Grotesk, Inter e JetBrains Mono |
| Ícones | Font Awesome 6 e Devicon (via CDN) | Ícones de interface e logos de tecnologias |
| Mídia | MP4 (H.264) e WebP | Vídeo demonstrativo, poster e capturas |
| Hospedagem | GitHub Pages | Publicação estática |

Nenhuma biblioteca de animação foi adicionada (GSAP, Three.js, Lenis e afins): os efeitos usam APIs nativas, o que mantém o site leve e sem etapa de build.

---

## Estrutura do projeto

```text
Portfolio/
├── index.html                  # página principal
├── pedacinhos-de-maria.html    # estudo de caso do Pedacinhos de Maria
├── styles.css                  # design system e estilos compartilhados
├── case-study.css              # layout e diagramas exclusivos do estudo de caso
├── script.js                   # animações e interações das duas páginas
├── img/
│   └── eu.jpeg                 # retrato
├── assets/
│   └── pedacinhos/
│       ├── demo.mp4            # vídeo demonstrativo (H.264, 1080p, fast start)
│       ├── poster.webp         # quadro do próprio vídeo usado como capa
│       └── tela-*.webp         # capturas das quatro aplicações
└── docs/
    └── screenshots/            # imagens usadas neste README
```

| Arquivo | Responsabilidade |
|---|---|
| `styles.css` | Tokens, reset, tipografia, componentes e seções da home. Também traz o player de vídeo e as métricas, compartilhados com o estudo de caso |
| `case-study.css` | Índice lateral, abas, diagramas, fluxos, máquinas de estado e tabelas do estudo de caso |
| `script.js` | Um único IIFE com funções `init*` de responsabilidade única. Cada uma tolera a ausência dos próprios elementos, então o mesmo arquivo atende as duas páginas |

---

## Performance e boas práticas

- **Rolagem:** um único listener de scroll, passivo e despachado via `requestAnimationFrame`.
- **Animações:** baseadas apenas em `transform` e `opacity`, para evitar layout e repintura desnecessários.
- **Partículas:** quantidade limitada pelo tamanho da tela e pausada quando o hero sai da tela ou a aba fica em segundo plano.
- **Modo leve:** em hardware limitado (2 núcleos ou 2 GB de memória, ou menos), menos partículas e nenhum efeito contínuo de cursor.
- **Vídeo sob demanda:** o MP4 só é solicitado quando o visitante clica em reproduzir; nenhum byte é baixado no carregamento.
- **Imagens:** formato WebP, com `loading="lazy"`, `decoding="async"` e dimensões explícitas para evitar deslocamento de layout.
- **Fontes e ícones:** `font-display: swap`, `preconnect` e Font Awesome carregado de forma assíncrona.
- **Cache:** versionamento dos assets (`?v=`) para que visitantes recorrentes recebam a versão mais recente.
- **Robustez:** o conteúdo nunca depende do JavaScript para aparecer; uma salvaguarda reexibe a página se o script não iniciar.

### Validação

Durante o desenvolvimento, as duas páginas foram verificadas com Playwright (Chromium) em servidor local, nas cinco resoluções acima. Foram conferidos:

- erros de console e recursos quebrados;
- rolagem horizontal indevida;
- navegação e menu mobile;
- vídeo, modal e capítulos;
- abas por teclado;
- `prefers-reduced-motion` e funcionamento sem JavaScript.

O repositório não inclui uma suíte de testes automatizados.

---

## Execução local

Não há dependências nem build. Basta servir a pasta por HTTP:

```bash
git clone https://github.com/GuilhermeDoSantoss/Portfolio.git
```

```bash
cd Portfolio
```

```bash
npx serve .
```

Depois acesse o endereço exibido no terminal (por padrão, `http://localhost:3000`).

Sem Node.js, `python3 -m http.server 8000` também serve o site. Esse servidor não aceita requisições parciais, então o vídeo toca, mas não permite avançar pela barra nem pelos capítulos. Evite abrir o `index.html` direto no navegador.

---

## Autor

<table>
  <tr>
    <td>
      <strong>Guilherme dos Santos</strong><br/>
      Engenheiro de software · Product Engineer e AI Software Engineer Java na bnw.ad<br/>
      Rio de Janeiro, Brasil
    </td>
  </tr>
</table>

[![Portfólio](https://img.shields.io/badge/portf%C3%B3lio-3d7dff?style=flat-square&logo=googlechrome&logoColor=white)](https://guilhermedosantoss.github.io/Portfolio/)
[![LinkedIn](https://img.shields.io/badge/linkedin-guilhermedevjava-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/guilhermedevjava/)
[![GitHub](https://img.shields.io/badge/github-GuilhermeDoSantoss-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/GuilhermeDoSantoss)
[![E-mail](https://img.shields.io/badge/e--mail-guilherme.devsoft%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:guilherme.devsoft@gmail.com)
[![WhatsApp](https://img.shields.io/badge/whatsapp-conversar-25D366?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/5521990459497)

<sub>© 2026 Guilherme dos Santos</sub>
