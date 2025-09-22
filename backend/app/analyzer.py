from typing import Dict, Any, List, Tuple
from spacy.tokens import Doc


def doc_to_dependencies(doc: Doc) -> List[Dict[str, Any]]:
    edges = []
    for token in doc:
        if token.dep_.lower() == "root":
            continue
        edges.append({
            "source": token.head.i,
            "target": token.i,
            "label": token.dep_,
        })
    return edges


def doc_to_constituency_tree(doc: Doc) -> Tuple[Dict[str, Any], Dict[str, List[int]]]:
    spans_to_tokens: Dict[str, List[int]] = {}
    sents = list(doc.sents)
    if not sents:
        return {"name": "S"}, spans_to_tokens

    sent = sents[0]
    # benepar provides accessors on Span via spaCy extensions
    # Build an nltk.Tree from the bracketed parse string
    from nltk.tree import Tree  # type: ignore
    nltk_tree = Tree.fromstring(sent._.parse_string)

    def build(node):
        # node is nltk.Tree or str
        from nltk.tree import Tree  # type: ignore
        if isinstance(node, str):
            return {"name": node, "_leaf": True}
        label = node.label() if isinstance(node, Tree) else str(node)
        children = [build(c) for c in node]
        return {"name": label, "children": children}

    def add_spans(node, start_idx=0):
        # returns (node_with_spans, next_leaf_idx)
        if node.get("_leaf"):
            node["leafIndex"] = start_idx
            return node, start_idx + 1
        idx = start_idx
        for i, c in enumerate(node.get("children", [])):
            node["children"][i], idx = add_spans(c, idx)
        # compute leaf range
        leaf_indices: List[int] = []
        def collect_leaves(n):
            if n.get("_leaf"):
                leaf_indices.append(n["leafIndex"])
            for ch in n.get("children", []):
                collect_leaves(ch)
        collect_leaves(node)
        if leaf_indices:
            start_leaf = min(leaf_indices)
            end_leaf = max(leaf_indices) + 1
            if start_leaf < len(doc) and end_leaf <= len(doc):
                start_char = doc[start_leaf].idx
                end_char = doc[end_leaf - 1].idx + len(doc[end_leaf - 1])
                node["span"] = [start_char, end_char]
                spans_to_tokens[f"{start_char}:{end_char}"] = list(range(start_leaf, end_leaf))
        return node, idx

    tree = build(nltk_tree)
    tree, _ = add_spans(tree, 0)

    # cleanup helper props
    def strip_meta(n):
        n.pop("_leaf", None)
        n.pop("leafIndex", None)
        for ch in n.get("children", []) if isinstance(n.get("children"), list) else []:
            strip_meta(ch)
    strip_meta(tree)

    return tree, spans_to_tokens
