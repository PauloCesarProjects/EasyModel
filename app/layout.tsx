import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EasyModel - Geração de Imagens com IA',
  description: 'Crie modelos de fotos pré-prontos e encaixe sua foto usando IA.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-br">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}