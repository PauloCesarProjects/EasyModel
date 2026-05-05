# Configuração das APIs - EasyModel

## 1. OpenAI API (ChatGPT)

1. Acesse: https://platform.openai.com/account/api-keys
2. Crie uma nova API key
3. Copie a chave e cole em `.env.local`:
   ```
   OPENAI_API_KEY=sk-xxxxxxxxxxxx
   ```

## 2. Nano Banana API

1. Acesse: https://www.banana.dev
2. Crie uma conta e um novo modelo de Stable Diffusion
3. Copie sua API key
4. Copie o model key do seu modelo criado
5. Atualize em `app/api/generate-image/route.ts`:
   - Substitua `'my-model'` pelo seu model key real
6. Adicione em `.env.local`:
   ```
   NANO_BANANA_API_KEY=your-nano-banana-key
   ```

## 3. Reinicie o servidor

```bash
npm run dev
```

## Como Funciona

1. Você faz upload de uma foto
2. Escolhe um modelo (praia, montanha, cidade, espaço)
3. Clica em "Gerar Imagem com IA"
4. ChatGPT melhora automaticamente o prompt baseado no modelo escolhido
5. Nano Banana gera a imagem final
6. A imagem é exibida para download

## Custos

- **OpenAI**: ~$0.002 por chamada (modelo gpt-3.5-turbo)
- **Nano Banana**: Varia conforme o plano, começa com créditos gratuitos