import { VideoComment } from './video-comment.model'

export interface VideoCommentThreadTree {
  comment: VideoComment
  children: VideoCommentThreadTree[]
  totalChildren?: number
  fetchedChildren?: number
  hasDisplayedChildren?: boolean
}
