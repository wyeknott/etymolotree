from fastapi import APIRouter, HTTPException
from app.scraper import wiktionary
from app.models import etymo
import re

router = APIRouter()
scraper = wiktionary.WiktionaryScraper()


@router.get("/word/{word}", response_model=etymo.WordResponse)
async def get_word_etymology(word: str):
    wikitext = scraper.fetch_wikitext(word)
    if not wikitext:
        raise HTTPException(status_code=404, detail=f"Word '{word}' not found on Wiktionary")
    
    etymologies = scraper.parse_english_etymology(wikitext)
    
    if not etymologies:
        raise HTTPException(status_code=404, detail=f"No etymology found for '{word}'")
    
    return etymo.WordResponse(
        word=word,
        language="English",
        etymologies=etymologies
    )


@router.get("/graph/{word}", response_model=etymo.GraphResponse)
async def get_word_graph(word: str):
    wikitext = scraper.fetch_wikitext(word)
    if not wikitext:
        raise HTTPException(status_code=404, detail=f"Word '{word}' not found on Wiktionary")
    
    nodes = []
    edges = []
    
    root_node = etymo.EtymologyNode(
        word=word,
        language="English",
        meaning="",
        node_id=scraper.generate_node_id(word, "English")
    )
    nodes.append(root_node)
    
    etymologies = scraper.parse_english_etymology(wikitext)
    
    for i, etym in enumerate(etymologies):
        proto_form = etym.get("proto_form")
        lang = etym.get("language", "Unknown")
        
        node = etymo.EtymologyNode(
            word=proto_form or etym.get("text", "")[:30],
            language=lang,
            form=proto_form,
            meaning=etym.get("text", ""),
            node_id=scraper.generate_node_id(proto_form or str(i), lang)
        )
        nodes.append(node)
        
        edge = etymo.Edge(
            source=root_node.node_id,
            target=node.node_id
        )
        edges.append(edge)
    
    if len(nodes) == 1:
        raise HTTPException(status_code=404, detail=f"No etymology found for '{word}'")
    
    return etymo.GraphResponse(nodes=nodes, edges=edges)
