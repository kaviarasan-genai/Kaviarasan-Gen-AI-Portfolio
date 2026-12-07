import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  Check,
  Copy,
  ExternalLink,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Volume2,
  X,
} from 'lucide-react';
import { DemoId, ProjectItem } from '../data/portfolioData';

interface LiveDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const LiveDemoModal: React.FC<LiveDemoModalProps> = ({ project, onClose }) => {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const shareableUrl =
    project && typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?demo=${project.id}`
      : project
      ? `?demo=${project.id}`
      : '';

  const handleCopyDemoLink = async () => {
    if (!shareableUrl) return;
    try {
      await navigator.clipboard.writeText(shareableUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="demo-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#0B1020] text-[#F8FAFC] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 px-6 py-5 border-b border-slate-800 bg-[#070B18]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-1">
                  <span className="font-mono font-medium text-cyan-300">Interactive Live Demo</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.algorithm}</span>
                </div>
                <h2 id="demo-modal-title" className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {project.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyDemoLink}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 bg-[#0B1020] border border-slate-700 rounded-lg hover:border-slate-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Link Copied' : 'Copy Demo Link'}</span>
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 bg-[#0B1020] border border-slate-700 rounded-lg hover:border-slate-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {project.externalDemoUrl && (
                  <a
                    href={project.externalDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#7C3AED] rounded-lg hover:bg-[#8B5CF6] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{project.externalDemoLabel ?? 'Showcase'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close live demo"
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Interactive Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              <DemoContent id={project.id} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const DemoContent: React.FC<{ id: DemoId }> = ({ id }) => {
  switch (id) {
    case 'honey':
      return <HoneyDemo />;
    case 'drowsiness':
      return <DrowsinessDemo />;
    case 'fraud':
      return <FraudDemo />;
    case 'lung-cancer':
      return <LungCancerDemo />;
    case 'attrition':
      return <AttritionDemo />;
    case 'spam':
      return <SpamDemo />;
    case 'loan':
      return <LoanDemo />;
    case 'house-price':
      return <HousePriceDemo />;
    case 'movie-rec':
      return <MovieRecDemo />;
    case 'country-econ':
      return <CountryEconDemo />;
  }
};

/* -------------------------------------------------------------------------- */
/* 1. H.O.N.E.Y. Voice Assistant Simulator                                    */
/* -------------------------------------------------------------------------- */
interface HoneyTrace {
  id: number;
  command: string;
  intent: string;
  module: string;
  sensitive: boolean;
  status: 'executed' | 'awaiting_permission' | 'denied';
  response: string;
}

const HONEY_PRESETS = [
  'Play lo-fi focus playlist on Spotify',
  'Translate "Good morning" to Tamil',
  'Delete temporary build cache in Downloads',
  'Open VS Code workspace and summarize today tasks',
];

const HoneyDemo: React.FC = () => {
  const [command, setCommand] = useState(HONEY_PRESETS[0]);
  const [speakTts, setSpeakTts] = useState(false);
  const [traces, setTraces] = useState<HoneyTrace[]>([
    {
      id: 1,
      command: 'Honey, open Spotify and play focus music',
      intent: 'media.playback.play',
      module: 'spotify_automation.py',
      sensitive: false,
      status: 'executed',
      response: 'Spotify automation triggered: Playing "Focus Instrumentals".',
    },
  ]);

  const parseCommand = (raw: string): Omit<HoneyTrace, 'id'> => {
    const lower = raw.toLowerCase();
    if (lower.includes('delete') || lower.includes('remove') || lower.includes('move file')) {
      return {
        command: raw,
        intent: 'filesystem.modify',
        module: 'file_manager.py',
        sensitive: true,
        status: 'awaiting_permission',
        response: 'Sensitive file system modification detected. Waiting for explicit user confirmation.',
      };
    }
    if (lower.includes('translate') || lower.includes('tamil') || lower.includes('spanish')) {
      const translated = lower.includes('tamil') ? 'காலை வணக்கம் (Kaalai Vanakkam)' : 'Buenos días';
      return {
        command: raw,
        intent: 'nlp.translate',
        module: 'translator_module.py',
        sensitive: false,
        status: 'executed',
        response: `Translation result: ${translated}`,
      };
    }
    if (lower.includes('spotify') || lower.includes('play') || lower.includes('music')) {
      return {
        command: raw,
        intent: 'media.spotify.play',
        module: 'spotify_automation.py',
        sensitive: false,
        status: 'executed',
        response: 'Connected to Spotify desktop module. Queued requested track.',
      };
    }
    if (lower.includes('open') || lower.includes('launch') || lower.includes('vs code')) {
      return {
        command: raw,
        intent: 'os.app.launch',
        module: 'app_launcher.py',
        sensitive: true,
        status: 'awaiting_permission',
        response: 'External desktop application launch requires permission-layer approval.',
      };
    }
    return {
      command: raw,
      intent: 'llm.conversational_reply',
      module: 'ai_reasoning.py',
      sensitive: false,
      status: 'executed',
      response: `LLM Reasoning Engine parsed "${raw}" and synthesized a spoken response.`,
    };
  };

  const handleRun = (textToRun?: string) => {
    const input = (textToRun ?? command).trim();
    if (!input) return;
    const parsed = parseCommand(input);
    const entry: HoneyTrace = { id: Date.now(), ...parsed };
    setTraces((prev) => [entry, ...prev].slice(0, 5));

    if (speakTts && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(parsed.response);
      utterance.rate = 1.02;
      window.speechSynthesis.speak(utterance);
    }
  };

  const resolvePermission = (id: number, allow: boolean) => {
    setTraces((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: allow ? 'executed' : 'denied',
              response: allow
                ? `Permission granted. Executed via ${item.module}.`
                : `Permission denied by user. ${item.module} aborted safely.`,
            }
          : item
      )
    );
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-300 leading-relaxed">
        Simulate H.O.N.E.Y.&apos;s conversational pipeline from wake-word &amp; speech input through LLM intent parsing and its permission-management layer for sensitive desktop actions.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleRun()}
          placeholder="Enter a spoken command for H.O.N.E.Y..."
          className="flex-1 px-4 py-2.5 text-sm bg-[#070B18] text-white placeholder:text-slate-500 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/40 focus:border-[#8B5CF6]"
        />
        <button
          type="button"
          onClick={() => handleRun()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#7C3AED] rounded-lg hover:bg-[#8B5CF6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Play className="w-4 h-4" />
          <span>Run Command</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {HONEY_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setCommand(preset);
                handleRun(preset);
              }}
              className="px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#070B18] border border-slate-800 hover:border-slate-600 rounded-md transition-colors cursor-pointer"
            >
              {preset}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={speakTts}
            onChange={(e) => setSpeakTts(e.target.checked)}
            className="rounded border-slate-600 bg-[#070B18] text-[#8B5CF6] focus:ring-[#8B5CF6]"
          />
          <Volume2 className="w-3.5 h-3.5 text-cyan-300" />
          <span>Browser TTS Output</span>
        </label>
      </div>

      <div className="space-y-3">
        {traces.map((t) => (
          <div
            key={t.id}
            className="p-4 rounded-xl border border-slate-800 bg-[#070B18] flex flex-col gap-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-white">&ldquo;{t.command}&rdquo;</span>
              <span className="font-mono text-xs text-cyan-300">
                {t.intent} · {t.module}
              </span>
            </div>
            <p className="text-sm text-slate-300">{t.response}</p>

            {t.status === 'awaiting_permission' && (
              <div className="flex items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-300">
                  <ShieldAlert className="w-4 h-4" />
                  Permission Required:
                </span>
                <button
                  type="button"
                  onClick={() => resolvePermission(t.id, true)}
                  className="px-3 py-1 text-xs font-medium text-white bg-[#7C3AED] rounded-md hover:bg-[#8B5CF6] cursor-pointer"
                >
                  Approve Action
                </button>
                <button
                  type="button"
                  onClick={() => resolvePermission(t.id, false)}
                  className="px-3 py-1 text-xs font-medium text-slate-200 bg-[#0B1020] border border-slate-700 rounded-md hover:border-slate-500 cursor-pointer"
                >
                  Deny
                </button>
              </div>
            )}
            {t.status === 'executed' && (
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                <ShieldCheck className="w-4 h-4" />
                <span>Action verified &amp; completed</span>
              </div>
            )}
            {t.status === 'denied' && (
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Blocked by permission guardrail</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Driver Drowsiness Detection Simulator                                   */
/* -------------------------------------------------------------------------- */
const DrowsinessDemo: React.FC = () => {
  const [eyeClosed, setEyeClosed] = useState(false);
  const [yawning, setYawning] = useState(false);
  const [consecutiveFrames, setConsecutiveFrames] = useState(0);
  const [frameLog, setFrameLog] = useState<Array<{ frame: number; eye: string; yawn: string; risk: number }>>([]);
  const [running, setRunning] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const RISK_THRESHOLD = 6;
  const PARK_THRESHOLD = 10;

  const playBeep = () => {
    if (!audioEnabled || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 820;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.14);
    } catch {
      // ignore audio restrictions
    }
  };

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setConsecutiveFrames((prev) => {
        const increment = eyeClosed ? 2 : yawning ? 1 : -2;
        const next = Math.max(0, Math.min(12, prev + increment));
        if (next >= RISK_THRESHOLD) {
          playBeep();
        }
        setFrameLog((logs) => [
          {
            frame: (logs[0]?.frame ?? 0) + 1,
            eye: eyeClosed ? 'Closed (CNN 0.94)' : 'Open (CNN 0.97)',
            yawn: yawning ? 'Yawn Detected' : 'Normal',
            risk: next,
          },
          ...logs.slice(0, 5),
        ]);
        return next;
      });
    }, 450);

    return () => clearInterval(timer);
  }, [running, eyeClosed, yawning, audioEnabled]);

  const statusText =
    consecutiveFrames >= PARK_THRESHOLD
      ? 'CRITICAL: Prototype Parking-Trigger Activated'
      : consecutiveFrames >= RISK_THRESHOLD
      ? 'WARNING: Sustained Drowsiness — Audio Alert Active'
      : consecutiveFrames > 0
      ? 'MONITORING: Transient Blink / Mild Fatigue'
      : 'SAFE: Driver Alert & Attentive';

  const statusTone =
    consecutiveFrames >= PARK_THRESHOLD
      ? 'text-red-300 bg-red-950/60 border-red-500/40'
      : consecutiveFrames >= RISK_THRESHOLD
      ? 'text-amber-200 bg-amber-950/50 border-amber-500/40'
      : 'text-emerald-300 bg-emerald-950/50 border-emerald-500/40';

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-300 leading-relaxed">
        Test the consecutive-frame risk accumulator designed to suppress normal blinks and trigger warnings (plus prototype parking-trigger logic) only when CNN eye-closure or yawning persists across video frames.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-4 rounded-xl border border-slate-800 bg-[#070B18] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Simulated Video Frame Controls</span>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setConsecutiveFrames(0);
                setEyeClosed(false);
                setYawning(false);
                setFrameLog([]);
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                running ? 'bg-cyan-500 text-[#050711] font-semibold' : 'bg-[#7C3AED] text-white hover:bg-[#8B5CF6]'
              }`}
            >
              {running ? 'Pause Frame Stream' : 'Start Frame Stream'}
            </button>
            <button
              type="button"
              onClick={() => setEyeClosed((v) => !v)}
              className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                eyeClosed
                  ? 'bg-amber-950/60 border-amber-400/50 text-amber-200'
                  : 'bg-[#0B1020] border-slate-700 text-slate-200'
              }`}
            >
              Eyes: {eyeClosed ? 'Closed' : 'Open'}
            </button>
            <button
              type="button"
              onClick={() => setYawning((v) => !v)}
              className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                yawning
                  ? 'bg-amber-950/60 border-amber-400/50 text-amber-200'
                  : 'bg-[#0B1020] border-slate-700 text-slate-200'
              }`}
            >
              Mouth: {yawning ? 'Yawning' : 'Normal'}
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={audioEnabled}
              onChange={(e) => setAudioEnabled(e.target.checked)}
              className="rounded border-slate-600 bg-[#0B1020] text-[#8B5CF6]"
            />
            <Volume2 className="w-3.5 h-3.5 text-cyan-300" />
            <span>Enable Audio Warning Beep</span>
          </label>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-[#070B18] space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Consecutive Risk Score</span>
            <span className="font-mono font-semibold text-white tabular-nums">
              {consecutiveFrames} / 12 frames
            </span>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-200 ${
                consecutiveFrames >= PARK_THRESHOLD
                  ? 'bg-red-500'
                  : consecutiveFrames >= RISK_THRESHOLD
                  ? 'bg-amber-400'
                  : 'bg-cyan-400'
              }`}
              style={{ width: `${(consecutiveFrames / 12) * 100}%` }}
            />
          </div>
          <div className={`px-3 py-2 rounded-lg border text-xs font-medium ${statusTone}`}>{statusText}</div>
        </div>
      </div>

      {frameLog.length > 0 && (
        <div className="border border-slate-800 rounded-xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#070B18] text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-4 py-2.5 font-medium">Frame</th>
                <th className="px-4 py-2.5 font-medium">CNN Eye Classification</th>
                <th className="px-4 py-2.5 font-medium">Yawn Classifier</th>
                <th className="px-4 py-2.5 font-medium text-right">Risk Buffer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-mono tabular-nums bg-[#0B1020]">
              {frameLog.map((row) => (
                <tr key={row.frame}>
                  <td className="px-4 py-2 text-slate-400">#{row.frame}</td>
                  <td className="px-4 py-2 text-white">{row.eye}</td>
                  <td className="px-4 py-2 text-slate-300">{row.yawn}</td>
                  <td className="px-4 py-2 text-right font-semibold text-cyan-300">{row.risk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Credit Card Fraud Detection (Random Forest)                             */
/* -------------------------------------------------------------------------- */
const FraudDemo: React.FC = () => {
  const [amount, setAmount] = useState(420);
  const [distanceKm, setDistanceKm] = useState(18);
  const [velocity, setVelocity] = useState(2);
  const [threshold, setThreshold] = useState(0.5);

  const score = useMemo(() => {
    const amtFactor = Math.min(1, amount / 2500) * 0.42;
    const distFactor = Math.min(1, distanceKm / 400) * 0.35;
    const velFactor = Math.min(1, velocity / 10) * 0.33;
    return Math.min(0.99, Math.max(0.02, +(amtFactor + distFactor + velFactor).toFixed(2)));
  }, [amount, distanceKm, velocity]);

  const isFraud = score >= threshold;
  const precision = Math.min(0.98, +(0.72 + threshold * 0.25).toFixed(2));
  const recall = Math.max(0.55, +(0.96 - threshold * 0.32).toFixed(2));
  const f1 = +((2 * precision * recall) / (precision + recall)).toFixed(2);

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-300">
        Adjust transaction features and the class-imbalance decision threshold to inspect Random Forest fraud risk probability and Precision / Recall / F1 trade-offs.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-4 p-4 rounded-xl border border-slate-800 bg-[#070B18]">
          <RangeControl label="Transaction Amount ($)" value={amount} min={10} max={3000} step={10} onChange={setAmount} />
          <RangeControl label="Distance From Home (km)" value={distanceKm} min={1} max={500} step={5} onChange={setDistanceKm} />
          <RangeControl label="Transactions in Last Hour" value={velocity} min={1} max={12} step={1} onChange={setVelocity} />
          <RangeControl
            label="Classification Threshold"
            value={threshold}
            min={0.25}
            max={0.85}
            step={0.05}
            onChange={setThreshold}
          />
        </div>

        <div className="p-5 rounded-xl border border-slate-800 bg-[#070B18] flex flex-col justify-between space-y-4">
          <div>
            <div className="text-xs text-slate-400 mb-1">Random Forest Fraud Probability</div>
            <div className="text-3xl font-bold font-mono tabular-nums text-white">
              {(score * 100).toFixed(0)}%
            </div>
            <div
              className={`mt-3 inline-block px-3 py-1.5 rounded-lg text-xs font-semibold ${
                isFraud ? 'bg-red-950/60 text-red-300 border border-red-500/40' : 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40'
              }`}
            >
              {isFraud ? 'Flagged: Fraudulent Transaction' : 'Cleared: Legitimate Transaction'}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800 font-mono tabular-nums">
            <div>
              <div className="text-xs text-slate-400">Precision</div>
              <div className="text-base font-semibold text-white">{precision}</div>
            </div>
            <div>
              <div className="text-xs text-slate-400">Recall</div>
              <div className="text-base font-semibold text-white">{recall}</div>
            </div>
            <div>
              <div className="text-xs text-slate-400">F1 Score</div>
              <div className="text-base font-semibold text-cyan-300">{f1}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Lung Cancer Prediction (CNN)                                            */
/* -------------------------------------------------------------------------- */
const LUNG_SAMPLES = [
  {
    id: 'normal',
    label: 'Sample A — Clear Parenchyma',
    probs: { Normal: 0.93, Benign: 0.05, Malignant: 0.02 },
    note: 'Uniform alveolar texture with no focal opacity detected across Conv2D feature maps.',
  },
  {
    id: 'benign',
    label: 'Sample B — Smooth Calcified Nodule',
    probs: { Normal: 0.11, Benign: 0.81, Malignant: 0.08 },
    note: 'Well-circumscribed round density; Keras CNN assigns highest confidence to Benign class.',
  },
  {
    id: 'malignant',
    label: 'Sample C — Irregular Spiculated Mass',
    probs: { Normal: 0.04, Benign: 0.14, Malignant: 0.82 },
    note: 'Asymmetric border gradients activated high-response convolutional kernels for Malignant risk.',
  },
];

const LungCancerDemo: React.FC = () => {
  const [selected, setSelected] = useState(LUNG_SAMPLES[0]);
  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-300">
        Inspect Keras CNN class-probability outputs across representative pulmonary imaging profiles.
      </p>
      <div className="flex flex-wrap gap-2">
        {LUNG_SAMPLES.map((sample) => (
          <button
            key={sample.id}
            type="button"
            onClick={() => setSelected(sample)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              selected.id === sample.id
                ? 'bg-[#7C3AED] text-white border-[#8B5CF6]'
                : 'bg-[#070B18] text-slate-300 border-slate-700 hover:border-slate-500'
            }`}
          >
            {sample.label}
          </button>
        ))}
      </div>
      <div className="p-5 rounded-xl border border-slate-800 bg-[#070B18] space-y-4">
        <p className="text-sm text-slate-200">{selected.note}</p>
        <div className="space-y-3">
          {Object.entries(selected.probs).map(([cls, p]) => (
            <div key={cls} className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-300">{cls}</span>
                <span className="font-mono tabular-nums text-white">{(p * 100).toFixed(0)}%</span>
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${cls === 'Malignant' && p > 0.5 ? 'bg-red-500' : 'bg-cyan-400'}`}
                  style={{ width: `${p * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Employee Attrition Prediction (Decision Tree)                           */
/* -------------------------------------------------------------------------- */
const AttritionDemo: React.FC = () => {
  const [overtime, setOvertime] = useState(true);
  const [satisfaction, setSatisfaction] = useState(2);
  const [tenure, setTenure] = useState(2);
  const [income, setIncome] = useState(3800);

  const path = useMemo(() => {
    const steps: string[] = [];
    let leaveRisk = false;
    if (overtime) {
      steps.push('Node 1: OverTime == Yes → Follow right branch');
      if (income < 4500) {
        steps.push('Node 2: MonthlyIncome < $4,500 → Elevated turnover branch');
        if (satisfaction <= 2) {
          steps.push('Leaf: JobSatisfaction <= 2 → High Attrition Risk (78%)');
          leaveRisk = true;
        } else {
          steps.push('Leaf: JobSatisfaction >= 3 → Moderate Retention (34% risk)');
        }
      } else {
        steps.push('Leaf: MonthlyIncome >= $4,500 → Low Attrition Risk (22%)');
      }
    } else {
      steps.push('Node 1: OverTime == No → Follow left branch');
      if (tenure < 2 && satisfaction === 1) {
        steps.push('Leaf: Tenure < 2 yrs & Low Satisfaction → Elevated Risk (61%)');
        leaveRisk = true;
      } else {
        steps.push('Leaf: Stable tenure & workload → Likely to Stay (14% risk)');
      }
    }
    return { steps, leaveRisk };
  }, [overtime, satisfaction, tenure, income]);

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-300">
        Trace the interpretable Decision Tree split path based on employee workload, compensation, tenure, and satisfaction.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-4 p-4 rounded-xl border border-slate-800 bg-[#070B18]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">Works Overtime</span>
            <button
              type="button"
              onClick={() => setOvertime((v) => !v)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                overtime ? 'bg-[#7C3AED] text-white border-[#8B5CF6]' : 'bg-[#0B1020] text-slate-300 border-slate-700'
              }`}
            >
              {overtime ? 'Yes' : 'No'}
            </button>
          </div>
          <RangeControl label="Monthly Income ($)" value={income} min={2000} max={10000} step={250} onChange={setIncome} />
          <RangeControl label="Job Satisfaction (1–4)" value={satisfaction} min={1} max={4} step={1} onChange={setSatisfaction} />
          <RangeControl label="Years at Company" value={tenure} min={0} max={15} step={1} onChange={setTenure} />
        </div>
        <div className="p-5 rounded-xl border border-slate-800 bg-[#070B18] space-y-3">
          <div className="text-xs font-medium text-slate-400">Decision Tree Traversal</div>
          <ul className="space-y-2 text-xs font-mono text-slate-200">
            {path.steps.map((s) => (
              <li key={s} className="p-2.5 rounded-lg bg-[#0B1020] border border-slate-800">
                {s}
              </li>
            ))}
          </ul>
          <div
            className={`px-3 py-2 rounded-lg text-xs font-semibold ${
              path.leaveRisk ? 'bg-amber-950/60 text-amber-200 border border-amber-500/40' : 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40'
            }`}
          >
            Prediction: {path.leaveRisk ? 'Likely to Leave (Retention Action Recommended)' : 'Likely to Stay'}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. Spam Email Detection (Naive Bayes & SVM)                                */
/* -------------------------------------------------------------------------- */
const SPAM_KEYWORDS = ['free', 'winner', 'urgent', 'claim', 'click', 'offer', 'verify', 'lottery', 'prize', 'cash', 'limited'];

const SPAM_EXAMPLES = [
  'URGENT: Claim your FREE prize winner voucher now! Click link to verify cash transfer.',
  'Hi Kaviarasan, please share the updated CNN evaluation notebook before tomorrow standup.',
];

const SpamDemo: React.FC = () => {
  const [text, setText] = useState(SPAM_EXAMPLES[0]);
  const analysis = useMemo(() => {
    const tokens = text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
    const hits = tokens.filter((t) => SPAM_KEYWORDS.includes(t));
    const ratio = tokens.length ? hits.length / tokens.length : 0;
    const nbProb = Math.min(0.99, Math.max(0.03, +(0.08 + ratio * 2.4).toFixed(2)));
    const svmMargin = +((ratio - 0.1) * 6.5).toFixed(2);
    return { tokensCount: tokens.length, hits: Array.from(new Set(hits)), nbProb, svmMargin };
  }, [text]);

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-300">
        Compare Multinomial Naive Bayes probability against SVM hyperplane margin on tokenized email text.
      </p>
      <div className="flex flex-wrap gap-2">
        {SPAM_EXAMPLES.map((ex, i) => (
          <button
            key={ex}
            type="button"
            onClick={() => setText(ex)}
            className="px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#070B18] border border-slate-700 hover:border-slate-500 rounded-md cursor-pointer"
          >
            Load Sample {i + 1}
          </button>
        ))}
      </div>
      <textarea
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-3 text-sm bg-[#070B18] text-white border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/40"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-800 bg-[#070B18]">
          <div className="text-xs text-slate-400">Naive Bayes P(Spam)</div>
          <div className="text-2xl font-bold font-mono tabular-nums mt-1 text-white">
            {(analysis.nbProb * 100).toFixed(0)}%
          </div>
          <div className="text-xs font-medium mt-1 text-cyan-300">
            Class: {analysis.nbProb >= 0.5 ? 'Spam' : 'Ham (Legitimate)'}
          </div>
        </div>
        <div className="p-4 rounded-xl border border-slate-800 bg-[#070B18]">
          <div className="text-xs text-slate-400">SVM Decision Margin</div>
          <div className="text-2xl font-bold font-mono tabular-nums mt-1 text-white">
            {analysis.svmMargin >= 0 ? `+${analysis.svmMargin}` : analysis.svmMargin}
          </div>
          <div className="text-xs font-medium mt-1 text-violet-300">
            Class: {analysis.svmMargin >= 0 ? 'Spam (Positive Half-Space)' : 'Ham (Negative Half-Space)'}
          </div>
        </div>
      </div>
      <div className="text-xs text-slate-400">
        Tokenized ({analysis.tokensCount} tokens) · Triggered spam tokens:{' '}
        <span className="font-mono text-white">
          {analysis.hits.length ? analysis.hits.join(', ') : 'None'}
        </span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. Loan Approval Prediction (Logistic Regression)                          */
/* -------------------------------------------------------------------------- */
const LoanDemo: React.FC = () => {
  const [income, setIncome] = useState(5500);
  const [loanAmt, setLoanAmt] = useState(140);
  const [creditGood, setCreditGood] = useState(true);

  const prob = useMemo(() => {
    const z = -1.1 + (creditGood ? 2.4 : -1.8) + (income / 5000) * 0.9 - (loanAmt / 200) * 0.85;
    return +(1 / (1 + Math.exp(-z))).toFixed(2);
  }, [income, loanAmt, creditGood]);

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-300">
        Compute sigmoid approval probability from applicant income, loan amount (in $k), and credit history.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-4 p-4 rounded-xl border border-slate-800 bg-[#070B18]">
          <RangeControl label="Monthly Income ($)" value={income} min={1500} max={15000} step={250} onChange={setIncome} />
          <RangeControl label="Loan Amount ($ thousands)" value={loanAmt} min={40} max={450} step={10} onChange={setLoanAmt} />
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">Credit History Meets Guidelines</span>
            <button
              type="button"
              onClick={() => setCreditGood((v) => !v)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                creditGood ? 'bg-[#7C3AED] text-white border-[#8B5CF6]' : 'bg-[#0B1020] text-slate-300 border-slate-700'
              }`}
            >
              {creditGood ? '1 (Verified)' : '0 (Adverse)'}
            </button>
          </div>
        </div>
        <div className="p-5 rounded-xl border border-slate-800 bg-[#070B18] flex flex-col justify-center space-y-3">
          <div className="text-xs text-slate-400">Logistic Regression Sigmoid Output</div>
          <div className="text-3xl font-bold font-mono tabular-nums text-white">{(prob * 100).toFixed(0)}%</div>
          <div
            className={`inline-block px-3 py-1.5 rounded-lg text-xs font-semibold w-fit ${
              prob >= 0.5 ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40' : 'bg-red-950/60 text-red-300 border border-red-500/40'
            }`}
          >
            {prob >= 0.5 ? 'Loan Approved' : 'Loan Declined'}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 8. House Price Prediction (Linear Regression)                              */
/* -------------------------------------------------------------------------- */
const HousePriceDemo: React.FC = () => {
  const [sqft, setSqft] = useState(1850);
  const [bedrooms, setBedrooms] = useState(3);
  const [age, setAge] = useState(8);

  const estimate = useMemo(() => {
    const base = 45000;
    const areaContrib = sqft * 145;
    const bedContrib = bedrooms * 18500;
    const agePenalty = age * -1600;
    return Math.max(60000, base + areaContrib + bedContrib + agePenalty);
  }, [sqft, bedrooms, age]);

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-300">
        Estimate continuous property valuation with Linear Regression feature weights.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-4 p-4 rounded-xl border border-slate-800 bg-[#070B18]">
          <RangeControl label="Living Area (sq ft)" value={sqft} min={600} max={4500} step={50} onChange={setSqft} />
          <RangeControl label="Bedrooms" value={bedrooms} min={1} max={6} step={1} onChange={setBedrooms} />
          <RangeControl label="Building Age (years)" value={age} min={0} max={40} step={1} onChange={setAge} />
        </div>
        <div className="p-5 rounded-xl border border-slate-800 bg-[#070B18] flex flex-col justify-center space-y-2">
          <div className="text-xs text-slate-400">Estimated Market Price</div>
          <div className="text-3xl font-bold font-mono tabular-nums text-cyan-300">
            ${estimate.toLocaleString()}
          </div>
          <div className="text-xs font-mono text-slate-400 pt-2">
            ŷ = $45,000 + 145·sqft + 18,500·beds − 1,600·age
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 9. Movie Recommendation System (KNN)                                       */
/* -------------------------------------------------------------------------- */
const MOVIES = [
  { title: 'Inception', genre: 'Sci-Fi / Thriller', vec: [0.95, 0.88, 0.2, 0.9] },
  { title: 'Interstellar', genre: 'Sci-Fi / Drama', vec: [0.92, 0.65, 0.15, 0.94] },
  { title: 'The Matrix', genre: 'Sci-Fi / Action', vec: [0.9, 0.92, 0.1, 0.87] },
  { title: 'The Dark Knight', genre: 'Action / Crime', vec: [0.45, 0.95, 0.15, 0.91] },
  { title: 'Shutter Island', genre: 'Mystery / Thriller', vec: [0.35, 0.78, 0.1, 0.84] },
  { title: '3 Idiots', genre: 'Comedy / Drama', vec: [0.1, 0.25, 0.9, 0.89] },
  { title: 'Spirited Away', genre: 'Animation / Fantasy', vec: [0.6, 0.4, 0.55, 0.92] },
];

const MovieRecDemo: React.FC = () => {
  const [seed, setSeed] = useState(MOVIES[0].title);
  const [k, setK] = useState(3);

  const neighbors = useMemo(() => {
    const target = MOVIES.find((m) => m.title === seed) ?? MOVIES[0];
    return MOVIES.filter((m) => m.title !== target.title)
      .map((m) => {
        const dist = Math.sqrt(
          m.vec.reduce((acc, v, i) => acc + Math.pow(v - target.vec[i], 2), 0)
        );
        const similarity = Math.max(0, Math.round((1 - dist / 2) * 100));
        return { ...m, similarity };
      })
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, k);
  }, [seed, k]);

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-300">
        Select a seed title and neighborhood size K to compute nearest-neighbor movie recommendations.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <select
          value={seed}
          onChange={(e) => setSeed(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-700 rounded-lg bg-[#070B18] text-white"
        >
          {MOVIES.map((m) => (
            <option key={m.title} value={m.title}>
              {m.title} ({m.genre})
            </option>
          ))}
        </select>
        <div className="w-48">
          <RangeControl label="Neighbors (K)" value={k} min={2} max={5} step={1} onChange={setK} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {neighbors.map((n, idx) => (
          <div key={n.title} className="p-4 rounded-xl border border-slate-800 bg-[#070B18] space-y-1">
            <div className="text-xs font-mono text-cyan-300">Rank #{idx + 1} · {n.similarity}% match</div>
            <div className="text-sm font-semibold text-white">{n.title}</div>
            <div className="text-xs text-slate-400">{n.genre}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 10. Country Economic Analysis (KNN Classifier)                             */
/* -------------------------------------------------------------------------- */
const COUNTRIES = [
  { name: 'Germany', gdp: 52, literacy: 99, tier: 'Developed' },
  { name: 'Japan', gdp: 41, literacy: 99, tier: 'Developed' },
  { name: 'India', gdp: 10, literacy: 78, tier: 'Emerging' },
  { name: 'Brazil', gdp: 18, literacy: 94, tier: 'Emerging' },
  { name: 'Vietnam', gdp: 13, literacy: 95, tier: 'Emerging' },
  { name: 'Kenya', gdp: 6, literacy: 82, tier: 'Developing' },
];

const CountryEconDemo: React.FC = () => {
  const [gdp, setGdp] = useState(22);
  const [literacy, setLiteracy] = useState(88);

  const predicted = useMemo(() => {
    const ranked = COUNTRIES.map((c) => ({
      ...c,
      dist: Math.hypot(c.gdp - gdp, (c.literacy - literacy) * 0.8),
    }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 3);
    const counts: Record<string, number> = {};
    ranked.forEach((r) => {
      counts[r.tier] = (counts[r.tier] ?? 0) + 1;
    });
    const tier = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    return { tier, neighbors: ranked };
  }, [gdp, literacy]);

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-300">
        Adjust GDP per capita ($k PPP) and literacy rate (%) to classify an economic profile using K=3 Nearest Neighbors.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-4 p-4 rounded-xl border border-slate-800 bg-[#070B18]">
          <RangeControl label="GDP per Capita ($k PPP)" value={gdp} min={2} max={60} step={1} onChange={setGdp} />
          <RangeControl label="Literacy Rate (%)" value={literacy} min={60} max={100} step={1} onChange={setLiteracy} />
          <div className="pt-2 border-t border-slate-800">
            <div className="text-xs text-slate-400">KNN Classified Economic Tier</div>
            <div className="text-lg font-bold text-cyan-300 mt-0.5">{predicted.tier} Economy</div>
          </div>
        </div>
        <div className="p-4 rounded-xl border border-slate-800 bg-[#070B18]">
          <div className="text-xs font-medium text-slate-400 mb-2">Nearest Reference Economies</div>
          <ul className="space-y-2 text-xs font-mono">
            {predicted.neighbors.map((n) => (
              <li key={n.name} className="flex justify-between p-2 rounded-lg bg-[#0B1020] border border-slate-800">
                <span className="font-semibold text-white">{n.name}</span>
                <span className="text-slate-300">
                  ${n.gdp}k · {n.literacy}% · {n.tier}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const RangeControl: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (val: number) => void;
}> = ({ label, value, min, max, step, onChange }) => (
  <label className="block space-y-1.5">
    <div className="flex justify-between text-xs">
      <span className="font-medium text-slate-300">{label}</span>
      <span className="font-mono font-semibold text-white tabular-nums">{value}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-[#8B5CF6] cursor-pointer"
    />
  </label>
);
