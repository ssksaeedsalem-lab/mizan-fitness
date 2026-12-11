import React from 'react';
import { FitnessProvider, useFitness } from './store/FitnessContext';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { DashboardView } from './components/DashboardView';
import { TodaysWorkoutSection } from './components/TodaysWorkoutSection';
import { FreeWorkoutView } from './components/FreeWorkoutView';
import { LiveWorkoutPlayer } from './components/LiveWorkoutPlayer';
import { ProgressView } from './components/ProgressView';
import { ScheduleView } from './components/ScheduleView';
import { SettingsView } from './components/SettingsView';
import { ExerciseDetailModal } from './components/ExerciseDetailModal';
import { CompletionModal } from './components/CompletionModal';

const AppShell: React.FC = () => {
  const { activeTab, activeSession } = useFitness();

  return (
    <div
      className="min-h-dvh flex flex-col transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-safe-nav md:pb-12">
        {activeTab === 'dashboard' && <DashboardView />}

        {activeTab === 'workout' &&
          (activeSession ? (
            <LiveWorkoutPlayer />
          ) : (
            <TodaysWorkoutSection showMuscleSwitcher />
          ))}

        {activeTab === 'freeWorkout' && <FreeWorkoutView />}

        {activeTab === 'progress' && <ProgressView />}

        {activeTab === 'schedule' && <ScheduleView />}

        {activeTab === 'settings' && <SettingsView />}
      </main>

      <MobileBottomNav />
      <ExerciseDetailModal />
      <CompletionModal />
    </div>
  );
};

export function App() {
  return (
    <FitnessProvider>
      <AppShell />
    </FitnessProvider>
  );
}

export default App;
