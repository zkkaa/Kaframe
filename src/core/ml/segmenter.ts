import { FilesetResolver, ImageSegmenter } from '@mediapipe/tasks-vision'

let cached: Promise<ImageSegmenter> | null = null

export function loadSegmenter() {
  cached ??= (async () => {
    const files = await FilesetResolver.forVisionTasks('/mediapipe')
    const make = (delegate: 'GPU' | 'CPU') =>
      ImageSegmenter.createFromOptions(files, {
        baseOptions: { modelAssetPath: '/models/selfie_segmenter.tflite', delegate },
        runningMode: 'VIDEO',
        outputConfidenceMasks: true,
        outputCategoryMask: false,
      })
    return make('GPU').catch(() => make('CPU'))
  })()
  cached.catch(() => (cached = null))
  return cached
}
