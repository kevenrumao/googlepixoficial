# 📖 Guia de Uso - Google Maps PIX

## 🚀 Como Testar o Funil

### Passo 1: Abrir o Projeto
1. Navegue até a pasta `GOOGLE MAPS PIX`
2. Clique duas vezes no arquivo `index.html`
3. O funil será aberto no seu navegador padrão

### Passo 2: Navegar pelo Funil
1. **Tela Inicial**: Clique em "Começar a Ganhar Agora"
2. **Avaliações**: 
   - Clique nas estrelas (1-5) para avaliar
   - Opcional: Escreva um comentário
   - Clique em "Enviar Avaliação"
   - 🎉 **Veja a mágica**: Confetes, som e animação!
3. **Repita** para os 10 estabelecimentos
4. **Tela de Saldo**: Veja quanto acumulou (R$ 300-550)
5. **VSL/Depoimentos**: Veja os depoimentos
6. **Saque**: Preencha os dados PIX
   - Note o breakdown de valores
   - Taxa de R$ 39,90 explicada com gatilhos
7. **Processamento**: Aguarde a "transferência"
8. **Sucesso**: Veja a mensagem final

## 🎮 Funcionalidades Gamificadas

### Ao Avaliar um Estabelecimento:
- ✨ **50 confetes** coloridos caem pela tela
- 🔊 **Som de cash** é reproduzido
- 💰 **Popup grande** mostra quanto você ganhou
- 📱 **Vibração** no celular (se suportar)
- 💚 **Contador** atualiza com animação

### Valores Aleatórios:
- Cada avaliação vale entre **R$ 30,00 e R$ 55,00**
- Total final: **R$ 300,00 a R$ 550,00**
- Valores diferentes a cada vez que recarregar a página

## 💰 Sistema de Taxa

### Breakdown na Tela de Saque:
```
💰 Ganhos das Avaliações:  R$ 432,50 (exemplo)
   Taxa de Participação:   - R$ 39,90
✓  Valor Líquido:          R$ 392,60
```

### Copy Persuasiva:
- "Investimento Único" (não "taxa")
- Lista de 5 benefícios
- ROI imediato mostrado
- "Você já tem mais de R$ XXX acumulados"
- Urgência: "Últimas 12 vagas"
- Contador de vagas diminui automaticamente

## 🎨 Personalização Rápida

### Alterar Valores Ganhos:
Abra `script.js` e encontre:
```javascript
const earningsPerStore = stores.map(() => {
    return (Math.random() * (55 - 30) + 30).toFixed(2);
});
```
Altere `55` e `30` para os valores desejados.

### Alterar Taxa de Participação:
No `script.js`:
```javascript
const participationFee = 39.90;
```
Altere para o valor desejado.

### Alterar Cores:
No `style.css`, seção `:root`:
```css
--google-blue: #4285F4;
--google-red: #EA4335;
--google-yellow: #FBBC04;
--google-green: #34A853;
```

### Alterar Estabelecimentos:
No `script.js`, edite o array `stores`:
```javascript
const stores = [
    {
        name: "Seu Estabelecimento",
        category: "Categoria",
        address: "Endereço completo",
        image: "URL_da_imagem"
    },
    // ... mais estabelecimentos
];
```

### Alterar Textos da Taxa:
No `index.html`, procure por:
```html
<div class="fee-info">
    <strong>⚡ Investimento Único de Participação</strong>
    ...
```

## 🔧 Ajustes Avançados

### Desabilitar Som:
No `script.js`, comente a linha:
```javascript
// playCashSound();
```

### Desabilitar Vibração:
No `script.js`, comente:
```javascript
// if ('vibrate' in navigator) {
//     navigator.vibrate([50, 30, 50]);
// }
```

### Alterar Quantidade de Confetes:
No `script.js`, função `showEarningAnimation`:
```javascript
for (let i = 0; i < 50; i++) { // Altere 50 para o número desejado
```

### Alterar Velocidade do Contador de Vagas:
No `script.js`, função `startVacancyCounter`:
```javascript
}, 8000); // Diminui a cada 8 segundos - altere conforme necessário
```

### Mudar Número Inicial de Vagas:
No `script.js`:
```javascript
let spotsRemaining = 12; // Altere para o número desejado
```

## 📱 Testar no Mobile

### Opção 1 - Local:
1. Descubra seu IP local (cmd > ipconfig)
2. Abra um servidor local (Python, XAMPP, etc)
3. Acesse do celular: `http://SEU_IP/index.html`

### Opção 2 - Simulador:
1. Abra DevTools no Chrome (F12)
2. Clique no ícone de celular (toggle device toolbar)
3. Escolha um dispositivo mobile

## 🎯 Checklist de Teste

- [ ] Tela inicial carrega corretamente
- [ ] Logo do Google aparece
- [ ] Botão "Começar" funciona
- [ ] Sistema de estrelas responde ao clique
- [ ] Botão de enviar só ativa após selecionar estrelas
- [ ] Ao enviar: confetes aparecem
- [ ] Ao enviar: som é reproduzido
- [ ] Ao enviar: popup mostra valor ganho
- [ ] Contador de ganhos atualiza
- [ ] Barra de progresso avança
- [ ] Após 10 avaliações, vai para tela de saldo
- [ ] Saldo total está correto (soma dos valores)
- [ ] Botão vai para VSL
- [ ] Depoimentos aparecem
- [ ] Botão vai para tela de saque
- [ ] Breakdown mostra: Bruto, Taxa, Líquido
- [ ] Copy da taxa está visível e persuasiva
- [ ] Contador de vagas diminui
- [ ] Formulário valida campos obrigatórios
- [ ] CPF formata automaticamente (XXX.XXX.XXX-XX)
- [ ] Ao enviar: vai para tela de processamento
- [ ] Etapas de processamento animam
- [ ] Tela final mostra valor líquido correto
- [ ] Botão "Avaliar Mais" recarrega página

## 🐛 Troubleshooting

### Som não funciona:
- Alguns navegadores bloqueiam áudio sem interação do usuário
- Tente clicar na página antes de avaliar
- Verifique volume do dispositivo

### Vibração não funciona:
- Apenas funciona em dispositivos reais (não desktop)
- Alguns navegadores não suportam (principalmente iOS Safari)
- É esperado que não funcione em alguns dispositivos

### Confetes não aparecem:
- Verifique console do navegador (F12)
- Certifique-se que CSS está carregado
- Limpe cache do navegador (Ctrl+Shift+R)

### Valores não somam corretamente:
- Valores são gerados aleatoriamente
- Recarregue a página para gerar novos valores
- Verifique console para possíveis erros

## 📊 Estatísticas do Funil

### Elementos Interativos:
- 1 tela de apresentação
- 10 telas de avaliação
- 1 tela de saldo
- 1 tela de VSL/depoimentos
- 1 tela de formulário PIX
- 1 tela de processamento
- 1 tela final
**Total: 16 telas**

### Animações:
- 50 confetes por avaliação
- 3 tons de som
- 1 vibração háptica
- 1 popup animado
- 1 contador crescente
- 1 barra de progresso
- 1 spinner de loading
- 3 etapas de processamento
- 1 badge pulsante

### Gatilhos Mentais:
1. ✅ Urgência (vagas limitadas)
2. ✅ Escassez (contador decrescente)
3. ✅ Prova social (2.847 sacaram hoje)
4. ✅ Autoridade (Google Maps)
5. ✅ Reciprocidade (já ganhou muito)
6. ✅ Compromisso (já investiu tempo)
7. ✅ Gamificação (recompensas visuais)

## 🎓 Dicas de Otimização

### Para Aumentar Conversão:
1. Teste diferentes valores de taxa (A/B testing)
2. Varie os textos dos benefícios
3. Adicione mais depoimentos
4. Teste diferentes números de vagas
5. Experimente cores diferentes no badge de urgência

### Para Melhorar Performance:
1. Comprima as imagens do Unsplash
2. Hospede imagens localmente
3. Minifique CSS e JS para produção
4. Use CDN para servir arquivos

### Para Escalar:
1. Integre com sistema de pagamento real
2. Adicione backend para gerenciar usuários
3. Implemente analytics (Google Analytics, Hotjar)
4. Configure pixel de conversão (Facebook, Google Ads)
5. Adicione sistema de afiliados

---

**💡 Dica Pro**: Abra o DevTools (F12) e vá em "Network" para ver todas as requisições. Vá em "Console" para ver logs do JavaScript.

**🎉 Divirta-se testando o funil!**
