#!/usr/bin/env python3
"""BLS 4.0 (Max Rubner-Institut, CC BY 4.0) → Futtermittel-Datenbank für Hund & Katze.

  python3 tools/bls_import.py /pfad/BLS_4_0_Daten_2025_DE.xlsx
→ src/data/bls-foods.json   (ausgewählte Gruppen, 56 Nährstoffe je 100 g Frischmasse)
Quelle zitieren: Max Rubner-Institut (2025): Bundeslebensmittelschlüssel (BLS), Version 4.0.
"""
import sys, re, json, pathlib, openpyxl

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/bls/BLS_4_0_2025_DE/BLS_4_0_Daten_2025_DE.xlsx'

# Nährstoffe (BLS-Code → unser Schlüssel, Einheit je 100 g)
NUTRIENTS = [
  ('ENERCC','kcal','kcal'),('WATER','water','g'),('PROT625','protein','g'),('FAT','fat','g'),('CHO','cho','g'),('STARCH','starch','g'),('SUGAR','sugar','g'),('FIBT','fiber','g'),('ASH','ash','g'),
  ('CA','ca','mg'),('P','p','mg'),('NA','na','mg'),('K','k','mg'),('MG','mg','mg'),('CLD','cl','mg'),('FE','fe','mg'),('ZN','zn','mg'),('CU','cu','µg'),('MN','mn','µg'),('ID','iod','µg'),
  ('VITAA','vitA','µg'),('RETOL','retinol','µg'),('VITD','vitD','µg'),('VITE','vitE','mg'),('VITK','vitK','µg'),('THIA','b1','mg'),('RIBF','b2','mg'),('NIA','niacin','mg'),('PANTAC','b5','mg'),('VITB6','b6','µg'),('BIOT','biotin','µg'),('FOLFD','folate','µg'),('VITB12','b12','µg'),('VITC','vitC','mg'),
  ('FASAT','sfa','g'),('FAMS','mufa','g'),('FAPU','pufa','g'),('FAPUN3','n3','g'),('FAPUN6','n6','g'),('F18:2CN6','la','g'),('F18:3CN3','ala','g'),('F18:3CN6','gla','g'),('F20:4CN6','aa','g'),('F20:5CN3','epa','g'),('F22:6CN3','dha','g'),('CHORL','chol','mg'),
  ('ARG','arg','g'),('HIS','his','g'),('ILE','ile','g'),('LEU','leu','g'),('LYS','lys','g'),('MET','met','g'),('CYSTE','cys','g'),('PHE','phe','g'),('TYR','tyr','g'),('THR','thr','g'),('TRP','trp','g'),('VAL','val','g'),
]
# BLS-Hauptgruppen (erster Buchstabe des Codes), die für Hund/Katze relevant sind
GROUPS = { 'U': 'Fleisch', 'V': 'Innereien & Wild', 'T': 'Fisch & Meeresfrüchte', 'E': 'Eier & Teigwaren', 'M': 'Milchprodukte', 'F': 'Obst', 'G': 'Gemüse', 'H': 'Hülsenfrüchte & Sprossen', 'C': 'Getreide', 'K': 'Kartoffeln & Pilze', 'Q': 'Öle & Fette', 'R': 'Nüsse & Samen' }
EXCLUDE = re.compile(r'(Wurst|Salami|Schinken|geräuchert|paniert|Konserve|mariniert|Fertig|Zubereitung|in Öl|in Tomaten|Aufschnitt|Pastete|Snack|gezuckert|kandiert|Kompott|Saft|Nektar|Likör|Teigwaren|Nudel|Kuchen|Gebäck|Keks|Müsli|Cornflakes|Brot|Brötchen|Chips|Pommes|Kroketten|Püree|Knödel|Mayonnaise|Margarine|Dressing|Käsezubereitung|Schmelzkäse|Dessert|Pudding|\bEis\b|Milchmischgetränk|Kakao|Schokolade)', re.I)

def main():
    ws = openpyxl.load_workbook(SRC, read_only=True).active
    rows = ws.iter_rows(values_only=True); hdr = list(next(rows))
    col = {}
    for i, h in enumerate(hdr):
        if isinstance(h, str):
            m = re.match(r'^([A-Z0-9:_]+) .*\[(.+?)/100g\]$', h)
            if m: col[m.group(1)] = i
    missing = [c for c, _, _ in NUTRIENTS if c not in col]
    if missing: sys.exit(f'Spalten fehlen: {missing}')
    out = []
    for r in rows:
        code, name = r[0], r[1]
        if not code or code[0] not in GROUPS or EXCLUDE.search(name or ''): continue
        vals = []
        for c, _, _ in NUTRIENTS:
            v = r[col[c]]
            vals.append(round(float(v), 4) if isinstance(v, (int, float)) else None)
        out.append({ 'id': code, 'name': name, 'group': GROUPS[code[0]], 'v': vals })
    data = { 'source': 'Max Rubner-Institut (2025): Bundeslebensmittelschlüssel (BLS), Version 4.0. CC BY 4.0', 'per': '100 g Frischmasse', 'keys': [k for _, k, _ in NUTRIENTS], 'units': [u for _, _, u in NUTRIENTS], 'foods': out }
    dst = ROOT / 'src/data/bls-foods.json'; dst.parent.mkdir(exist_ok=True)
    dst.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    from collections import Counter
    print(len(out), 'Futtermittel →', dst, f'{dst.stat().st_size/1e6:.1f} MB'); print(Counter(f['group'] for f in out))

if __name__ == '__main__': main()
