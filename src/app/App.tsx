import { useEffect, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import BottomNav, { type AppTab } from '../components/common/BottomNav'
import DashboardSummary from '../features/dashboard/DashboardSummary'
import FoodLogForm from '../features/food-log/FoodLogForm'
import FoodLogList from '../features/food-log/FoodLogList'
import HistoryView from '../features/history/HistoryView'
import SettingsView from '../features/settings/SettingsView'
import { useNutritionStore } from '../store/useNutritionStore'

const App = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('today')
  const {
    selectedDate,
    entries,
    summary,
    goals,
    isLoading,
    loadDay,
    deleteEntry,
  } = useNutritionStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      entries: state.entries,
      summary: state.summary,
      goals: state.goals,
      isLoading: state.isLoading,
      loadDay: state.loadDay,
      deleteEntry: state.deleteEntry,
    })),
  )

  useEffect(() => {
    void loadDay(new Date())
  }, [loadDay])

  return (
    <div className="min-h-screen pb-28">
      <header className="px-5 pt-8">
        <p className="text-xs uppercase tracking-[0.32em] text-emerald-300/70">
          VibeCalorie
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Today</h1>
        <p className="mt-1 text-sm text-slate-400">
          Quick, offline-first logging for iPhone.
        </p>
      </header>

      <main className="mx-auto mt-6 grid max-w-md gap-6 px-5 pb-8">
        {activeTab === 'today' ? (
          <>
            <DashboardSummary
              summary={summary}
              goals={goals}
              isLoading={isLoading}
              dateKey={selectedDate}
            />
            <FoodLogForm />
            <FoodLogList entries={entries} onDelete={deleteEntry} />
          </>
        ) : null}

        {activeTab === 'history' ? <HistoryView /> : null}
        {activeTab === 'settings' ? <SettingsView goals={goals} /> : null}
      </main>

      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
    </div>
  )
}

export default App
