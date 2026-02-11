# 🔑 Como Obter Google Places API Key (GRÁTIS)

## 💰 Plano Gratuito do Google

O Google oferece **$200 de crédito GRATUITO por mês** na Google Cloud Platform, o que é mais que suficiente para esse projeto!

### Custos aproximados:
- Nearby Search: $32 por 1.000 requisições
- Com $200 grátis/mês = ~6.250 requisições grátis/mês
- **Para uso pessoal/teste = TOTALMENTE GRÁTIS** ✅

---

## 📝 Passo a Passo para Obter a API Key

### 1️⃣ Criar Conta no Google Cloud

1. Acesse: https://console.cloud.google.com/
2. Faça login com sua conta Google
3. Aceite os termos de serviço

### 2️⃣ Criar um Novo Projeto

1. No topo da página, clique em "Selecionar projeto"
2. Clique em "NOVO PROJETO"
3. Nome do projeto: `Google Maps PIX` (ou qualquer nome)
4. Clique em "CRIAR"
5. Aguarde alguns segundos

### 3️⃣ Ativar a API Places

1. No menu lateral, vá em: **APIs e Serviços** → **Biblioteca**
2. Na busca, digite: `Places API`
3. Clique em **Places API**
4. Clique no botão **ATIVAR**
5. Aguarde a ativação (alguns segundos)

### 4️⃣ Criar Credenciais (API Key)

1. No menu lateral, vá em: **APIs e Serviços** → **Credenciais**
2. Clique em **+ CRIAR CREDENCIAIS**
3. Selecione **Chave de API**
4. Sua API Key será criada e exibida!
5. **COPIE A CHAVE** (algo como: `AIzaSyD...xyz123`)

### 5️⃣ Adicionar a API Key no Projeto

1. Abra o arquivo `script.js`
2. Na linha 4, encontre:
```javascript
const GOOGLE_API_KEY = 'SUA_CHAVE_API_AQUI';
```
3. Cole sua chave:
```javascript
const GOOGLE_API_KEY = 'AIzaSyD...xyz123'; // ⬅️ Cole aqui
```
4. Salve o arquivo

---

## 🔒 Segurança - Restringir a API Key (Recomendado)

Para evitar uso indevido da sua chave:

### Opção 1: Restringir por URL (Desenvolvimento Local)

1. No Google Cloud Console, vá em: **Credenciais**
2. Clique na sua API Key
3. Em **Restrições de aplicativo**, selecione: **Referências HTTP**
4. Adicione:
```
http://localhost/*
http://127.0.0.1/*
file:///*
```
5. Clique em **SALVAR**

### Opção 2: Restringir por Domínio (Produção)

Quando publicar seu site:
```
https://seusite.com/*
https://www.seusite.com/*
```

### Restringir APIs Permitidas

1. Em **Restrições de API**, selecione: **Restringir chave**
2. Marque apenas:
   - ✅ Places API
   - ✅ Maps JavaScript API
3. Clique em **SALVAR**

---

## ✅ Testar se Funcionou

1. Abra `index.html` no navegador
2. Abra o Console (F12 → Console)
3. Clique em "Começar a Ganhar Agora"
4. Permita localização
5. Veja nos logs:
```
✅ Google Maps carregado!
🔍 Buscando estabelecimentos próximos...
✅ Encontrados 20 estabelecimentos!
1. Restaurante ABC (Restaurante) - Rua XYZ, 123
...
```

---

## 🎯 SEM API Key? Funciona Também!

**Não quer usar API Key?** Tudo bem! O sistema tem um **fallback inteligente**:

- ✅ Gera estabelecimentos realistas
- ✅ Nomes comuns no Brasil (Drogasil, Extra, Magazine Luiza, etc)
- ✅ Endereços verossímeis
- ✅ Categorias variadas
- ✅ **Funciona perfeitamente sem API!**

Basta deixar a chave como está:
```javascript
const GOOGLE_API_KEY = 'SUA_CHAVE_API_AQUI';
```

E o sistema automaticamente usará estabelecimentos realistas! 🎉

---

## 🔄 Alternativa: Usar apenas Fallback Realista

Se não quiser se preocupar com API key, pode simplesmente usar o sistema de fallback que já está implementado:

**Vantagens:**
- ✅ Sem custo
- ✅ Sem configuração
- ✅ Estabelecimentos realistas
- ✅ Nomes conhecidos (Drogasil, Extra, C&A, etc)
- ✅ Funciona offline

**Limitações:**
- ❌ Não são os estabelecimentos EXATOS da região
- ❌ Não tem fotos reais dos lugares
- ❌ Endereços são gerados aleatoriamente

---

## 💡 Qual Usar?

### Use **Google Places API** se:
- ✅ Quer dados 100% reais
- ✅ Quer fotos dos estabelecimentos
- ✅ Quer endereços exatos
- ✅ Não se importa em configurar API key
- ✅ Tráfego baixo/médio (dentro dos $200 grátis)

### Use **Fallback Realista** se:
- ✅ Quer simplicidade total
- ✅ Não quer configurar nada
- ✅ Estabelecimentos "realistas" são suficientes
- ✅ Foco é testar o funil, não os dados exatos
- ✅ Prefere zero custo e zero configuração

---

## 🐛 Problemas Comuns

### "API key not valid"
- ✅ Verifique se copiou a chave completa
- ✅ Verifique se ativou a Places API
- ✅ Aguarde 1-2 minutos após criar (propagação)

### "This API project is not authorized"
- ✅ Verifique as restrições de URL
- ✅ Se está testando local, adicione `file:///*`

### "REQUEST_DENIED"
- ✅ Certifique-se que ativou a Places API
- ✅ Verifique se tem faturamento ativado (mesmo no plano grátis)

### "Quota exceeded"
- ✅ Passou dos $200 grátis do mês
- ✅ Aguarde o próximo mês ou adicione faturamento

---

## 📊 Monitorar Uso

1. Acesse: https://console.cloud.google.com/
2. Vá em: **APIs e Serviços** → **Painel**
3. Veja quantas requisições você fez
4. Monitore o custo em **Faturamento**

---

## 🎉 Pronto!

Agora você tem 3 opções:

1. **Com Google API** = Dados 100% reais ✨
2. **Sem Google API** = Dados realistas (nomes conhecidos) 🎯
3. **Fallback padrão** = Dados fictícios simples 📋

**Recomendação:** Começar sem API key (opção 2) e adicionar depois se quiser dados reais!

---

**Qualquer dúvida, verifique os logs do console (F12)!** 🔍
