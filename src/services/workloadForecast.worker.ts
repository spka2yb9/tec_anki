import { simulateWorkload, type WorkloadForecastInput, type WorkloadForecastResult } from './workloadForecast'

export type WorkloadWorkerInput = WorkloadForecastInput & {
  reuse?: Partial<Pick<WorkloadForecastResult, 'words' | 'grammar'>>
}

self.addEventListener('message', async ({ data }: MessageEvent<WorkloadWorkerInput>) => {
  try {
    self.postMessage({ result: await simulateWorkload(data, data.reuse) })
  } catch {
    self.postMessage({ error: '復習負荷を計算できませんでした。' })
  }
})
