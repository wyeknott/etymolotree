import { useState } from 'react'

interface SearchBarProps {
  onSearch: (word: string) => void;
  loading: boolean;
}

export function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.container}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter a word (e.g., mother, king, water)"
        disabled={loading}
        style={styles.input}
      />
      <button type="submit" disabled={loading || !query.trim()} style={styles.button}>
        {loading ? 'Loading...' : 'Search'}
      </button>
    </form>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    gap: '8px',
    padding: '16px',
    background: '#fff',
    borderBottom: '1px solid #e0e0e0',
  },
  input: {
    flex: 1,
    padding: '10px 14px',
    fontSize: '16px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    outline: 'none',
  },
  button: {
    padding: '10px 20px',
    fontSize: '16px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
}
