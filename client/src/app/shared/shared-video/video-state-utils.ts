import { Video } from '@app/shared/shared-main/video/video.model'
import { ConstantLabel, VideoState, VideoStateType } from '@peertube/peertube-models'

export function isVideoInError (video: Video): boolean {
  return video?.state?.id === VideoState.TRANSCODING_FAILED || video?.state?.id === VideoState.TO_MOVE_TO_EXTERNAL_STORAGE_FAILED
}

export function isVideoEditable (video: Video): boolean {
  return Boolean(video)
}

export function getAllVideoStates (): ConstantLabel<VideoStateType>[] {
  return [
    { id: VideoState.PUBLISHED, label: $localize`Published` },
    { id: VideoState.TO_TRANSCODE, label: $localize`To transcode` },
    { id: VideoState.TO_IMPORT, label: $localize`To import` },
    { id: VideoState.WAITING_FOR_LIVE, label: $localize`Waiting for live` },
    { id: VideoState.LIVE_ENDED, label: $localize`Live ended` },
    { id: VideoState.TO_MOVE_TO_EXTERNAL_STORAGE, label: $localize`Moving to external storage` },
    { id: VideoState.TRANSCODING_FAILED, label: $localize`Transcoding failed` },
    { id: VideoState.TO_MOVE_TO_EXTERNAL_STORAGE_FAILED, label: $localize`Move failed` },
    { id: VideoState.TO_EDIT, label: $localize`To edit` },
    { id: VideoState.TO_IMPORT_FAILED, label: $localize`Import failed` }
  ]
}

export function getVideoStateBadgeClass (state?: VideoStateType | ConstantLabel<VideoStateType>): string {
  const id = typeof state === 'object' ? state?.id : state
  switch (id) {
    case VideoState.PUBLISHED:
      return 'badge-success'
    case VideoState.TRANSCODING_FAILED:
    case VideoState.TO_MOVE_TO_EXTERNAL_STORAGE_FAILED:
    case VideoState.TO_IMPORT_FAILED:
      return 'badge-danger'
    case VideoState.WAITING_FOR_LIVE:
    case VideoState.TO_TRANSCODE:
    case VideoState.TO_IMPORT:
    case VideoState.TO_EDIT:
      return 'badge-warning'
    default:
      return 'badge-secondary'
  }
}

export function getVideoStateLabel (state?: VideoStateType | ConstantLabel<VideoStateType>): string {
  const id = typeof state === 'object' ? state?.id : state
  return getAllVideoStates().find(s => s.id === id)?.label || String(id ?? '')
}
