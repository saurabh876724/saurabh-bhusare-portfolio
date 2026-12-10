import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Activity, Gauge, ShieldAlert } from 'lucide-react'
import { mechpulseModel, telemetryPresets, type TelemetryPreset } from '../../data/portfolio'
import { cn } from '../../lib/cn'
import { GlassCard } from '../ui/GlassCard'

const W = 320
const H = 96

// One shared path shape per preset so the morph is smooth between states.
function buildPath(values: number[]): string {
  const step = W / (values.length - 1)
  return values
    .map((value, i) => {
      const x = (i * step).toFixed(1)
      const y = (H - (value / 110) * H).toFixed(1)
      return `${i === 0 ? 'M' : 'L'}${x},${y}`
    })
    .join(' ')
}

const paths = Object.fromEntries(telemetryPresets.map((p) => [p.id, buildPath(p.waveform)])) as Record<
  TelemetryPreset['id'],
  string
>

const toneStyles = {
  ok: { text: 'text-emerald-400', dot: 'bg-emerald-400', bar: 'from-emerald-400/80' },
  warn: { text: 'text-amber-400', dot: 'bg-amber-400', bar: 'from-amber-400/80' },
  critical: { text: 'text-rose-400', dot: 'bg-rose-400', bar: 'from-rose-400/80' },
} as const

export function TelemetryCard() {
  const [presetId, setPresetId] = useState<TelemetryPreset['id']>('nominal')
  const preset = telemetryPresets.find((p) => p.id === presetId)!
  const tone = toneStyles[preset.tone]
  const gradientId = useId()
  const reduceMotion = useReducedMotion()

  return (
    <GlassCard className="overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-5 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          Simulated Telemetry · MechPulse AI Preview
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-faint">
          <span className={cn('size-1.5 rounded-full', tone.dot)} aria-hidden="true" />
          {preset.label}
        </span>
      </div>

      <div className="px-5 pt-4">
        <div role="tablist" aria-label="Machine state presets" className="grid grid-cols-3 gap-1 rounded-md border border-border-subtle bg-background/50 p-1">
          {telemetryPresets.map((p) => {
            const selected = p.id === presetId
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setPresetId(p.id)}
                className={cn(
                  'relative rounded px-2 py-1.5 text-xs transition-colors duration-fast',
                  selected ? 'text-foreground' : 'text-muted hover:text-foreground',
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="preset-highlight"
                    className="absolute inset-0 rounded border border-border-strong bg-elevated"
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{p.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="px-5 pb-1 pt-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-24 w-full" role="img" aria-label={`Simulated vibration waveform - ${preset.label}`}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className={tone.text} stroke="currentColor" strokeWidth="0.5" opacity="0.15">
            {[H * 0.25, H * 0.5, H * 0.75].map((y) => (
              <line key={y} x1="0" x2={W} y1={y} y2={y} />
            ))}
          </g>
          <motion.path
            d={paths[preset.id]}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
            className={tone.text}
            animate={{ d: paths[preset.id] }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-px overflow-hidden border-y border-border-subtle bg-border-subtle">
        <Readout icon={<Gauge className="size-3.5" aria-hidden="true" />} label="Health Score">
          <AnimatedNumber value={preset.health} suffix="%" className={preset.health < 50 ? toneStyles.critical.text : undefined} />
        </Readout>
        <Readout icon={<ShieldAlert className="size-3.5" aria-hidden="true" />} label="Anomaly (IF)">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={preset.id}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className={cn('text-sm font-medium', tone.text)}
            >
              {preset.anomaly}
            </motion.span>
          </AnimatePresence>
        </Readout>
        <Readout icon={<Activity className="size-3.5" aria-hidden="true" />} label="Failure Risk">
          <AnimatedNumber value={preset.failureRisk} suffix="%" className={preset.failureRisk > 50 ? toneStyles.critical.text : undefined} />
        </Readout>
      </div>

      <div className="space-y-2 px-5 py-4">
        <p className="text-[11px] leading-relaxed text-faint">
          Illustrative demo values - presets are simulated and do not run live model inference.
        </p>
        <p className="font-mono text-[10px] leading-relaxed text-muted">
          Model: {mechpulseModel.name} · Offline Test ROC-AUC {mechpulseModel.rocAuc} · PR-AUC {mechpulseModel.prAuc}
        </p>
      </div>
    </GlassCard>
  )
}

function Readout({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 bg-surface px-4 py-3">
      <dt className="flex items-center gap-1.5 text-[11px] text-faint">
        {icon}
        {label}
      </dt>
      <dd className="tabular-nums">{children}</dd>
    </div>
  )
}

function AnimatedNumber({ value, suffix, className }: { value: number; suffix: string; className?: string }) {
  const reduceMotion = useReducedMotion()
  const key = String(value)
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={key}
        initial={reduceMotion ? false : { y: 6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -6, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={cn('inline-block text-lg font-semibold text-foreground', className)}
      >
        {value}
        {suffix}
      </motion.span>
    </AnimatePresence>
  )
}
