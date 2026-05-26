import { useEffect, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import BottomNav, { type AppTab } from '../components/common/BottomNav'
import DashboardSummary from '../features/dashboard/DashboardSummary'
import FoodLogForm from '../features/food-log/FoodLogForm'
import FoodLogList from '../features/food-log/FoodLogList'
import SavedFoods from '../features/food-log/SavedFoods'
import HistoryView from '../features/history/HistoryView'
import SettingsView from '../features/settings/SettingsView'
import { useNutritionStore } from '../store/useNutritionStore'
import { fromDateKey, getTodayKey } from '../utils/date'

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
    saveGoals,
    exportEntries,
  } = useNutritionStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      entries: state.entries,
      summary: state.summary,
      goals: state.goals,
      isLoading: state.isLoading,
      loadDay: state.loadDay,
      deleteEntry: state.deleteEntry,
      saveGoals: state.saveGoals,
      exportEntries: state.exportEntries,
    })),
  )

  useEffect(() => {
    void loadDay(new Date())
  }, [loadDay])

  const todayKey = getTodayKey()
  const isToday = selectedDate === todayKey

  const handlePrevDay = () => {
    const date = fromDateKey(selectedDate)
    date.setDate(date.getDate() - 1)
    void loadDay(date)
  }

  const handleNextDay = () => {
    if (isToday) {
      return
    }

    const date = fromDateKey(selectedDate)
    date.setDate(date.getDate() + 1)
    void loadDay(date)
  }

  return (
    <div className="min-h-screen pb-28">
      <header className="px-5 pt-8">
        <p className="text-xs uppercase tracking-[0.32em] text-emerald-300/70">
          VibeCalorie
        </p>
        <div className="mt-3 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-white">
              {isToday ? 'Today' : 'Day'}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevDay}
              className="h-12 w-12 touch-manipulation rounded-full border border-slate-800 bg-slate-900/80 text-base font-semibold text-white transition hover:border-slate-600 active:scale-95"
              aria-label="Previous day"
            >
              ◀
            </button>
            <button
              type="button"
              onClick={handleNextDay}
              className="h-12 w-12 touch-manipulation rounded-full border border-slate-800 bg-slate-900/80 text-base font-semibold text-white transition hover:border-slate-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next day"
              disabled={isToday}
            >
              ▶
            </button>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-400">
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
            <SavedFoods />
            <FoodLogList entries={entries} onDelete={deleteEntry} />
          </>
        ) : null}

        {activeTab === 'history' ? <HistoryView /> : null}
        {activeTab === 'settings' ? (
          <SettingsView
            goals={goals}
            isLoading={isLoading}
            onSaveGoals={saveGoals}
            onExportCsv={exportEntries}
          />
        ) : null}
      </main>

      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
    </div>
  )
}

export default App
