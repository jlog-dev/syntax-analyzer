from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import spacy
import benepar

from .analyzer import doc_to_constituency_tree, doc_to_dependencies

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Load NLP pipeline once
    nlp_model = os.environ.get("SPACY_MODEL", "en_core_web_sm")
    nlp = spacy.load(nlp_model)
    # Add benepar component for constituency parsing
    if "benepar" not in nlp.pipe_names:
        nlp.add_pipe("benepar", config={"model": "benepar_en3"})

    @app.post("/api/analyze")
    def analyze():
        data = request.get_json(silent=True) or {}
        sentence = (data.get("sentence") or "").strip()
        if not sentence:
            return jsonify({"error": "Missing 'sentence'"}), 400

        doc = nlp(sentence)

        tokens = [{
            "i": t.i,
            "text": t.text,
            "lemma": t.lemma_,
            "pos": t.pos_,
            "tag": t.tag_,
            "dep": t.dep_,
            "headIndex": t.head.i if t.head is not None else t.i,
            "idx": t.idx,
            "end": t.idx + len(t),
        } for t in doc]

        dependencies = doc_to_dependencies(doc)
        constituency, spans_to_tokens = doc_to_constituency_tree(doc)

        return jsonify({
            "tokens": tokens,
            "dependencies": dependencies,
            "constituency": constituency,
            "spansToTokens": spans_to_tokens,
        })

    @app.post("/api/grammar")
    def grammar_stub():
        data = request.get_json(silent=True) or {}
        sentence = (data.get("sentence") or "").strip()
        return jsonify({
            "original": sentence,
            "corrected": sentence,
            "edits": []
        })

    return app

app = create_app()
