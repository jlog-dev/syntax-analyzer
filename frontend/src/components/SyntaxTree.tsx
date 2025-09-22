import React from 'react'
import Tree from 'react-d3-tree'
import type { TreeNode, Token } from '../types'

type Props = {
  tree: TreeNode
  tokens: Token[]
  onHoverTokens: (indices: number[]) => void
  onSelectTokens: (indices: number[]) => void
}

export default function SyntaxTree({ tree, tokens, onHoverTokens, onSelectTokens }: Props) {
  const renderCustomNode = ({ nodeDatum }: any) => {
    const name: string = nodeDatum.name
    const span: [number, number] | undefined = nodeDatum.span

    const indices = span ? tokens
      .filter(t => t.idx >= span[0] && t.end <= span[1])
      .map(t => t.i) : []

    return (
      <g
        onMouseEnter={() => onHoverTokens(indices)}
        onMouseLeave={() => onHoverTokens([])}
        onClick={() => onSelectTokens(indices)}
      >
        <circle r={12} fill="#4f46e5" />
        <text fill="#fff" strokeWidth={1} x={- (name.length * 3)} dy={4}>
          {name}
        </text>
      </g>
    )
  }

  return (
    <div style={{ width: '100%', height: 500 }}>
      <Tree
        data={tree as any}
        orientation="vertical"
        translate={{ x: 350, y: 40 }}
        renderCustomNodeElement={renderCustomNode}
        collapsible
        zoomable
        separation={{ siblings: 1, nonSiblings: 1.5 }}
      />
    </div>
  )
}
