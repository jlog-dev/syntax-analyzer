export type Token = {
  i: number
  text: string
  lemma: string
  pos: string
  tag: string
  dep: string
  headIndex: number
  idx: number
  end: number
}

export type Dependency = {
  source: number
  target: number
  label: string
}

export type TreeNode = {
  name: string
  children?: TreeNode[]
  span?: [number, number]
}

export type AnalyzeResponse = {
  tokens: Token[]
  dependencies: Dependency[]
  constituency: TreeNode
  spansToTokens: Record<string, number[]>
}
