'use client'

import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import UploadForm from '../components/UploadForm'
import ModelSelector from '../components/ModelSelector'
import ImageGenerator from '../components/ImageGenerator'

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const [selectedModel, setSelectedModel] = useState<string | null>(null)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)

  const handleImageUpload = (file: File) => {
    setUploadedImage(file)
    setGeneratedImage(null) // Reset generated image when new upload
  }

  const handleModelSelect = (modelId: string) => {
    setSelectedModel(modelId)
    setGeneratedImage(null) // Reset generated image when model changes
  }

  const handleGenerate = (resultImage: string) => {
    setGeneratedImage(resultImage)
  }

  const handleDownload = async () => {
    if (!generatedImage) return

    try {
      const response = await fetch(generatedImage)
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'imagem-gerada.jpg'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Erro ao baixar a imagem:', error)
      alert('Não foi possível baixar a imagem no momento. Tente novamente.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />

      <main className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Crie Modelos de Fotos com IA
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transforme suas fotos pessoais em obras de arte usando inteligência artificial.
              Escolha um modelo pré-pronto e veja a magia acontecer em segundos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Lado esquerdo: Upload e Configurações */}
            <div className="space-y-12">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center mb-6">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-600 font-bold">1</span>
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900">Envie sua Foto</h2>
                </div>
                <UploadForm onImageUpload={handleImageUpload} />
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center mb-6">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-600 font-bold">2</span>
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900">Escolha um Modelo</h2>
                </div>
                <ModelSelector
                  selectedModel={selectedModel}
                  onModelSelect={handleModelSelect}
                />
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center mb-6">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-600 font-bold">3</span>
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900">Gere sua Imagem</h2>
                </div>
                <ImageGenerator
                  uploadedImage={uploadedImage}
                  selectedModel={selectedModel}
                  onGenerate={handleGenerate}
                />
              </div>
            </div>

            {/* Lado direito: Resultado */}
            <div className="lg:sticky lg:top-8">
              <div className="bg-white rounded-2xl shadow-xl p-8 min-h-[600px] flex flex-col">
                <div className="flex items-center mb-6">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-600 font-bold">✓</span>
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900">Resultado Final</h2>
                </div>

                <div className="flex-1 flex items-center justify-center">
                  {generatedImage ? (
                    <div className="text-center animate-fade-in">
                      <div className="relative">
                        <img
                          src={generatedImage}
                          alt="Imagem gerada"
                          className="max-w-full h-auto rounded-xl shadow-lg mx-auto"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-xl pointer-events-none"></div>
                      </div>
                      <button
                        type="button"
                        onClick={handleDownload}
                        className="inline-flex items-center mt-6 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-3 px-8 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Baixar Imagem
                      </button>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500">
                      <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium mb-2">Sua imagem aparecerá aqui</h3>
                      <p className="text-sm">Complete os passos anteriores para gerar sua imagem com IA</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}