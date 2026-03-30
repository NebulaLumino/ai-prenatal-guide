'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

const accent = 'sky';

const accentColors: Record<string, string> = {
  rose: 'border-rose-500 focus:ring-rose-500',
  sky: 'border-sky-500 focus:ring-sky-500',
  green: 'border-green-500 focus:ring-green-500',
  amber: 'border-amber-500 focus:ring-amber-500',
  indigo: 'border-indigo-500 focus:ring-indigo-500',
  purple: 'border-purple-500 focus:ring-purple-500',
  teal: 'border-teal-500 focus:ring-teal-500',
  red: 'border-red-500 focus:ring-red-500',
  blue: 'border-blue-500 focus:ring-blue-500',
  fuchsia: 'border-fuchsia-500 focus:ring-fuchsia-500',
};
const accentText: Record<string, string> = {
  rose: 'text-rose-400', sky: 'text-sky-400', green: 'text-green-400',
  amber: 'text-amber-400', indigo: 'text-indigo-400', purple: 'text-purple-400',
  teal: 'text-teal-400', red: 'text-red-400', blue: 'text-blue-400', fuchsia: 'text-fuchsia-400',
};
const accentBg: Record<string, string> = {
  rose: 'bg-rose-500', sky: 'bg-sky-500', green: 'bg-green-500',
  amber: 'bg-amber-500', indigo: 'bg-indigo-500', purple: 'bg-purple-500',
  teal: 'bg-teal-500', red: 'bg-red-500', blue: 'bg-blue-500', fuchsia: 'bg-fuchsia-500',
};

export default function PrenatalGuidePage() {
  const [dueDate, setDueDate] = useState('');
  const [trimester, setTrimester] = useState('First Trimester');
  const [healthStatus, setHealthStatus] = useState('');
  const [preferences, setPreferences] = useState('');
  const [birthPlan, setBirthPlan] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!dueDate.trim()) { setError('Please enter your due date.'); return; }
    setError(''); setLoading(true); setOutput('');
    const prompt = `Create a comprehensive prenatal care guide and birth plan for someone with:
- Due Date: ${dueDate}
- Current Trimester: ${trimester}
- Health Status: ${healthStatus || 'Normal, healthy pregnancy'}
- Preferences: ${preferences || 'Standard care'}
- Birth Plan: ${birthPlan || 'No specific preferences stated'}

Include: weekly care checklist for current trimester, nutrition and supplement guidance, exercise recommendations, warning signs to monitor, birth preferences template, postpartum preparation, and mental health support resources.`;
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.content);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className={`inline-block px-4 py-1.5 rounded-full ${accentBg[accent]} bg-opacity-20 border border-${accent}-500/30 mb-4`}>
            <span className={`text-sm font-medium ${accentText[accent]}`}>AI-Powered Generator</span>
          </div>
          <h1 className="text-4xl font-bold mb-3">Prenatal Care Guide & Birth Plan</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Build a personalized prenatal care roadmap and birth preferences plan tailored to your pregnancy journey.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 space-y-5">
            <h2 className={`text-lg font-semibold ${accentText[accent]} border-b border-gray-700 pb-2`}>Your Pregnancy Profile</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Due Date *</label>
                <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)}
                  className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 ${accentColors[accent]} transition`} />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Current Trimester</label>
                <select value={trimester} onChange={e => setTrimester(e.target.value)}
                  className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 ${accentColors[accent]} transition`}>
                  <option>First Trimester</option><option>Second Trimester</option><option>Third Trimester</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Health Status</label>
              <input type="text" value={healthStatus} onChange={e => setHealthStatus(e.target.value)} placeholder="e.g., Gestational diabetes, hypertension, normal..."
                className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${accentColors[accent]} transition`} />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Care Preferences</label>
              <textarea value={preferences} onChange={e => setPreferences(e.target.value)} rows={2} placeholder="Midwife vs OB, hospital vs birth center, any preferences..."
                className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${accentColors[accent]} transition resize-none`} />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Birth Plan Preferences</label>
              <textarea value={birthPlan} onChange={e => setBirthPlan(e.target.value)} rows={2} placeholder="Pain management, delivery team wishes, delayed cord clamping, etc..."
                className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${accentColors[accent]} transition resize-none`} />
            </div>
            {error && <div className="bg-red-900/30 border border-red-700/50 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
            <button onClick={handleGenerate} disabled={loading}
              className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-200 ${loading ? 'bg-gray-700 cursor-not-allowed' : `${accentBg[accent]} hover:opacity-90 hover:scale-[1.01] active:scale-[0.99]`}`}>
              {loading ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Generating...</span> : '✨ Generate Prenatal Guide'}
            </button>
          </div>
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 flex flex-col">
            <h2 className={`text-lg font-semibold ${accentText[accent]} border-b border-gray-700 pb-2 mb-4`}>Your Personalized Guide</h2>
            <div className="flex-1 overflow-auto">
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              : <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <svg className="w-16 h-16 mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                  <p className="text-center text-sm">Your prenatal guide<br/>will appear here.</p>
                </div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
