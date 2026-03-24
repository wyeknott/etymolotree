import { useState } from 'react'
import { ReactFlowProvider } from '@xyflow/react'
import { SearchBar } from './components/SearchBar'
import { Graph } from './components/Graph'
import { NodeInfo } from './components/NodeInfo'
import { useEtymology } from './hooks/useEtymology'
import { EtymologyNode } from './types'
import './styles/index.css'

function App() {
  const { data, loading, error, searchWord, expandNode, clearError } = useEtymology()
  const [selectedNode, setSelectedNode] = useState<EtymologyNode | null>(null)

  const handleNodeClick = (node: EtymologyNode) => {
    setSelectedNode(node)
  }

  const handleExpand = (word: string) => {
    expandNode(word)
    setSelectedNode(null)
  }

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.title}>EtymoloTree</h1>
        <p style={styles.subtitle}>Explore the historical roots of words</p>
      </header>

      <SearchBar onSearch={searchWord} loading={loading} />

      {error && (
        <div style={styles.error}>
          <span>{error}</span>
          <button onClick={clearError} style={styles.errorBtn}>Dismiss</button>
        </div>
      )}

      <main style={styles.main}>
        <ReactFlowProvider>
          <Graph data={data} onNodeClick={handleNodeClick} />
        </ReactFlowProvider>
      </main>

      <NodeInfo 
        node={selectedNode} 
        onClose={() => setSelectedNode(null)}
        onExpand={handleExpand}
      />
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    padding: '16px 24px',
    background: '#1e293b',
    color: '#fff',
  },
  title: {
    margin: 0,
    fontSize: '24px',
    fontWeight: 600,
  },
  subtitle: {
    margin: '4px 0 0',
    fontSize: '14px',
    opacity: 0.8,
  },
  error: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: '16px',
    padding: '12px 16px',
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '6px',
    color: '#dc2626',
  },
  errorBtn: {
    background: 'none',
    border: 'none',
    color: '#dc2626',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  main: {
    flex: 1,
    background: '#f8fafc',
  },
}

export default App
