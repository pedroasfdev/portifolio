"""Gera o recorte agregado da ANP que acompanha o site. Requer Python 3."""

import csv
import io
import json
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from decimal import Decimal
from pathlib import Path
from urllib.request import Request, urlopen

SOURCE = 'https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/arquivos/shpc/dsan/2026'
ROOT = Path(__file__).resolve().parents[1]
FILES = (
    '07-dados-abertos-precos-diesel-gnv.csv',
    '07-dados-abertos-precos-gasolina-etanol.csv',
    '08-dados-abertos-precos-2026-08-diesel-gnv.csv',
    '08-dados-abertos-precos-2026-08-gasolina-etanol.csv',
    '09-dados-abertos-precos-2026-09-diesel-gnv.csv',
    '09-dados-abertos-precos-2026-09-gasolina-etanol.csv',
    '10-diesel-gnv.csv',
    '10-gasolina-etanol.csv',
)
PRODUCTS = {'GASOLINA': 'gasolina', 'ETANOL': 'etanol', 'DIESEL S10': 'diesel-s10'}
MONTHS = ['2026-07', '2026-08', '2026-09', '2026-10']


def aggregate(filename):
    cells = defaultdict(lambda: [0, 0])
    request = Request(f'{SOURCE}/{filename}/@@download/file', headers={'User-Agent': 'Mozilla/5.0'})
    with urlopen(request, timeout=50) as response:
        raw = response.read()
    try:
        contents = raw.decode('utf-8-sig')
    except UnicodeDecodeError:
        contents = raw.decode('cp1252')
    rows = csv.DictReader(io.StringIO(contents), delimiter=';')
    assert {'Estado - Sigla', 'Municipio', 'Produto', 'Data da Coleta', 'Valor de Venda'}.issubset(rows.fieldnames or ())
    for row in rows:
        fuel = PRODUCTS.get(row['Produto'].strip())
        month = '-'.join(reversed(row['Data da Coleta'].strip().split('/')[1:]))
        value = row['Valor de Venda'].strip()
        if fuel is None or month not in MONTHS or not value:
            continue
        cents = int(Decimal(value.replace(',', '.')) * 100)
        key = (month, row['Estado - Sigla'].strip(), row['Municipio'].strip(), fuel)
        cells[key][0] += cents
        cells[key][1] += 1
    assert cells, f'Sem observações válidas em {filename}'
    return cells


def write_json(path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')


def main():
    combined = defaultdict(lambda: [0, 0])
    with ThreadPoolExecutor(max_workers=4) as pool:
        for cells in pool.map(aggregate, FILES):
            for key, (cents, count) in cells.items():
                combined[key][0] += cents
                combined[key][1] += count
    rows = [[*key, *totals] for key, totals in sorted(combined.items())]
    write_json(ROOT / 'public/dados/precos-anp.json', {'months': MONTHS, 'rows': rows})
    preview = []
    for month in MONTHS:
        totals = [totals for (period, state, _, product), totals in combined.items()
                  if period == month and state == 'MG' and product == 'gasolina']
        preview.append({'month': month, 'average': sum(c for c, _ in totals) / sum(n for _, n in totals) / 100})
    write_json(ROOT / 'src/data/anp-preview.json', preview)
    print(f'{len(rows):,} grupos e {sum(row[-1] for row in rows):,} observações')


if __name__ == '__main__':
    main()
