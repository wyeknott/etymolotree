import { useEffect } from 'react'
import { ReactFlow, Controls, Background, useNodesState, useEdgesState } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { GraphResponse, EtymologyNode } from '../types'
import { Node, Edge } from '@xyflow/react'

interface GraphProps {
  data: GraphResponse | null;
  onNodeClick: (node: EtymologyNode) => void;
}

function convertToReactFlow(data: GraphResponse): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = data.nodes.map((n, idx) => ({
    id: n.node_id,
    position: { x: 250, y: idx * 100 },
    data: { ...n },
    type: 'default',
  }))

  const edges: Edge[] = data.edges.map(e => ({
    id: `${e.source}-${e.target}`,
    source: e.source,
    target: e.target,
    type: 'smoothstep',
    style: { stroke: '#666' },
  }))

  return { nodes, edges }
}

export function Graph({ data, onNodeClick }: GraphProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([])

  useEffect(() => {
    if (data) {
      const { nodes: flowNodes, edges: flowEdges } = convertToReactFlow(data)
      setNodes(flowNodes)
      setEdges(flowEdges)
    }
  }, [data, setNodes, setEdges])

  if (!data) {
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        height: '100%',
        color: '#888'
      }}>
        Search for a word to see its etymology tree
      </div>
    )
  }

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={(_, node) => onNodeClick(node.data as unknown as EtymologyNode)}
      fitView
    >
      <Controls />
      <Background gap={16} size={1} />
    </ReactFlow>
  )
}
