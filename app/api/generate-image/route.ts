import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const MODEL_DESCRIPTIONS: Record<string, string> = {
  beach: "uma pessoa em uma praia tropical paradisíaca com água turquesa, coqueiros e areia dourada ao pôr do sol",
  mountain: "uma pessoa no topo de uma majestosa montanha com neve, céu azul claro e vistas incríveis",
  city: "uma pessoa em uma cidade moderna com arranha-céus, ruas movimentadas e arquitetura contemporânea",
  space: "uma pessoa flutuando no espaço com planetas, estrelas e nebulosas cósmicas coloridas",
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const modelId = formData.get("modelId") as string

    if (!modelId) {
      return NextResponse.json(
        { error: "Dados incompletos" },
        { status: 400 }
      )
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "Chave OpenAI não configurada" },
        { status: 500 }
      )
    }

    // Usar ChatGPT para melhorar o prompt baseado no modelo
    const modelDescription = MODEL_DESCRIPTIONS[modelId] || MODEL_DESCRIPTIONS.beach
    
    const chatCompletion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "Você é um expert em gerar prompts para modelos de IA de geração de imagens. Crie um prompt detalhado e profissional em inglês para gerar imagens de alta qualidade.",
        },
        {
          role: "user",
          content: `Crie um prompt detalhado e profissional em inglês para gerar uma imagem fotorrealista: "${modelDescription}". O prompt deve ser vívido, com detalhes sobre iluminação, composição e qualidade.`,
        },
      ],
      max_tokens: 150,
    })

    const improvedPrompt = chatCompletion.choices[0]?.message?.content || modelDescription

    // Usar DALL-E para gerar a imagem
    const imageResponse = await openai.images.generate({
      model: "dall-e-3",
      prompt: improvedPrompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
    })

    const imageUrl = imageResponse.data[0]?.url

    if (!imageUrl) {
      throw new Error("Nenhuma imagem foi gerada")
    }

    // Retornar a imagem gerada
    return NextResponse.json({
      success: true,
      imageUrl: imageUrl,
      prompt: improvedPrompt,
    })
  } catch (error) {
    console.error("Erro ao gerar imagem:", error)
    const errorMsg = error instanceof Error ? error.message : "Erro desconhecido"
    return NextResponse.json(
      { error: `Erro ao gerar a imagem: ${errorMsg}` },
      { status: 500 }
    )
  }
}