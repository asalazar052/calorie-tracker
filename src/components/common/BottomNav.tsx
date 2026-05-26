export type AppTab = 'today' | 'history' | 'settings'

interface BottomNavProps {
  activeTab: AppTab
  onChange: (tab: AppTab) => void
}

const navItems: Array<{ id: AppTab; label: string }> = [
  { id: 'today', label: 'Today' },
  { id: 'history', label: 'History' },
  { id: 'settings', label: 'Settings' },
]

const getButtonClasses = (isActive: boolean): string =>
  [
    'flex-1 rounded-full px-4 py-2 text-sm font-medium transition',
    isActive
      ? 'bg-emerald-400/20 text-emerald-200'
      : 'text-slate-300 hover:text-white',
  ].join(' ')

const BottomNav = ({ activeTab, onChange }: BottomNavProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-800/80 bg-slate-950/80 px-4 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-4 backdrop-blur">
      <div className="mx-auto flex max-w-md -translate-y-2 items-center gap-2 rounded-full bg-slate-900/70 p-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={getButtonClasses(activeTab === item.id)}
            aria-current={activeTab === item.id ? 'page' : undefined}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  )
}

export default BottomNav
