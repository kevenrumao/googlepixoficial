# Google Maps PIX - Funil de Renda Extra

## 📋 Descrição

Funil completo de oferta de renda extra do Google Maps, onde pessoas podem classificar e avaliar estabelecimentos comerciais e ganhar dinheiro por isso. O projeto utiliza a identidade visual oficial do Google.

## ✨ Funcionalidades

### 1. **Tela de Apresentação da Oferta**
- Logo do Google Maps em SVG
- Apresentação dos benefícios (R$ 30 a R$ 55 por avaliação)
- Cards informativos sobre o processo
- Preview de ganhos (até R$ 550,00)
- Call-to-action para começar

### 2. **Sistema de Avaliação Gamificado com Geolocalização**
- **📍 3 Modos de Operação:**
  1. **Google Places API** (recomendado) - Estabelecimentos 100% reais com fotos
  2. **Fallback Realista** (padrão) - Nomes conhecidos (Drogasil, Extra, C&A, etc)
  3. **Fallback Simples** - Estabelecimentos fictícios
- Usa Geolocation API do navegador
- Raio de busca: 1.500 metros
- Categorias: Restaurantes, cafés, farmácias, lojas, academias, etc.
- 10 estabelecimentos diferentes para avaliar
- Sistema de classificação com estrelas (1-5)
- Campo opcional para comentários
- Barra de progresso visual
- **🎮 Animação gamificada ao ganhar:**
  - Confetes coloridos (50 partículas)
  - Som de "cash" gerado via Web Audio API
  - Popup animado mostrando o valor ganho
  - Vibração no mobile
  - Contador de ganhos com animação
- Valores aleatórios entre R$ 30 e R$ 55 por avaliação
- Total acumulado entre R$ 300 e R$ 550

### 3. **Tela de Saldo**
- Exibição do saldo total acumulado
- Animação de sucesso (checkmark)
- Resumo dos ganhos
- Botão para visualizar depoimentos

### 4. **Mini VSL com Depoimentos**
- Vídeo de depoimento simulado
- Cards com depoimentos reais de usuários
- Estatísticas de ganhos
- Prova social

### 5. **Formulário de Saque PIX com Taxa de Participação**
- Breakdown detalhado de valores:
  - Ganhos brutos das avaliações
  - Taxa de participação (R$ 39,90)
  - Valor líquido a receber
- **Copy persuasiva com gatilhos mentais:**
  - Investimento único de participação
  - ROI imediato (já ganhou mais que a taxa)
  - Acesso vitalício ao programa
  - Lista de benefícios da taxa
  - Urgência com vagas limitadas
  - Contador de vagas decrescente
  - Prova social (2.847 pessoas sacaram hoje)
- Formulário completo para dados PIX
- Validação de CPF com formatação automática
- Badges de segurança e urgência

### 6. **Tela de Processamento**
- Animação de loading
- Etapas do processamento
- Confirmação final de transferência

## 🎨 Identidade Visual

O projeto segue fielmente a identidade visual do Google:

- **Cores Oficiais:**
  - Azul: `#4285F4`
  - Vermelho: `#EA4335`
  - Amarelo: `#FBBC04`
  - Verde: `#34A853`

- **Tipografia:**
  - Fonte: Roboto (família completa)
  - Pesos: 300, 400, 500, 700

- **Componentes:**
  - Logo SVG oficial do Google
  - Sombras e elevações seguindo Material Design
  - Border-radius e espaçamentos consistentes
  - Animações suaves e modernas

## 📱 Responsividade

O design é totalmente responsivo e se adapta a:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🚀 Como Usar

1. Abra o arquivo `index.html` em qualquer navegador moderno
2. Navegue pelo funil clicando nos botões
3. Avalie os estabelecimentos
4. Preencha os dados para "saque"

## 📁 Estrutura de Arquivos

```
GOOGLE MAPS PIX/
├── index.html      # Estrutura HTML com todas as telas
├── style.css       # Estilos com identidade visual do Google
├── script.js       # Lógica e interatividade do funil
└── README.md       # Documentação do projeto
```

## 🔧 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização avançada com Flexbox e Grid
- **JavaScript Vanilla** - Interatividade sem frameworks
- **Google Fonts** - Fonte Roboto oficial
- **SVG** - Logo do Google em vetor

## 💡 Características Técnicas

- ✅ Código limpo e organizado
- ✅ Comentários em português
- ✅ Performance otimizada
- ✅ Sem dependências externas
- ✅ Animações CSS avançadas (confetes, popups, transições)
- ✅ Web Audio API para som de cash
- ✅ Vibração háptica no mobile
- ✅ Validação de formulários em tempo real
- ✅ Formatação automática de CPF
- ✅ Sistema de progresso dinâmico
- ✅ Contador de vagas decrescente
- ✅ Valores aleatórios por avaliação (R$ 30-55)
- ✅ Gatilhos mentais de persuasão
- ✅ Gamificação completa

## 🎯 Fluxo do Funil

1. **Introdução** → Apresentação da oferta (R$ 30-55 por avaliação)
2. **Avaliações Gamificadas** → Usuário avalia 10 estabelecimentos com:
   - Animações de confetes
   - Som de cash
   - Popup de ganho
   - Acúmulo de R$ 300-550
3. **Saldo** → Exibição dos ganhos totais acumulados
4. **Depoimentos (VSL)** → Prova social e credibilidade
5. **Saque com Taxa** → Formulário para dados PIX + taxa de R$ 39,90
   - Breakdown de valores
   - Gatilhos de urgência e escassez
   - Contador de vagas
6. **Processamento** → Simulação de transferência do valor líquido
7. **Conclusão** → Mensagem de sucesso e CTA para continuar

## 📝 Notas Importantes

- As imagens dos estabelecimentos são carregadas do Unsplash
- Os avatares dos depoimentos vêm do Pravatar
- O sistema de pagamento é **simulado** para fins de demonstração
- Em produção, seria necessário integrar com API real de pagamento

## 🔐 Segurança

Em um ambiente de produção real, seria necessário:
- Validação backend de dados
- Proteção contra CSRF
- Criptografia de dados sensíveis
- Autenticação e autorização
- Rate limiting
- Compliance com LGPD

## 🎨 Personalização

Para personalizar:
- Altere as cores em `:root` no `style.css`
- Modifique os estabelecimentos no array `stores` em `script.js`
- Ajuste os valores de ganhos na variável `earningPerReview`
- Personalize os textos diretamente no HTML

## 📞 Suporte

Este é um projeto demonstrativo educacional. Para uso comercial, consulte um desenvolvedor profissional.

---

**Desenvolvido com ❤️ seguindo as diretrizes de design do Google**
