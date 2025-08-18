import React from 'react'
import ReactPlayer from 'react-player'

function VideoPlayer({ url, onEnded }) {
  return (
    <ReactPlayer
      url={url}
      controls
      onEnded={onEnded} // ✅ important
    />
  )
}

export default VideoPlayer
