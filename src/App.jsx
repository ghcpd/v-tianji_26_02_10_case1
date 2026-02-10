import { useShell } from './hooks/useShell'

function App() {
  const { title, items, getItemKey } = useShell()

  return (
    <div className="app">
      <header>
        <h1>{title}</h1>
      </header>
      <ul>
        {items.map((item) => (
          <li key={getItemKey(item)}>{item.label}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
