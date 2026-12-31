import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision'

let cached: Promise<HandLandmarker> | null = null

export function loadHands() {
  cached ??= (async () => {
    const files = await FilesetResolver.forVisionTasks('/mediapipe')
    const make = (delegate: 'GPU' | 'CPU') =>
      HandLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: '/models/hand_landmarker.task', delegate },
        runningMode: 'VIDEO',
        numHands: 2,
      })
    return make('GPU').catch(() => make('CPU'))
  })()
  cached.catch(() => (cached = null))
  return cached
}
