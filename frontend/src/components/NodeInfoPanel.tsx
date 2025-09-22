import React from 'react'
import type { Token } from '../types'

type Props = { tokens: Token[], selected: number[] }

export default function NodeInfoPanel({ tokens, selected }: Props) {
  const selectedTokens = tokens.filter(t => selected.includes(t.i))
  if (!selectedTokens.length) return <div>Select a node to view details.</div>
  const text = selectedTokens.map(t => t.text).join(' ')
  return (
    <div>
      <div><b>Text:</b> {text}</div>
      <div><b>POS:</b> {selectedTokens.map(t => t.pos).join(' ')}</div>
      <div style={{ marginTop: 8 }}>
        <b>Explanation:</b>
        <p>
          This node groups the tokens shown above. Future versions will provide grammar definitions and
          examples for roles like NP (noun phrase), VP (verb phrase), and PP (prepositional phrase).
        </p>
      </div>
    </div>
  )
}
