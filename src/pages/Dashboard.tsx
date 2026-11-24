import { useEffect, useMemo, useState } from 'react';
import { PriceChart, monthLabel, price } from '../components/PriceChart';
import { PageIntro } from '../components/SiteFrame';

const source = 'https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/serie-historica-de-precos-de-combustiveis';
const fuels = { gasolina: 'Gasolina comum', etanol: 'Etanol', 'diesel-s10': 'Diesel S10' };
type Fuel = keyof typeof fuels;
type Observation = [month: string, state: string, city: string, fuel: Fuel, cents: number, count: number];
type Dataset = { months: string[]; rows: Observation[] };
type Totals = { cents: number; count: number };
const quantity = new Intl.NumberFormat('pt-BR');
const percent = new Intl.NumberFormat('pt-BR', { style: 'percent', signDisplay: 'exceptZero', maximumFractionDigits: 1 });
const regionNames = new Intl.DisplayNames('pt-BR', { type: 'region' });
const stateNames: Record<string, string> = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal', ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul', MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba', PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina', SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins',
};
const cityName = (name: string) => name.toLocaleLowerCase('pt-BR').replace(/(^|[\s-])(\p{L}+)/gu, (match: string, space: string, word: string) => {
  if (space && ['da', 'das', 'de', 'do', 'dos', 'e'].includes(word)) return match;
  return space + word[0].toLocaleUpperCase('pt-BR') + word.slice(1);
});

function addObservation(totals: Map<string, Totals>, key: string, cents: number, count: number) {
  const item = totals.get(key);
  if (item) {
    item.cents += cents;
    item.count += count;
  } else {
    totals.set(key, { cents, count });
  }
}

function summarize(dataset: Dataset, state: string, fuel: Fuel, period: string) {
  const months = dataset.months.slice(-Number(period));
  const monthly = new Map<string, Totals>();
  const byPlace = new Map<string, Totals>();
  let observations = 0;
  for (const [month, uf, city, product, cents, count] of dataset.rows) {
    if (!months.includes(month) || product !== fuel || (state && state !== uf)) continue;
    addObservation(monthly, month, cents, count);
    addObservation(byPlace, state ? city : uf, cents, count);
    observations += count;
  }

  const average = ({ cents, count }: Totals) => cents / count / 100;
  const points = months.map((month) => {
    const totals = monthly.get(month);
    return { month, average: totals ? average(totals) : null, count: totals?.count ?? 0 };
  });
  const first = points[0]?.average ?? null;
  const last = points.at(-1);
  const change = first !== null && last?.average != null && points.length > 1 ? last.average / first - 1 : null;
  const ranking = [...byPlace].map(([name, totals]) => ({ name, average: average(totals), count: totals.count }))
    .sort((a, b) => b.average - a.average || a.name.localeCompare(b.name, 'pt-BR')).slice(0, 6);
  return { points, observations, last, change, ranking };
}

export default function Dashboard() {
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [fuel, setFuel] = useState<Fuel>('gasolina');
  const [state, setState] = useState('MG');
  const [period, setPeriod] = useState('4');

  useEffect(() => {
    const controller = new AbortController();
    fetch('/dados/precos-anp.json', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw Error('Falha ao carregar a base da ANP');
        return response.json() as Promise<Dataset>;
      })
      .then(setDataset)
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [attempt]);

  const states = useMemo(() => dataset ? [...new Set(dataset.rows.map((row) => row[1]))].sort((a, b) => stateNames[a].localeCompare(stateNames[b], 'pt-BR')) : [], [dataset]);
  const summary = useMemo(() => dataset ? summarize(dataset, state, fuel, period) : null, [dataset, state, fuel, period]);
  const area = state ? stateNames[state] : regionNames.of('BR');

  return <>
    <PageIntro label="Dashboard interativo · Dados abertos" title="Preços de combustíveis"><p>Explore quanto custa abastecer em diferentes estados e como os preços mudaram entre julho e outubro de 2026.</p></PageIntro>
    <section className="section shell demo-layout" aria-label="Dashboard de preços">
      {!summary && <div className="dashboard-loading" role={failed ? 'alert' : 'status'}>
        <p>{failed ? 'A base de dados não carregou.' : 'Carregando dados da ANP…'}</p>
        {failed && <button className="button button-dark" type="button" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Tentar novamente</button>}
      </div>}
      {summary && <>
        <div className="dashboard-filters">
          <label>Combustível<select value={fuel} onChange={(event) => setFuel(event.target.value as Fuel)}>{Object.entries(fuels).map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select></label>
          <label>Estado<select value={state} onChange={(event) => setState(event.target.value)}><option value="">Brasil</option>{states.map((uf) => <option key={uf} value={uf}>{stateNames[uf]}</option>)}</select></label>
          <label>Período<select value={period} onChange={(event) => setPeriod(event.target.value)}><option value="4">Julho a outubro</option><option value="2">Setembro a outubro</option><option value="1">Outubro</option></select></label>
        </div>
        <div className="dashboard-stats" aria-live="polite">
          <div><span>Preço médio no último mês</span><strong>{summary.last?.average != null ? price(summary.last.average) : '—'}</strong><small>{area} · por litro</small></div>
          <div><span>Variação no período</span><strong>{summary.change !== null ? percent.format(summary.change) : '—'}</strong><small>{summary.points.length > 1 ? 'Primeiro e último mês do recorte' : 'Selecione mais de um mês para comparar'}</small></div>
          <div><span>Preços coletados</span><strong>{quantity.format(summary.observations)}</strong><small>Observações do recorte</small></div>
        </div>
        <div className="dashboard-charts">
          <div className="chart-card"><h2>Evolução do preço médio</h2><p>{fuels[fuel]} · {area} · R$/litro</p><PriceChart points={summary.points} /></div>
          <div className="chart-card ranking"><h2>Maiores médias por {state ? 'município' : 'estado'}</h2><p>R$/litro no período selecionado</p>
            {summary.ranking.length ? <ol>{summary.ranking.map((item) => <li key={item.name}>
              <div><span>{state ? cityName(item.name) : stateNames[item.name]}</span><strong>{price(item.average)}</strong></div>
              <span className="rank-bar" aria-hidden="true" style={{ width: `${100 * item.average / summary.ranking[0].average}%` }} />
            </li>)}</ol> : <p>Sem observações para este recorte.</p>}
          </div>
        </div>
        <details className="data-table"><summary>Ver dados mensais em tabela</summary>
          <table><thead><tr><th scope="col">Mês</th><th scope="col">Preço médio por litro</th><th scope="col">Observações</th></tr></thead><tbody>{summary.points.map((point) => <tr key={point.month}><th scope="row">{monthLabel(point.month)}/2026</th><td>{point.average === null ? '—' : price(point.average)}</td><td>{quantity.format(point.count)}</td></tr>)}</tbody></table>
        </details>
      </>}
      <div className="source-note"><p><strong>Como ler os números.</strong> A média usa todos os preços coletados no recorte, com o mesmo peso por observação, e reflete os postos pesquisados. O ranking inclui até seis localidades.</p><a className="text-link" href={source}>Fonte oficial da ANP</a></div>
    </section>
    <section className="section section-tint"><div className="shell split-end"><div><h2>Quer acompanhar os indicadores da sua operação?</h2><p>Conte quais números sua equipe precisa enxergar com mais facilidade.</p></div><a className="button button-dark" href="/#contato">Conversar sobre meu projeto</a></div></section>
  </>;
}
