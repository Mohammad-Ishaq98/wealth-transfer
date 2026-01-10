import React from 'react'
import { Pause, Play } from "lucide-react";
const ControlButton = ({ isPlaying }: { isPlaying: boolean }) => {
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/80 backdrop-blur-md shadow-lg">
      {isPlaying ? (
        <Pause size={40} className="text-black" />
      ) : (
        <Play size={40} className="ml-[2px] text-black" />
      )}
    </div>
  )
}

export default ControlButton