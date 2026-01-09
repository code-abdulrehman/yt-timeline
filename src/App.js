import React from 'react';
import TimelineScrubber from './TimelineScrubber';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row p-4 gap-4">
      <div className="w-full md:w-1/2 flex justify-center items-center">
        <TimelineScrubber
          spriteImage="/sprite-sheet.png"
          totalFrames={384}
          gridCols={24}
          gridRows={16}
          frameWidth={32}
          frameHeight={32}
          previewWidth={64}
          previewHeight={64}
          duration={60}
        />

      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center">
        <div className="w-full h-full max-h-[70vh] border border-black bg-white p-2 flex items-center justify-center">
          <img
            src="/sprite-sheet.png"
            alt="Sprite sheet used for timeline preview"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
