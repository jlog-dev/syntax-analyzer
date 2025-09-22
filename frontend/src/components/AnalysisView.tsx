import React, { useState } from 'react'
import type { AnalyzeResponse, Token } from '../types'
import PosTags from './PosTags'
import SyntaxTree from './SyntaxTree'
import NodeInfoPanel from './NodeInfoPanel'

type Props = {
  data: AnalyzeResponse
  highlighted: number[]
  onHoverTokens: (indices: number[]) => void
}

export default function AnalysisView({ data, highlighted, onHoverTokens }: Props) {
  const [selected, setSelected] = useState<number[]>([])

  return (
    <div className="grid">
      <div className="panel">
        <h2>POS Tags</h2>
        <PosTags tokens={data.tokens} highlighted={highlighted} selected={selected} />
      </div>
      <div className="panel">
        <h2>Constituency Tree</h2>
        <SyntaxTree
          tree={data.constituency}
          tokens={data.tokens}
          onHoverTokens={onHoverTokens}
          onSelectTokens={setSelected}
        />
      </div>
      <div className="panel">
        <h2>Node Info</h2>
        <NodeInfoPanel tokens={data.tokens} selected={selected} />
      </div>
    </div>
  )
}
