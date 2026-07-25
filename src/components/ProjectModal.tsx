import React, { useState } from 'react';
import { X, ExternalLink, Github, CheckCircle2, Award, Zap, Layers, Smartphone, Monitor } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onBookSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onBookSimilar,
}) => {
  if (!project) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'simulator' | 'metrics' | 'architecture'>('overview');
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/80 border-b border-slate-800 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800/80">
              {project.categoryLabel}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Client: <strong className="text-slate-200">{project.client}</strong> ({project.year})
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          
          {/* Title & Tagline */}
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              {project.tagline}
            </p>
          </div>

          {/* Modal Tab Navigation */}
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto text-xs font-medium">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-slate-800 text-emerald-400 border border-slate-700 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Overview & Solution
            </button>
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'simulator'
                  ? 'bg-slate-800 text-emerald-400 border border-slate-700 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Interactive Preview Frame
            </button>
            <button
              onClick={() => setActiveTab('metrics')}
              className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'metrics'
                  ? 'bg-slate-800 text-emerald-400 border border-slate-700 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Metrics & ROI
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'architecture'
                  ? 'bg-slate-800 text-emerald-400 border border-slate-700 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Tech Stack & Palette
            </button>
          </div>

          {/* Tab 1: Overview & Solution */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Main Cover Image */}
              <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-950 border border-slate-800">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Problem vs Solution Split Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    The Challenge / Problem
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-emerald-900/60 space-y-2">
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    Our Design & Code Solution
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Features List */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-200">
                  Key Delivered Capabilities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {project.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Tab 2: Interactive Preview Frame */}
          {activeTab === 'simulator' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between bg-slate-950 p-2 rounded-xl border border-slate-800 text-xs">
                <span className="text-slate-400 font-medium">Device Frame View</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setDeviceMode('desktop')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                      deviceMode === 'desktop' ? 'bg-slate-800 text-slate-100 font-semibold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" /> Desktop
                  </button>
                  <button
                    onClick={() => setDeviceMode('mobile')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                      deviceMode === 'mobile' ? 'bg-slate-800 text-slate-100 font-semibold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" /> Mobile
                  </button>
                </div>
              </div>

              {/* Simulated Device Frame */}
              <div className="flex justify-center bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <div
                  className={`transition-all duration-300 rounded-xl overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl relative ${
                    deviceMode === 'desktop' ? 'w-full max-w-2xl aspect-video' : 'w-[280px] h-[480px] rounded-[30px] border-4 border-slate-800'
                  }`}
                >
                  {/* Fake Browser/Mobile Bar */}
                  <div className="bg-slate-950 px-3 py-2 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500/80"></span>
                      <span className="w-2 h-2 rounded-full bg-amber-500/80"></span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500/80"></span>
                    </div>
                    <span className="truncate max-w-[180px] text-slate-400 font-mono">
                      https://app.{project.id}.io
                    </span>
                    <span className="text-emerald-400">SSL 🔒</span>
                  </div>

                  {/* Frame Image Content */}
                  <div className="relative h-[calc(100%-32px)] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[1px] hover:backdrop-blur-0 transition-all flex items-end p-4">
                      <div className="bg-slate-950/90 border border-slate-800 p-3 rounded-xl text-xs space-y-1">
                        <div className="font-bold text-slate-200">{project.title} Preview</div>
                        <div className="text-slate-400 text-[11px]">Interactive prototype rendered in high resolution</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Metrics & ROI */}
          {activeTab === 'metrics' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-center">
                    <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight">
                      {m.value}
                    </div>
                    <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 text-xs">
                <div className="font-bold text-slate-200 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" /> Executive Summary & Outcome
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {project.longDescription}
                </p>
              </div>
            </div>
          )}

          {/* Tab 4: Tech Stack & Palette */}
          {activeTab === 'architecture' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Tech Tags */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400" /> Stack Architecture & Libraries
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Color Palette Display */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-400" /> UI Color Palette Tokens
                </h3>
                <div className="flex items-center gap-3">
                  {project.colorPalette.map((hex, idx) => (
                    <div key={idx} className="space-y-1.5 text-center">
                      <div
                        className="w-12 h-12 rounded-xl border border-slate-700 shadow-md transition-transform hover:scale-110"
                        style={{ backgroundColor: hex }}
                      ></div>
                      <div className="text-[10px] font-mono text-slate-400">{hex}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> Live Web Link
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <Github className="w-4 h-4" /> Source Repo
              </a>
            )}
          </div>

          <button
            onClick={() => {
              onClose();
              onBookSimilar(project.title);
            }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-slate-950 font-bold text-xs shadow-lg hover:opacity-95 transition-all cursor-pointer"
          >
            Book a Project Like This
          </button>
        </div>

      </div>
    </div>
  );
};
