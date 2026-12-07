import React from 'react';
import { motion } from 'motion/react';

const WAVEFORM_BARS = [14, 24, 34, 20, 38, 28, 16, 30, 22, 12];

export const HoneyArchitectureDiagram: React.FC = () => (
  <svg
    viewBox="0 0 640 210"
    className="w-full h-auto block"
    role="img"
    aria-label="H.O.N.E.Y. modular voice assistant pipeline diagram"
  >
    <defs>
      <pattern id="honey-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path
          d="M 20 0 L 0 0 0 20"
          fill="none"
          stroke="#1E293B"
          strokeWidth="0.6"
          strokeOpacity="0.6"
        />
      </pattern>
      <linearGradient id="honey-sweep" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
        <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Dark Obsidian Blueprint Canvas + Animated Grid */}
    <rect x="0" y="0" width="640" height="210" rx="12" fill="#070B18" />
    <rect x="0" y="0" width="640" height="210" rx="12" fill="url(#honey-grid)" />

    {/* Voice Audio Spectrum Waves in Background */}
    <g opacity="0.34" fill="#8B5CF6">
      {WAVEFORM_BARS.map((baseH, idx) => (
        <motion.rect
          key={idx}
          x={24 + idx * 11}
          width="4"
          rx="2"
          initial={{ y: 82 - baseH / 2, height: baseH }}
          animate={{
            height: [baseH * 0.45, baseH * 1.15, baseH * 0.6, baseH],
            y: [
              82 - (baseH * 0.45) / 2,
              82 - (baseH * 1.15) / 2,
              82 - (baseH * 0.6) / 2,
              82 - baseH / 2,
            ],
          }}
          transition={{
            duration: 1.8 + (idx % 3) * 0.35,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
            delay: idx * 0.08,
          }}
        />
      ))}
    </g>

    {/* Sweeping Inference Beam Across Pipeline */}
    <motion.rect
      y="36"
      width="150"
      height="92"
      rx="10"
      fill="url(#honey-sweep)"
      initial={{ x: -150 }}
      animate={{ x: [-150, 640] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
    />

    {/* RAG & Contextual Memory Neural Bus */}
    <g stroke="#334155" strokeWidth="1.5" fill="none">
      <line x1="138" y1="82" x2="176" y2="82" />
      <line x1="296" y1="82" x2="334" y2="82" />
      <line x1="454" y1="82" x2="492" y2="82" />
      <path d="M 394 116 L 394 146 L 236 146 L 236 116" strokeDasharray="4 4" />
    </g>

    {/* Animated Flow on RAG Memory Feedback Loop */}
    <motion.path
      d="M 394 116 L 394 146 L 236 146 L 236 116"
      fill="none"
      stroke="#22D3EE"
      strokeWidth="1.5"
      strokeDasharray="6 10"
      strokeOpacity="0.65"
      animate={{ strokeDashoffset: [32, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
    />

    {/* Travelling Signal Pulse Across Stages */}
    <motion.circle
      cy="82"
      r="3.5"
      fill="#22D3EE"
      initial={{ cx: 138, opacity: 0 }}
      animate={{ cx: [138, 174, 296, 332, 454, 490], opacity: [0, 1, 0, 1, 0, 1] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
    />

    {/* Arrowheads */}
    <g fill="#22D3EE">
      <polygon points="176,82 168,77 168,87" />
      <polygon points="334,82 326,77 326,87" />
      <polygon points="492,82 484,77 484,87" />
    </g>

    {/* Stage 1: Wake Word & STT */}
    <motion.g
      transform="translate(20, 48)"
      animate={{ opacity: [0.92, 1, 0.92] }}
      transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.2, 1] }}
    >
      <rect width="118" height="68" rx="8" fill="#0F172A" fillOpacity="0.95" stroke="#1E293B" />
      <text x="12" y="24" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#A78BFA" fontWeight="600">
        01. INPUT
      </text>
      <text x="12" y="43" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill="#F8FAFC" fontWeight="600">
        Wake-Word &amp; STT
      </text>
      <text x="12" y="58" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#94A3B8">
        Speech capture
      </text>
    </motion.g>

    {/* Stage 2: LLM Reasoning */}
    <motion.g
      transform="translate(178, 48)"
      animate={{ opacity: [0.92, 1, 0.92] }}
      transition={{ duration: 3.6, repeat: Infinity, delay: 0.7 }}
    >
      <rect width="118" height="68" rx="8" fill="#0F172A" fillOpacity="0.95" stroke="#1E293B" />
      <text x="12" y="24" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#A78BFA" fontWeight="600">
        02. REASONING
      </text>
      <text x="12" y="43" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill="#F8FAFC" fontWeight="600">
        LLM Intent Parser
      </text>
      <text x="12" y="58" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#94A3B8">
        Task &amp; TTS reply
      </text>
    </motion.g>

    {/* Stage 3: Permission Gate */}
    <motion.g
      transform="translate(336, 48)"
      animate={{ opacity: [0.92, 1, 0.92] }}
      transition={{ duration: 3.6, repeat: Infinity, delay: 1.4 }}
    >
      <rect width="118" height="68" rx="8" fill="#17153B" fillOpacity="0.96" stroke="#7C3AED" strokeOpacity="0.65" />
      <text x="12" y="24" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#22D3EE" fontWeight="600">
        03. GUARDRAIL
      </text>
      <text x="12" y="43" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill="#F8FAFC" fontWeight="600">
        Permission Layer
      </text>
      <text x="12" y="58" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#C4B5FD">
        Sensitive action check
      </text>
    </motion.g>

    {/* Stage 4: Desktop Modules */}
    <motion.g
      transform="translate(494, 48)"
      animate={{ opacity: [0.92, 1, 0.92] }}
      transition={{ duration: 3.6, repeat: Infinity, delay: 2.1 }}
    >
      <rect width="126" height="68" rx="8" fill="#0F172A" fillOpacity="0.95" stroke="#1E293B" />
      <text x="12" y="24" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#A78BFA" fontWeight="600">
        04. EXECUTE
      </text>
      <text x="12" y="43" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill="#F8FAFC" fontWeight="600">
        Desktop Modules
      </text>
      <text x="12" y="58" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#94A3B8">
        Files, Spotify, Apps
      </text>
    </motion.g>

    {/* Footer label inside SVG */}
    <text x="320" y="176" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#94A3B8">
      Future-ready hooks: RAG Retrieval · Contextual Memory · Multi-step Tool Calling
    </text>
  </svg>
);

export const DrowsinessArchitectureDiagram: React.FC = () => (
  <svg
    viewBox="0 0 640 210"
    className="w-full h-auto block"
    role="img"
    aria-label="Driver Drowsiness Detection CNN pipeline diagram"
  >
    <defs>
      <pattern id="cv-grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="12" cy="12" r="0.8" fill="#334155" fillOpacity="0.7" />
      </pattern>
      <linearGradient id="cv-scan" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
        <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Dark Obsidian Computer Vision Canvas + Dot Matrix */}
    <rect x="0" y="0" width="640" height="210" rx="12" fill="#070B18" />
    <rect x="0" y="0" width="640" height="210" rx="12" fill="url(#cv-grid)" />

    {/* Live OpenCV Video Frame Vertical Scan Beam */}
    <motion.rect
      x="14"
      width="612"
      height="36"
      rx="6"
      fill="url(#cv-scan)"
      initial={{ y: 20 }}
      animate={{ y: [20, 130, 20] }}
      transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
    />

    {/* Eye/Blink & Risk Waveform Trace in Background */}
    <motion.path
      d="M 20 144 Q 90 144 130 144 T 210 144 T 290 128 T 370 144 T 450 124 T 530 144 T 620 144"
      fill="none"
      stroke="#22D3EE"
      strokeOpacity="0.42"
      strokeWidth="1.8"
      strokeDasharray="10 8"
      animate={{ strokeDashoffset: [36, 0] }}
      transition={{ duration: 2.0, repeat: Infinity, ease: 'linear' }}
    />

    {/* OpenCV ROI Targeting Brackets Behind Stage 1 */}
    <motion.g
      stroke="#22D3EE"
      strokeWidth="1.5"
      strokeOpacity="0.5"
      fill="none"
      animate={{ opacity: [0.25, 0.7, 0.25] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M 14 54 L 14 42 L 26 42" />
      <path d="M 132 42 L 144 42 L 144 54" />
      <path d="M 14 110 L 14 122 L 26 122" />
      <path d="M 132 122 L 144 122 L 144 110" />
    </motion.g>

    <g stroke="#334155" strokeWidth="1.5" fill="none">
      <line x1="138" y1="82" x2="176" y2="82" />
      <line x1="296" y1="82" x2="334" y2="82" />
      <line x1="454" y1="82" x2="492" y2="82" />
    </g>

    {/* Travelling Frame-Flow Signal */}
    <motion.circle
      cy="82"
      r="3.5"
      fill="#8B5CF6"
      initial={{ cx: 138, opacity: 0 }}
      animate={{ cx: [138, 174, 296, 332, 454, 490], opacity: [0, 1, 0, 1, 0, 1] }}
      transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}
    />

    <g fill="#22D3EE">
      <polygon points="176,82 168,77 168,87" />
      <polygon points="334,82 326,77 326,87" />
      <polygon points="492,82 484,77 484,87" />
    </g>

    <motion.g
      transform="translate(20, 48)"
      animate={{ opacity: [0.92, 1, 0.92] }}
      transition={{ duration: 3.0, repeat: Infinity }}
    >
      <rect width="118" height="68" rx="8" fill="#0F172A" fillOpacity="0.95" stroke="#1E293B" />
      <text x="12" y="24" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#22D3EE" fontWeight="600">
        01. CAPTURE
      </text>
      <text x="12" y="43" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill="#F8FAFC" fontWeight="600">
        OpenCV Stream
      </text>
      <text x="12" y="58" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#94A3B8">
        ROI crop &amp; norm
      </text>
    </motion.g>

    <motion.g
      transform="translate(178, 48)"
      animate={{ opacity: [0.92, 1, 0.92] }}
      transition={{ duration: 3.0, repeat: Infinity, delay: 0.6 }}
    >
      <rect width="118" height="68" rx="8" fill="#0F172A" fillOpacity="0.95" stroke="#1E293B" />
      <text x="12" y="24" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#22D3EE" fontWeight="600">
        02. CLASSIFY
      </text>
      <text x="12" y="43" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill="#F8FAFC" fontWeight="600">
        Keras CNN Model
      </text>
      <text x="12" y="58" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#94A3B8">
        Eye state &amp; yawn
      </text>
    </motion.g>

    <motion.g
      transform="translate(336, 48)"
      animate={{ opacity: [0.92, 1, 0.92] }}
      transition={{ duration: 3.0, repeat: Infinity, delay: 1.2 }}
    >
      <rect width="118" height="68" rx="8" fill="#0A1E32" fillOpacity="0.96" stroke="#06B6D4" strokeOpacity="0.65" />
      <text x="12" y="24" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#67E8F9" fontWeight="600">
        03. MONITOR
      </text>
      <text x="12" y="43" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill="#F8FAFC" fontWeight="600">
        Frame Risk Buffer
      </text>
      <text x="12" y="58" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#A5F3FC">
        Suppresses blinks
      </text>
    </motion.g>

    <motion.g
      transform="translate(494, 48)"
      animate={{ opacity: [0.92, 1, 0.92] }}
      transition={{ duration: 3.0, repeat: Infinity, delay: 1.8 }}
    >
      <rect width="126" height="68" rx="8" fill="#0F172A" fillOpacity="0.95" stroke="#1E293B" />
      <text x="12" y="24" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#22D3EE" fontWeight="600">
        04. SAFETY
      </text>
      <text x="12" y="43" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill="#F8FAFC" fontWeight="600">
        Alert &amp; Park Trigger
      </text>
      <text x="12" y="58" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#94A3B8">
        Audio + response
      </text>
    </motion.g>

    <text x="320" y="176" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#94A3B8">
      Augmentation: ImageDataGenerator · Inference: Real-time TensorFlow/Keras CNN
    </text>
  </svg>
);
