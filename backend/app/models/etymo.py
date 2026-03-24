from pydantic import BaseModel
from typing import Optional


class EtymologyNode(BaseModel):
    word: str
    language: str
    form: Optional[str] = None
    meaning: Optional[str] = None
    children: list[str] = []
    sources: list[str] = []
    node_id: str


class Edge(BaseModel):
    source: str
    target: str


class GraphResponse(BaseModel):
    nodes: list[EtymologyNode]
    edges: list[Edge]


class WordResponse(BaseModel):
    word: str
    language: str
    etymologies: list[dict]
