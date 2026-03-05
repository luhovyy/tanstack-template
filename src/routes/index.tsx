import { createFileRoute } from '@tanstack/react-router'

function Home() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#111827',
      color: '#ffffff',
      fontFamily: 'sans-serif',
      padding: '1rem',
      textAlign: 'center',
    }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
        Hamster Kombat Денис каблук Эвиты.
      </h1>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})
