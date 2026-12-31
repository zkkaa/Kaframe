import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision'

let cached: Promise<FaceLandmarker> | null = null

export function loadFace() {
  cached ??= (async () => {
    const files = await FilesetResolver.forVisionTasks('/mediapipe')
    const make = (delegate: 'GPU' | 'CPU') =>
      FaceLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: '/models/face_landmarker.task', delegate },
        runningMode: 'VIDEO',
        numFaces: 4,
      })
    return make('GPU').catch(() => make('CPU'))
  })()
  cached.catch(() => (cached = null))
  return cached
}
