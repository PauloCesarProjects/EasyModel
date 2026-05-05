'use client'

interface Model {
  id: string
  name: string
  image: string
  description: string
}

const models: Model[] = [
  {
    id: 'beach',
    name: 'Praia Tropical',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
    description: 'Cenário de praia paradisíaca'
  },
  {
    id: 'mountain',
    name: 'Montanha',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
    description: 'Vista majestosa das montanhas'
  },
  {
    id: 'city',
    name: 'Cidade Moderna',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop',
    description: 'Ambiente urbano contemporâneo'
  },
  {
    id: 'space',
    name: 'Espaço',
    image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=300&h=200&fit=crop',
    description: 'Exploração cósmica'
  }
]

interface ModelSelectorProps {
  selectedModel: string | null
  onModelSelect: (modelId: string) => void
}

export default function ModelSelector({ selectedModel, onModelSelect }: ModelSelectorProps) {
  return (
    <div className="w-full max-w-4xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Escolha um Modelo</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {models.map((model) => (
          <div
            key={model.id}
            onClick={() => onModelSelect(model.id)}
            className={`cursor-pointer border-2 rounded-xl p-4 transition-all duration-300 hover:shadow-lg hover:scale-105 ${
              selectedModel === model.id
                ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="aspect-video bg-gray-200 rounded-lg mb-3 overflow-hidden">
              <img
                src={model.image}
                alt={model.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = `https://via.placeholder.com/300x200?text=${encodeURIComponent(model.name)}`
                }}
              />
            </div>
            <h3 className="font-semibold text-sm text-center">{model.name}</h3>
            <p className="text-xs text-gray-600 text-center mt-1">{model.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}