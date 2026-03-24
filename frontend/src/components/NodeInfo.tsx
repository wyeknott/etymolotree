import { EtymologyNode } from '../types'

interface NodeInfoProps {
  node: EtymologyNode | null;
  onClose: () => void;
  onExpand: (word: string) => void;
}

export function NodeInfo({ node, onClose, onExpand }: NodeInfoProps) {
  if (!node) return null

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <h3 style={styles.title}>{node.word}</h3>
        <button onClick={onClose} style={styles.closeBtn}>×</button>
      </div>
      
      <div style={styles.content}>
        <div style={styles.field}>
          <span style={styles.label}>Language:</span>
          <span style={styles.value}>{node.language}</span>
        </div>
        
        {node.form && (
          <div style={styles.field}>
            <span style={styles.label}>Proto-form:</span>
            <span style={styles.value}>{node.form}</span>
          </div>
        )}
        
        {node.meaning && (
          <div style={styles.field}>
            <span style={styles.label}>Meaning:</span>
            <span style={styles.value}>{node.meaning}</span>
          </div>
        )}
        
        {node.children.length > 0 && (
          <div style={styles.field}>
            <span style={styles.label}>Derived words:</span>
            <span style={styles.value}>{node.children.join(', ')}</span>
          </div>
        )}
        
        <button 
          onClick={() => onExpand(node.word)}
          style={styles.expandBtn}
        >
          Expand children
        </button>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  panel: {
    position: 'absolute',
    right: '16px',
    top: '16px',
    width: '300px',
    background: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    zIndex: 10,
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    background: '#f5f5f5',
    borderBottom: '1px solid #e0e0e0',
  },
  title: {
    margin: 0,
    fontSize: '18px',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#666',
  },
  content: {
    padding: '16px',
  },
  field: {
    marginBottom: '12px',
  },
  label: {
    display: 'block',
    fontSize: '12px',
    color: '#888',
    marginBottom: '4px',
  },
  value: {
    fontSize: '14px',
  },
  expandBtn: {
    width: '100%',
    padding: '10px',
    marginTop: '8px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  },
}
