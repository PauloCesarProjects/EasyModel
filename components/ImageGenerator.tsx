'use client'

import { useState } from 'react'

interface ImageGeneratorProps {
  uploadedImage: File | null
  selectedModel: string | null
  onGenerate: (resultImage: string) => void
}

export default function ImageGenerator({ uploadedImage, selectedModel, onGenerate }: ImageGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    if (!uploadedImage || !selectedModel) return

    setIsGenerating(true)

    try {
      const formData = new FormData()
      formData.append('image', uploadedImage)
      formData.append('modelId', selectedModel)

      const response = await fetch('/api/generate-image', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Erro ao gerar imagem')
      }

      const data = await response.json()
      onGenerate(data.imageUrl)
    } catch (error) {
      console.error('Erro ao gerar imagem:', error)
      alert(`Erro ao gerar imagem: ${error instanceof Error ? error.message : 'Tente novamente.'}`)
    } finally {
      setIsGenerating(false)
    }
  }

  const canGenerate = uploadedImage && selectedModel && !isGenerating

  return (
    <div className="w-full max-w-md text-center">
      <button
        onClick={handleGenerate}
        disabled={!canGenerate}
        className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 transform ${
          canGenerate
            ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl hover:scale-105'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {isGenerating ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Gerando...
          </div>
        ) : (
          '🚀 Gerar Imagem com IA'
        )}
      </button>
      {isGenerating && (
        <p className="mt-4 text-sm text-gray-600 animate-pulse">
          Processando sua imagem... Isso pode levar alguns segundos.
        </p>
      )}
    </div>
  )
}