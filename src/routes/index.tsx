import { createFileRoute } from '@tanstack/react-router'

function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="text-center px-6">
        <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600 mb-6 sm:text-8xl">
          Hamster Denis is God
        </h1>
        <p className="text-gray-400 text-xl mt-4">All hail Hamster Denis</p>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})
