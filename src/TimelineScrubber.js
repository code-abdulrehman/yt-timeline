import React, { useState, useRef } from 'react';

/**
 * YouTube-style timeline scrubber with sprite image preview
 * 
 * @param {string} spriteImage - Path to the sprite image containing frames in a grid
 * @param {number} totalFrames - Total number of frames in the sprite
 * @param {number} gridCols - Number of columns in the sprite grid (default: 10)
 * @param {number} gridRows - Number of rows in the sprite grid (default: 10)
 * @param {number} frameWidth - Width of each frame in pixels (default: 160)
 * @param {number} frameHeight - Height of each frame in pixels (default: 90)
 * @param {number} previewWidth - Width of the preview tooltip (default: 160)
 * @param {number} previewHeight - Height of the preview tooltip (default: 90)
 * @param {number} duration - Video duration in seconds (default: 60)
 */
function TimelineScrubber({
  spriteImage = '/sprite.jpg', // Default path - user should replace with their sprite
  totalFrames = 100,
  gridCols = 10,
  gridRows = 10,
  frameWidth = 160,
  frameHeight = 90,
  previewWidth = 160,
  previewHeight = 90,
  duration = 60
}) {
  const [position, setPosition] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [previewX, setPreviewX] = useState(0);
  const sliderRef = useRef(null);
  const containerRef = useRef(null);

  // Calculate which frame to show based on position (0-1)
  const currentFrame = Math.floor(position * (totalFrames - 1));

  // Calculate grid position (row and column)
  const frameCol = currentFrame % gridCols;
  const frameRow = Math.floor(currentFrame / gridCols);

  // Calculate background position for the sprite
  const bgX = -frameCol * frameWidth;
  const bgY = -frameRow * frameHeight;

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentTime = position * duration;

  // Handle mouse move on slider to show preview
  const handleMouseMove = (e) => {
    if (!sliderRef.current || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    setPreviewX(x);
    setShowPreview(true);
  };

  const handleMouseLeave = () => {
    setShowPreview(false);
  };

  // Calculate preview position relative to mouse
  const getPreviewPosition = () => {
    if (!containerRef.current) return { left: 0 };
    const sliderWidth = containerRef.current.offsetWidth;
    const previewOffset = previewWidth / 2;
    let left = previewX - previewOffset;

    // Keep preview within bounds
    if (left < 0) left = 0;
    if (left + previewWidth > sliderWidth) left = sliderWidth - previewWidth;

    return { left: `${left}px` };
  };

  // Calculate preview frame based on mouse position
  const getPreviewFrame = () => {
    if (!containerRef.current) return 0;
    const sliderWidth = containerRef.current.offsetWidth;
    const previewPosition = previewX / sliderWidth;
    return Math.floor(previewPosition * (totalFrames - 1));
  };

  const previewFrame = showPreview ? getPreviewFrame() : currentFrame;
  const previewFrameCol = previewFrame % gridCols;
  const previewFrameRow = Math.floor(previewFrame / gridCols);
  const previewBgX = -previewFrameCol * frameWidth;
  const previewBgY = -previewFrameRow * frameHeight;

  return (
    <div className="w-full max-w-2xl mx-auto p-4 bg-white">
      <div className="mb-3">
        <div className="text-black text-sm">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {showPreview && (
          <div
            className="absolute z-10 pointer-events-none"
            style={{
              ...getPreviewPosition(),
              top: '-80px',
              width: `${previewWidth}px`,
              height: `${previewHeight}px`,
            }}
          >
            <div className="relative w-full h-full bg-white border border-black">
              <div
                className="w-full h-full bg-cover bg-no-repeat scale-[0.9]"
                style={{
                  backgroundImage: `url(${spriteImage})`,
                  backgroundPosition: `${previewBgX}px ${previewBgY}px`,
                  backgroundSize: `${gridCols * frameWidth}px ${gridRows * frameHeight}px`,
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black text-white text-xs px-1 py-0.5 text-center">
                {formatTime((previewX / (containerRef.current?.offsetWidth || 1)) * duration)}
              </div>
            </div>
          </div>
        )}

        <div className="relative h-1 bg-gray-300 cursor-pointer">
          <div
            className="absolute h-full bg-black"
            style={{ width: `${position * 100}%` }}
          />

          <input
            ref={sliderRef}
            type="range"
            min="0"
            max="1"
            step="0.001"
            value={position}
            onChange={(e) => setPosition(parseFloat(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            style={{ WebkitAppearance: 'none' }}
          />

          <div
            className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-black z-20 pointer-events-none"
            style={{ left: `${position * 100}%` }}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center">
        <div className="relative w-32 h-32 bg-white border border-black overflow-hidden">
          <div
            className="w-full h-full bg-cover bg-no-repeat"
            style={{
              backgroundImage: `url(${spriteImage})`,
              backgroundPosition: `${bgX}px ${bgY}px`,
              backgroundSize: `${gridCols * frameWidth}px ${gridRows * frameHeight}px`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default TimelineScrubber;

