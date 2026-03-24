import hashlib
import re
import requests
from typing import Optional


class WiktionaryScraper:
    API_URL = "https://en.wiktionary.org/w/api.php"

    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            "User-Agent": "etymolotree/1.0 (educational project; contact@example.com)"
        })

    def fetch_wikitext(self, word: str) -> Optional[str]:
        params = {
            "action": "parse",
            "page": word,
            "prop": "wikitext",
            "format": "json"
        }
        response = self.session.get(self.API_URL, params=params, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if "parse" in data:
                return data["parse"]["wikitext"]["*"]
        return None

    def parse_english_etymology(self, wikitext: str) -> list[dict]:
        results = []
        
        # Find English section
        english_start = wikitext.find('==English==')
        if english_start == -1:
            return results
            
        # Find next language section (e.g., ==Middle English==)
        after_english = wikitext[english_start + 11:]
        next_section = re.search(r'\n==\w+==', after_english)
        if next_section:
            english_text = after_english[:next_section.start()]
        else:
            english_text = after_english
        
        # Find etymology sections within English
        etymology_sections = re.findall(r'===Etymology \d+===\n(.*?)(?====|$)', english_text, re.DOTALL)
        
        # Also handle single Etymology section
        if not etymology_sections:
            etymology_sections = re.findall(r'===Etymology===\n(.*?)(?====|$)', english_text, re.DOTALL)
        
        for section in etymology_sections:
            # Extract words from {{inh|en|LANG|WORD}} or {{der|en|LANG|WORD}}
            for match in re.finditer(r'\{\{(?:inh|der)\|en\|([^}|]+)\|([^}|]+)', section):
                lang_code = match.group(1).strip()
                word = match.group(2).strip()
                
                if lang_code and word and not word.startswith('t='):
                    results.append({
                        "text": f"From {lang_code}: {word}",
                        "proto_form": word,
                        "language": self._detect_language(lang_code),
                    })
        
        return results

    def _detect_language(self, lang_code: str) -> str:
        code_lower = lang_code.lower()
        
        # Check language codes first (in order of specificity)
        if 'ine-pro' in code_lower:
            return "Proto-Indo-European"
        elif 'gem-pro' in code_lower:
            return "Proto-Germanic"
        elif 'gmw-pro' in code_lower:
            return "Proto-West Germanic"
        elif 'ang' in code_lower:
            return "Old English"
        elif 'enm' in code_lower:
            return "Middle English"
        elif 'goh' in code_lower:
            return "Old High German"
        
        # Also check for asterisk (PIE reconstructions)
        if '*' in lang_code:
            return "Proto-Indo-European"
        
        return "Unknown"

    def generate_node_id(self, word: str, language: str) -> str:
        content = f"{word}:{language}"
        return hashlib.md5(content.encode()).hexdigest()[:12]
