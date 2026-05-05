'use client'

import { useState } from 'react'
import { useDropzone } from 'react-dropzone'

interface UploadFormProps {
  onImageUpload: (file: File) => void
}

export default function UploadForm({ onImageUpload }: UploadFormProps) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
      onImageUpload(file)
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    multiple: false
  })

  return (
    <div className="w-full max-w-md">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
          isDragActive
            ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
            : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
        }`}
      >
        <input {...getInputProps()} />
        {uploadedImage ? (
          <div className="animate-fade-in">
            <img
              src={uploadedImage}
              alt="Uploaded"
              className="max-w-full h-auto rounded-lg mb-4 shadow-md"
            />
            <p className="text-sm text-gray-600">Imagem carregada! Clique para alterar.</p>
          </div>
        ) : (
          <div>
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <p className="text-lg font-semibold text-gray-700 mb-2">
              {isDragActive ? 'Solte a imagem aqui...' : 'Arraste e solte sua foto'}
            </p>
            <p className="text-sm text-gray-500 mb-4">
              ou clique para selecionar (JPEG, JPG, PNG)
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
              Escolher Arquivo
            </button>
          </div>
        )}
      </div>
    </div>
  )
}