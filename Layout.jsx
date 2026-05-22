import React from 'react';
import Sentinel from '@/components/security/Sentinel';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#0a0a12] text-white">
      <Sentinel />
      <style>{`
        :root {
          --accent-blue: #3b82f6;
          --accent-purple: #8b5cf6;
          --bg-primary: #0a0a12;
          --bg-secondary: #12121c;
          --bg-card: rgba(26, 26, 46, 0.6);
          --border-color: rgba(255, 255, 255, 0.08);
        }
        
        .glass-card {
          background: linear-gradient(135deg, rgba(26, 26, 46, 0.8) 0%, rgba(15, 15, 26, 0.9) 100%);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        /* Global Scrollbar */
        ::-webkit-scrollbar {
          width: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        /* Mobile Optimization */
        @media (max-width: 640px) {
          input, textarea, select {
            font-size: 16px !important; /* Prevent iOS Zoom */
          }
          .glass-card {
            backdrop-filter: blur(10px); /* Reduce blur load on mobile */
          }
          /* Improve touch targets */
          button, a {
            min-height: 44px;
            min-width: 44px;
            touch-action: manipulation;
          }
        }
        
        /* High-DPI Screens */
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) { 
            /* Sharp text optimization */
            body {
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
            }
        }

        /* Smart TV & Car Play Optimization */
        @media (min-width: 1921px), (hover: none) and (pointer: coarse) and (min-width: 1024px) {
            /* Larger text and targets for TV/Touch desktops/Car screens */
            body { font-size: 18px; }
            button, a { min-height: 56px; min-width: 56px; }
            input, textarea { padding: 16px; }
        }
      `}</style>

      {/* 
        The Layout now just renders the children. 
        Navigation is handled internally by Agents.js which is the main app view. 
      */}
      {children}
    </div>
  );
}