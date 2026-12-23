#!/usr/bin/env python3
"""Erzeugt src/data/foods-curated.json: ~100 Zutaten für den freien BARF-/Kochrechner
aus BLS 4.0 (bls-foods.json) plus eigene Ergänzungen (foods-extra.json)."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parents[1]
bls = json.load(open(root/'src/data/bls-foods.json')); keys = bls['keys']; byname = {f['name']: f for f in bls['foods']}
extra = json.load(open(root/'src/data/foods-extra.json'))
PICK = [
('Rind Muskelfleisch, roh','Rind, Muskelfleisch','Fleisch'),('Rind Hackfleisch, roh','Rind, Hackfleisch','Fleisch'),('Rind Herz, roh','Rind, Herz','Fleisch'),('Rind Zunge, roh','Rind, Zunge','Fleisch'),
('Rind Leber, roh','Rind, Leber','Innereien'),('Rind Niere, roh','Rind, Niere','Innereien'),('Rind Lunge, roh','Rind, Lunge','Innereien'),('Rind Milz, roh','Rind, Milz','Innereien'),
('Kalb Muskelfleisch, roh','Kalb, Muskelfleisch','Fleisch'),('Kalb Leber, roh','Kalb, Leber','Innereien'),
('Lamm Muskelfleisch, roh','Lamm, Muskelfleisch','Fleisch'),('Lamm Herz, roh','Lamm, Herz','Fleisch'),('Lamm Leber, roh','Lamm, Leber','Innereien'),
('Ziege Fleisch, roh','Ziege, Fleisch','Fleisch'),('Pferd Fleisch, roh','Pferd, Fleisch','Fleisch'),('Hirsch Fleisch, roh','Hirsch, Fleisch','Fleisch'),('Wildschwein Fleisch, roh','Wildschwein, Fleisch','Fleisch'),('Kaninchen Fleisch, roh','Kaninchen, Fleisch','Fleisch'),
('Hähnchen Fleisch, ohne Haut, roh','Huhn, Fleisch ohne Haut','Geflügel'),('Hähnchen Brustfilet, roh','Huhn, Brustfilet','Geflügel'),('Hähnchen Flügel, mit Haut, roh','Huhn, Flügel mit Haut','Geflügel'),('Hähnchen Herz, roh','Huhn, Herz','Geflügel'),('Hähnchen Leber, roh','Huhn, Leber','Innereien'),('Hähnchen Magen, roh','Huhn, Magen','Geflügel'),
('Pute Brust, ohne Haut, roh','Pute, Brust','Geflügel'),('Ente Fleisch, mit Haut, roh','Ente, Fleisch mit Haut','Geflügel'),('Ente Fleisch, ohne Haut, roh','Ente, Fleisch ohne Haut','Geflügel'),('Gans Fleisch, ohne Haut, roh','Gans, Fleisch ohne Haut','Geflügel'),
('Lachs roh','Lachs','Fisch'),('Wildlachs roh','Wildlachs','Fisch'),('Hering roh','Hering','Fisch'),('Makrele roh','Makrele','Fisch'),('Sardine roh','Sardine','Fisch'),('Sprotte roh','Sprotte','Fisch'),('Forelle roh','Forelle','Fisch'),('Dorsch/Kabeljau, roh','Kabeljau','Fisch'),('Köhler/Seelachs, roh','Seelachs','Fisch'),
('Hühnerei roh','Hühnerei, ganz','Ei & Milch'),('Hühnerei Eigelb, roh','Eigelb','Ei & Milch'),('Speisequark Magerstufe, Magerquark < 10 % Fett i. Tr.','Magerquark','Ei & Milch'),('Joghurt mild, mind. 3,5 % Fett','Joghurt 3,5 %','Ei & Milch'),('Kefir mind. 3,5 % Fett','Kefir','Ei & Milch'),
('Karotte/Möhre, roh','Möhre, roh','Gemüse'),('Karotte/Möhre, gedünstet','Möhre, gedünstet','Gemüse'),('Zucchini roh','Zucchini','Gemüse'),('Gurke roh','Gurke','Gemüse'),('Blumenkohl gedünstet','Blumenkohl, gedünstet','Gemüse'),('Kürbis Hokkaido (C. maxima) roh','Kürbis (Hokkaido)','Gemüse'),('Spinat roh','Spinat','Gemüse'),('Gemüsefenchel roh','Fenchel','Gemüse'),('Pastinake roh','Pastinake','Gemüse'),('Knollensellerie roh','Knollensellerie','Gemüse'),('Kopfsalat roh','Kopfsalat','Gemüse'),('Feldsalat/Rapunzel, roh','Feldsalat','Gemüse'),
('Apfel roh','Apfel','Obst'),('Banane roh','Banane','Obst'),('Birne roh','Birne','Obst'),('Heidelbeere roh','Heidelbeere','Obst'),('Himbeere roh','Himbeere','Obst'),
('Kartoffel geschält, gekocht','Kartoffel, gekocht','Kohlenhydrate'),('Batate/Süßkartoffel, gekocht','Süßkartoffel, gekocht','Kohlenhydrate'),('Reis poliert, gekocht','Reis, gekocht','Kohlenhydrate'),('Reis unpoliert, gekocht','Naturreis, gekocht','Kohlenhydrate'),('Hafer Flocken','Haferflocken','Kohlenhydrate'),('Hirse roh','Hirse, roh','Kohlenhydrate'),('Buchweizen roh','Buchweizen, roh','Kohlenhydrate'),('Quinoa weiß, roh','Quinoa, roh','Kohlenhydrate'),('Amaranth roh','Amaranth, roh','Kohlenhydrate'),('Linse rot reif','Rote Linsen, roh','Kohlenhydrate'),
('Leinöl','Leinöl','Öle & Fette'),('Rapsöl/Rüböl','Rapsöl','Öle & Fette'),('Hanföl','Hanföl','Öle & Fette'),('Walnussöl','Walnussöl','Öle & Fette'),('Olivenöl','Olivenöl','Öle & Fette'),('Kokosöl','Kokosöl','Öle & Fette'),('Rinderfett/Rindertalg','Rindertalg','Öle & Fette'),('Butter mild gesäuert','Butter','Öle & Fette'),
('Leinsamen geschrotet','Leinsamen, geschrotet','Saaten & Nüsse'),('Kürbiskern','Kürbiskerne','Saaten & Nüsse'),('Sonnenblumenkern','Sonnenblumenkerne','Saaten & Nüsse'),
]
TAU = extra['taurine_mg_per_100g']['match']
def taurine(name):
    for pre, v in TAU:
        if name.lower().startswith(pre.lower()): return v
    return None
out = []
for src, disp, grp in PICK:
    f = byname[src]; v = {k: x for k, x in zip(keys, f['v']) if x is not None}
    e = {'id': f['id'], 'name': disp, 'group': grp, 'src': 'BLS 4.0', 'v': v}
    t = taurine(src)
    if t is not None: e['tau'] = t
    out.append(e)
GRP = {'Innereien & Wild': 'Innereien', 'Fisch & Meeresfrüchte': 'Fisch', 'Milchprodukte': 'Ei & Milch'}
for f in extra['foods']:
    e = {'id': f['id'], 'name': f['name'], 'group': GRP.get(f['group'], f['group']), 'src': f.get('src', 'Richtwert'), 'v': {k: x for k, x in f['v'].items() if x is not None}}
    if 'tau' in f: e['tau'] = f['tau']
    out.append(e)
units = dict(zip(keys, bls['units']))
dst = root/'src/data/foods-curated.json'
json.dump({'per': '100 g Frischmasse', 'units': units, 'foods': out}, open(dst, 'w'), ensure_ascii=False)
print(len(out), 'Zutaten →', dst, dst.stat().st_size//1024, 'KB'); print(sorted({e['group'] for e in out}))
print('Taurin:', sum(1 for e in out if 'tau' in e))
