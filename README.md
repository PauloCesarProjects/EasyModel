# EasyModel

Um site moderno e elegante para criação de modelos de fotos pré-prontos com IA, onde usuários podem enviar suas fotos pessoais e encaixá-las em cenários gerados por inteligência artificial.

## ✨ Funcionalidades

- **Upload de Fotos**: Interface drag-and-drop intuitiva com preview em tempo real
- **Seleção de Modelos**: Galeria visual com 4 modelos pré-prontos (Praia, Montanha, Cidade, Espaço)
- **Geração com IA**: Processo animado com loading states e feedback visual
- **Design Moderno**: UI responsiva com gradientes, animações e micro-interações
- **Download**: Botão estilizado para baixar imagens geradas

## 🎨 Design Features

- **Header**: Navegação elegante com gradiente azul-roxo
- **Hero Section**: Título com efeito de texto gradiente
- **Cards**: Componentes com sombras, bordas arredondadas e hover effects
- **Animações**: Transições suaves, scale effects e fade-in animations
- **Footer**: Informações de contato e links organizados
- **Responsivo**: Layout adaptável para desktop e mobile

## 🛠️ Tecnologias

- **Next.js 14**: Framework React com App Router
- **TypeScript**: Tipagem estática para melhor desenvolvimento
- **Tailwind CSS**: Framework CSS utilitário para styling (configurado mas requer instalação manual: `npm install -D tailwindcss postcss autoprefixer`)
- **React Dropzone**: Upload de arquivos com drag-and-drop
- **React Hooks**: Gerenciamento de estado moderno

**Nota sobre Tailwind CSS:** As configurações estão presentes, mas você pode precisar instalar manualmente se houver problemas: `npm install -D tailwindcss postcss autoprefixer`

## 🚀 Como executar

1. Instale as dependências: `npm install`
2. Execute o servidor de desenvolvimento: `npm run dev`
3. Abra [http://localhost:3003](http://localhost:3003) no navegador

**Nota:** O servidor pode usar portas diferentes (3001, 3002, 3003) se as anteriores estiverem ocupadas.

## 📱 Layout Responsivo

- **Desktop**: Layout em grid com 2 colunas lado a lado
- **Mobile**: Layout empilhado com cards organizados
- **Tablet**: Adaptação automática entre layouts

## 🎯 Próximos Passos

- Integrar API de IA real (Replicate, Hugging Face)
- Adicionar autenticação de usuários
- Implementar galeria de imagens geradas
- Sistema de compartilhamento social
- Suporte a mais formatos de imagem
- Adicionar autenticação e armazenamento de imagens