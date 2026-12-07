'use client'
import { useState } from 'react'
import type { RunItem } from '@/lib/content'

const TZ = 'Africa/Johannesburg'

function fmt(iso: string) {
  const d = new Date(iso)
  return {
    day: d.toLocaleDateString('en-ZA', { weekday: 'long', timeZone: TZ }),
    date: d.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', timeZone: TZ }),
    time: d.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ }),
  }
}

export function buildIcs(run: RunItem) {
  const start = new Date(run.run_date)
  const end = new Date(start.getTime() + 90 * 60000)
  const z = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//RWH//Run Calendar//EN', 'BEGIN:VEVENT',
    `UID:${run.id}@rwh`, `DTSTAMP:${z(new Date())}`, `DTSTART:${z(start)}`, `DTEND:${z(end)}`,
    'SUMMARY:RWH run', `LOCATION:${run.meeting_point.replace(/[,;]/g, ' ')}`,
    `DESCRIPTION:${(run.pace_notes ?? 'Running With the Homies').replace(/\n/g, ' ')}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
}

export function reminderText(run: RunItem) {
  const f = fmt(run.run_date)
  return `RWH: ${f.day} ${f.date}, ${f.time} at ${run.meeting_point}${run.distance_km ? ` (${run.distance_km} km)` : ''}. See you there! 🏃🏿`
}

export default function NextRunCard({ run, placeholder }: { run: RunItem; placeholder?: boolean }) {
  const [copied, setCopied] = useState(false)
  const f = fmt(run.run_date)
  const maps = run.maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(run.meeting_point)}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reminderText(run))
      setCopied(true); setTimeout(() => setCopied(false), 2000)
    } catch { window.prompt('Copy this reminder:', reminderText(run)) }
  }
  const download = () => {
    const url = URL.createObjectURL(new Blob([buildIcs(run)], { type: 'text/calendar' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'rwh-run.ics' })
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url)
  }

  return (
    <div className="on-light border border-ink bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="pill">Next run</span>
        {placeholder && <span className="mono text-[10px] text-mute">Example</span>}
      </div>
      <p className="mono mt-5 text-[13px] text-mute">{f.date}</p>
      <h3 className="h-display mt-1 text-4xl">{f.day}<span className="ml-3 text-3xl">{f.time}</span></h3>
      <p className="mt-4 text-[15px]">{run.meeting_point}</p>
      <div className="mono mt-2 flex flex-wrap gap-x-4 text-[12px] text-mute">
        {run.distance_km != null && <span>{run.distance_km} km</span>}
        {run.pace_notes && <span>{run.pace_notes}</span>}
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        <button onClick={download} className="mono border border-ink px-3 py-3 text-[12px] hover:bg-ink hover:text-white">Add to calendar</button>
        <a href={maps} target="_blank" rel="noopener noreferrer" className="mono border border-ink px-3 py-3 text-center text-[12px] hover:bg-ink hover:text-white">Open in maps</a>
        <button onClick={copy} className="mono bg-ink px-3 py-3 text-[12px] text-white" aria-live="polite">{copied ? 'Copied ✓' : 'Copy WhatsApp reminder'}</button>
      </div>
    </div>
  )
}
