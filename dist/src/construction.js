const CYCLE_SECONDS = 56;

const workerTasks = [
  { start: 0, end: 3, state: 'reading_plan', label: 'checking the plan' },
  { start: 3, end: 10, state: 'walking', label: 'walking to the framing' },
  { start: 10, end: 21, state: 'measuring', label: 'measuring the studs' },
  { start: 21, end: 26, state: 'assembling', label: 'marking the timber' },
  { start: 26, end: 31, state: 'inspecting', label: 'inspecting the work' },
  { start: 31, end: 38, state: 'returning', label: 'returning to the plans' },
  { start: 38, end: CYCLE_SECONDS, state: 'resting', label: 'reviewing the plans' }
];

const craneTasks = [
  { start: 0, end: 5, state: 'idle', label: 'waiting' },
  { start: 5, end: 10, state: 'moving', label: 'moving to materials' },
  { start: 10, end: 15, state: 'lowering', label: 'lowering the hook' },
  { start: 15, end: 20, state: 'attaching', label: 'securing the load' },
  { start: 20, end: 25, state: 'lifting', label: 'lifting the load' },
  { start: 25, end: 34, state: 'transporting', label: 'carrying materials' },
  { start: 34, end: 39, state: 'placing', label: 'placing the load' },
  { start: 39, end: 44, state: 'retracting', label: 'retracting the hook' },
  { start: 44, end: CYCLE_SECONDS, state: 'returning', label: 'returning to standby' }
];

function findTask(tasks, phase) {
  return tasks.find(task => phase >= task.start && phase < task.end) ?? tasks[tasks.length - 1];
}

export function getConstructionState(elapsedSeconds, hour, weather = 'clear') {
  const night = hour < 6 || hour >= 19;
  const phase = ((elapsedSeconds % CYCLE_SECONDS) + CYCLE_SECONDS) % CYCLE_SECONDS;
  const reducedByWeather = weather === 'light-rain';
  return {
    day: night ? 'off_duty' : reducedByWeather ? 'weather_hold' : 'active',
    worker: night
      ? { state: 'off_duty', label: 'off duty' }
      : reducedByWeather
        ? { state: 'resting', label: 'sheltering from light rain' }
        : findTask(workerTasks, phase),
    crane: night
      ? { state: 'idle', label: 'idle' }
      : reducedByWeather
        ? { state: 'idle', label: 'paused for weather' }
        : findTask(craneTasks, phase)
  };
}

