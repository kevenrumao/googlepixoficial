# 🔧 Troubleshooting - Resolvendo Problemas

## ⚠️ Problema: Trava na Tela de Busca

### **Solução Rápida:**
O sistema agora tem **timeout automático de 5 segundos**. Se travar:
1. Aguarde 5 segundos
2. Automaticamente usará dados realistas
3. Tudo continuará funcionando

---

## 🔑 Google API Key - Checklist Completo

Se configurou a API Key e não está funcionando:

### ✅ **1. Ative TODAS as APIs necessárias:**

No Google Cloud Console (https://console.cloud.google.com/):

#### **APIs Obrigatórias:**
- ✅ **Maps JavaScript API** ← IMPORTANTE!
- ✅ **Places API** ← IMPORTANTE!
- ✅ **Geolocation API** (opcional mas recomendado)

#### **Como ativar:**
1. Menu lateral → **APIs e Serviços** → **Biblioteca**
2. Busque cada API acima
3. Clique em **ATIVAR**
4. Aguarde 1-2 minutos

### ✅ **2. Configure Faturamento (mesmo no plano grátis):**

1. Menu lateral → **Faturamento**
2. Clique em **Vincular uma conta de faturamento**
3. **Adicione um cartão** (não será cobrado se ficar nos $200 grátis)
4. Confirme

**Por quê?** O Google exige cartão cadastrado, mesmo no plano gratuito.

### ✅ **3. Verifique Restrições da API Key:**

1. Menu lateral → **Credenciais**
2. Clique na sua API Key
3. **Restrições de aplicativo:**
   - Para testes: Selecione **Nenhum**
   - Ou adicione: `http://localhost/*`, `http://127.0.0.1/*`, `file:///*`
4. **Restrições de API:**
   - Marque: Maps JavaScript API
   - Marque: Places API
5. Clique em **SALVAR**

### ✅ **4. Copie a API Key Corretamente:**

```javascript
// ❌ ERRADO
const GOOGLE_API_KEY = 'AIzaSy... '; // espaço no final

// ❌ ERRADO
const GOOGLE_API_KEY = ' AIzaSy...'; // espaço no início

// ✅ CORRETO
const GOOGLE_API_KEY = 'AIzaSyD-xxxxxxxxxxxxxxxxxxxxxxxxxxx';
```

### ✅ **5. Aguarde Propagação:**

Após criar/ativar:
- Aguarde **2-5 minutos**
- Limpe o cache do navegador (Ctrl+Shift+Del)
- Recarregue a página (Ctrl+F5)

---

## 📱 Problemas no Celular

### **Sintoma:** Trava na tela de busca no celular

**Causas possíveis:**
1. ✅ Timeout da geolocalização
2. ✅ API demorando muito
3. ✅ Conexão lenta

**Solução implementada:**
- ✅ Timeout reduzido para 5 segundos
- ✅ Fallback automático para dados realistas
- ✅ Não trava mais - sempre continua

**Teste:**
1. Abra no celular
2. Clique em "Começar a Ganhar"
3. Aguarde até 5 segundos
4. Deve carregar automaticamente

---

## 💻 Problemas no PC

### **Sintoma:** Não mudou nada, continua fictício

**Solução:**
1. Limpe o cache: `Ctrl + Shift + Del`
2. Marque "Imagens e arquivos em cache"
3. Clique em "Limpar dados"
4. Recarregue: `Ctrl + F5` (força reload)

**Ou:**
- Abra em aba anônima (Ctrl+Shift+N)
- Teste lá primeiro

---

## 🧪 Como Testar se a API Está Funcionando

### **Teste no Console:**

1. Abra `index.html`
2. Pressione `F12` → aba **Console**
3. Clique em "Começar a Ganhar Agora"
4. Veja os logs:

#### **✅ API Funcionando:**
```
🔑 API Key detectada, tentando usar Google Places...
📡 Carregando biblioteca Google Maps...
✅ Google Maps carregado com sucesso!
🔍 Buscando no Google Places...
📊 Status da busca: OK
✅ Encontrados 20 estabelecimentos reais!
  Padaria Pão de Açúcar (Padaria)
  Restaurante Dona Maria (Restaurante)
  ...
```

#### **⚠️ API com Problema:**
```
🔑 API Key detectada, tentando usar Google Places...
📡 Carregando biblioteca Google Maps...
❌ Erro ao carregar Google Maps
📋 Usando dados realistas
```

#### **✅ Sem API (Esperado):**
```
⚠️ API Key não configurada - usando dados realistas
✅ Estabelecimentos carregados:
1. Drogaria São Paulo (Farmácia)
2. Supermercado Extra (Supermercado)
...
```

---

## 🔍 Erros Comuns e Soluções

### **Erro: "RefererNotAllowedMapError"**
**Causa:** Restrições de URL muito rígidas
**Solução:** 
- Vá em Credenciais → sua API Key
- Restrições de aplicativo → **Nenhum** (para testes)

### **Erro: "ApiNotActivatedMapError"**
**Causa:** Maps JavaScript API não está ativada
**Solução:**
- Vá em Biblioteca
- Busque "Maps JavaScript API"
- Clique em ATIVAR

### **Erro: "REQUEST_DENIED"**
**Causa:** Faturamento não configurado
**Solução:**
- Configure faturamento (mesmo que grátis)
- Adicione um cartão de crédito

### **Erro: "INVALID_REQUEST"**
**Causa:** Problema na requisição
**Solução:**
- Verifique se Places API está ativa
- Aguarde 2-5 minutos após ativar

### **Trava Infinita / Loading Eterno**
**Solução:** Agora tem timeout de 5s!
- Aguarde 5 segundos
- Automaticamente usa dados realistas
- Se ainda travar, recarregue (F5)

---

## 🎯 Modo "Sem API" - Sempre Funciona

**Prefere simplicidade?** Deixe assim:

```javascript
const GOOGLE_API_KEY = 'SUA_CHAVE_API_AQUI'; // Não mude
```

**Resultado:**
- ✅ Funciona 100% do tempo
- ✅ Estabelecimentos realistas (Drogasil, Extra, C&A, etc)
- ✅ Sem travamentos
- ✅ Sem configuração
- ✅ Grátis total

**Ideal para:**
- Testes do funil
- Demonstrações
- MVP
- Não quer complexidade

---

## 🌐 Testar em Diferentes Dispositivos

### **Desktop (Chrome):**
```
1. Ctrl+Shift+N (aba anônima)
2. Abra index.html
3. F12 → Console (veja logs)
4. Teste
```

### **Mobile (Real):**
```
1. Hospede em algum lugar (Netlify, Vercel, GitHub Pages)
2. Ou use ngrok/localtunnel para expor localhost
3. Acesse pelo celular
4. Teste
```

### **Mobile (Simulado):**
```
1. F12 → Ícone de celular (Ctrl+Shift+M)
2. Escolha um dispositivo
3. Teste
```

---

## 📊 Verificar Uso da API

1. Google Cloud Console
2. Menu → **APIs e Serviços** → **Painel**
3. Veja quantas requisições foram feitas
4. Monitore custos

---

## 💡 Recomendação Final

**Para Desenvolvimento/Testes:**
```javascript
// Deixe assim (sem API)
const GOOGLE_API_KEY = 'SUA_CHAVE_API_AQUI';
```
✅ Funciona perfeitamente
✅ Zero configuração
✅ Dados realistas

**Para Produção (se quiser dados 100% reais):**
```javascript
// Configure a API
const GOOGLE_API_KEY = 'AIzaSy...';
```
✅ Dados reais da região
✅ Fotos dos lugares
✅ Mais convincente

---

## 🆘 Ainda com Problemas?

1. **Copie os logs do console** (F12)
2. **Tire um print da tela**
3. **Me envie para análise**

Vou conseguir identificar exatamente o problema! 🔍

---

## ✅ Checklist Final

Antes de pedir ajuda, verifique:

- [ ] Limpei o cache do navegador (Ctrl+Shift+Del)
- [ ] Recarreguei com força (Ctrl+F5)
- [ ] Testei em aba anônima
- [ ] Vi os logs no console (F12)
- [ ] Aguardei 2-5 minutos após configurar API
- [ ] Ativei Maps JavaScript API (não só Places API)
- [ ] Configurei faturamento no Google Cloud
- [ ] API Key não tem espaços extras
- [ ] Restrições de aplicativo estão corretas

Se tudo acima estiver OK e ainda não funcionar:
→ Use sem API (dados realistas) que funciona 100%! ✅
