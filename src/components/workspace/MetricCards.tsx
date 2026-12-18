'use client';
/**
 * The knock-on row: what changed, then Revenue → Total costs → Profit → Margin
 * as dominoes. Each shows the draft's Univer-calculated value on top and its
 * change against the saved baseline below. When an edit moves the results, the
 * dominoes that changed tip into each other; the ones it did not touch stay
 * standing. While a price change waits for the user's sales figure the results
 * are not shown, because KnockOn never guesses how customers react.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { CalculationError } from '@/lib/contracts/project';
import { formatMargin, formatMoney, formatNumber, outcomeLabel } from '@/lib/format';
import { changeAgainst, changedInputs, type InputValues } from '@/lib/scenarios';
import { BAKERY_RESULTS, type BakeryResultKey } from '@/lib/templates/bakery';
import { isMoneyInput } from './types';

const CARDS: { key: BakeryResultKey; label: string; formula: string }[] = [
  { key: 'revenue', label: 'Revenue', formula: 'Units × price' },
  { key: 'totalCosts', label: 'Total costs', formula: 'Ingredients + fixed' },
  { key: 'profit', label: 'Profit', formula: 'Revenue − total costs' },
  { key: 'marginFraction', label: 'Profit margin', formula: 'Profit ÷ revenue' },
];

export function DeltaText({ value, currency }: { value: number | null; currency: string }) {
  if (value === null) return <span className="muted">—</span>;
  const cls = value > 0 ? 'delta-pos' : value < 0 ? 'delta-neg' : 'delta-zero';
  const word = value > 0 ? 'higher' : value < 0 ? 'lower' : 'no change';
  return (
    <span className={cls}>
      {value > 0 ? '▲ ' : value < 0 ? '▼ ' : ''}
      {formatMoney(value, currency, { signed: true })} <span className="sr-only">({word})</span>
    </span>
  );
}

type Metrics = Record<BakeryResultKey, number | null>;

export function MetricCards({
  metrics,
  errors,
  currency,
  baselineMetrics,
  inputs,
  parentInputs,
  kind,
  demo,
  waitingForSales,
  scenarioId,
  dirty,
  activeKey,
  onInspect,
  onKnock,
  companion,
}: {
  metrics: Metrics | null;
  errors: CalculationError[];
  currency: string;
  baselineMetrics: Partial<Metrics> | null;
  inputs: InputValues | null;
  parentInputs: InputValues | undefined;
  kind: 'baseline' | 'shock' | 'response';
  demo: boolean;
  waitingForSales: boolean;
  scenarioId: string;
  dirty: boolean;
  activeKey: BakeryResultKey | null;
  onInspect: (key: BakeryResultKey) => void;
  onKnock: (profitDelta: number) => void;
  companion?: ReactNode;
}) {
  const isBaseline = kind === 'baseline';

  // Knock when an edit (not a scenario switch or a reload) moves the results.
  const [knockId, setKnockId] = useState(0);
  const shown = useRef<{ scenarioId: string; values: (number | null)[] } | null>(null);
  const onKnockRef = useRef(onKnock);
  onKnockRef.current = onKnock;
  const sig = metrics ? CARDS.map((c) => metrics[c.key]) : null;
  const sigKey = sig ? sig.join('|') : '';
  useEffect(() => {
    if (!sig || waitingForSales) return;
    const prev = shown.current;
    shown.current = { scenarioId, values: sig };
    if (!prev || prev.scenarioId !== scenarioId || !dirty) return;
    if (prev.values.every((v, i) => v === sig[i])) return;
    setKnockId((n) => n + 1);
    const before = prev.values[2];
    const after = sig[2];
    if (typeof before === 'number' && typeof after === 'number') onKnockRef.current(after - before);
    // sigKey stands in for the values array.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sigKey, scenarioId, dirty, waitingForSales]);

  // What started the chain: the first input that differs from the parent (a price change first).
  const changes = inputs ? changedInputs(inputs, parentInputs) : [];
  const lead = changes.find((c) => c.key === 'unitPrice') ?? changes[0];
  const fmtInput = (key: string, v: number | null) => (isMoneyInput(key) ? formatMoney(v, currency) : formatNumber(v));
  let trigger: { label: string; value: string; note: string; caption: string };
  if (isBaseline) {
    trigger = { label: 'Baseline', value: 'Start', note: demo ? 'Fictional demo figures' : 'Your figures', caption: 'Every scenario is compared with this' };
  } else if (!lead) {
    trigger = { label: kind === 'shock' ? 'The shock' : 'Your response', value: 'No change yet', note: 'Edit an input', caption: 'in the sheet or the inputs' };
  } else {
    const units = changes.find((c) => c.key === 'monthlyUnits');
    trigger = {
      label: lead.label,
      value: fmtInput(lead.key, lead.to),
      note: `was ${fmtInput(lead.key, lead.from)}`,
      caption:
        lead.key === 'unitPrice'
          ? waitingForSales
            ? 'Enter your expected sales'
            : `${formatNumber(units ? units.to : inputs?.monthlyUnits ?? null)} sales you entered`
          : changes.length > 1
            ? `+ ${changes.length - 1} more change${changes.length > 2 ? 's' : ''}`
            : 'from the scenario it builds on',
    };
  }

  return (
    <div className={`metrics knock-row kind-${kind}`} role="group" aria-label="Calculated results">
      <div className="domino domino-trigger">
        <div className="domino-top">
          <span className="d-label">{trigger.label}</span>
          <span className="d-value">{trigger.value}</span>
        </div>
        <div className="domino-bottom">
          <span className="d-note">{trigger.note}</span>
          <span className="d-cap">{trigger.caption}</span>
        </div>
      </div>
      {CARDS.map(({ key, label, formula }, i) => {
        const cell = BAKERY_RESULTS.find((r) => r.key === key)!.cell;
        const error = errors.find((e) => e.cell === cell);
        const value = metrics ? metrics[key] : null;
        const base = baselineMetrics?.[key] ?? null;
        const diff = isBaseline ? null : changeAgainst(value, base);
        const isLoss = key === 'profit' && typeof value === 'number' && value < 0;
        let display: string;
        let note: ReactNode = null;
        let caption: ReactNode = isBaseline ? formula : 'vs baseline';
        let still = false;
        if (!metrics) display = '…';
        else if (waitingForSales) {
          display = '—';
          note = <span className="d-wait">waiting</span>;
          caption = 'for your sales figure';
          still = true;
        } else if (error) {
          display = 'Formula error';
          note = <span>{error.message}</span>;
          caption = null;
        } else if (key === 'marginFraction') {
          display = formatMargin(value);
          if (value === null) {
            note = <span className="d-wait">N/A</span>;
            caption = 'Revenue is zero';
          } else if (diff !== null && typeof base === 'number') {
            const pts = (diff ?? 0) * 100;
            still = Math.abs(pts) < 0.05;
            note = still ? 'no change' : <span className={pts > 0 ? 'delta-pos' : 'delta-neg'}>{`${pts > 0 ? '+' : '−'}${Math.abs(pts).toFixed(1)} pts`}</span>;
          }
        } else {
          display = formatMoney(value, currency);
          if (diff !== null) {
            still = diff === 0;
            // Costs going up is bad news, so they take the loss colour.
            const good = key === 'totalCosts' ? diff < 0 : diff > 0;
            note = still ? 'no change' : <span className={good ? 'delta-pos' : 'delta-neg'}>{formatMoney(diff, currency, { signed: true })}</span>;
          }
          if (key === 'profit' && outcomeLabel(value) !== 'Profit') {
            caption = (
              <>
                <span className={`badge ${isLoss ? 'badge-bad' : 'badge-locked'}`}>{outcomeLabel(value)}</span> {isBaseline ? '' : 'vs baseline'}
              </>
            );
          }
        }
        return (
          <button
            key={`${key}-${knockId}`}
            type="button"
            className={`domino metric${isLoss ? ' loss' : ''}${error ? ' error' : ''}${still ? ' still' : ''}${knockId && !still ? ' knock' : ''}`}
            style={{ animationDelay: `${(i + 1) * 0.17}s` }}
            aria-pressed={activeKey === key}
            onClick={() => onInspect(key)}
            title={`How ${label.toLowerCase()} is calculated`}
          >
            <span className="domino-top">
              <span className="d-label">{label}</span>
              <span className="d-value num">{display}</span>
            </span>
            <span className="domino-bottom">
              <span className="d-note num">{note}</span>
              {caption && <span className="d-cap">{caption}</span>}
            </span>
          </button>
        );
      })}
      {companion}
    </div>
  );
}
