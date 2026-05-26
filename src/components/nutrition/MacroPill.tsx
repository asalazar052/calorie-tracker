interface MacroPillProps {
  label: string
  value: string
}

const MacroPill = ({ label, value }: MacroPillProps) => {
  return (
    <span className="rounded-full border border-slate-800/70 bg-slate-950/60 px-2 py-1 text-[11px] uppercase tracking-[0.16em] text-slate-300">
      {label} {value}
    </span>
  )
}

export default MacroPill
