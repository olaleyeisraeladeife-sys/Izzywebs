import React, { useState } from 'react';
import { ESTIMATOR_OPTIONS } from '../data/portfolioData';
import { Calculator, Check, Sparkles, Clock, ArrowRight, ShieldCheck } from 'lucide-react';

interface ProjectEstimatorProps {
  onBookWithEstimate: (estimateSummary: string, estimatorData: any) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({ onBookWithEstimate }) => {
  const [selectedType, setSelectedType] = useState('web');
  const [screens, setScreens] = useState(5);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['auth', 'dark_mode']);
  const [deliverySpeed, setDeliverySpeed] = useState('standard');

  const currentType = ESTIMATOR_OPTIONS.projectTypes.find((t) => t.id === selectedType) || ESTIMATOR_OPTIONS.projectTypes[0];
  const currentSpeed = ESTIMATOR_OPTIONS.deliverySpeeds.find((s) => s.id === deliverySpeed) || ESTIMATOR_OPTIONS.deliverySpeeds[0];

  // Calculate price and timeline dynamically
  const featurePriceSum = selectedFeatures.reduce((acc, featId) => {
    const found = ESTIMATOR_OPTIONS.features.find((f) => f.id === featId);
    return acc + (found ? found.price : 0);
  }, 0);

  const featureWeeksSum = selectedFeatures.reduce((acc, featId) => {
    const found = ESTIMATOR_OPTIONS.features.find((f) => f.id === featId);
    return acc + (found ? found.weeks : 0);
  }, 0);

  // Screen multiplier: $250 per additional screen beyond base 3
  const extraScreens = Math.max(0, screens - 3);
  const screenPrice = extraScreens * 220;
  const screenWeeks = extraScreens * 0.2;

  const rawPrice = (currentType.basePrice + featurePriceSum + screenPrice) * currentSpeed.multiplier;
  const rawWeeks = (currentType.baseWeeks + featureWeeksSum + screenWeeks) / (currentSpeed.id === 'sprint' ? 2 : currentSpeed.id === 'expedited' ? 1.33 : 1);

  const roundedMinPrice = Math.round((rawPrice * 0.9) / 100) * 100;
  const roundedMaxPrice = Math.round((rawPrice * 1.1) / 100) * 100;

  const formattedWeeks = `${Math.max(1, Math.round(rawWeeks * 10) / 10)} - ${Math.round((rawWeeks + 0.5) * 10) / 10} Weeks`;

  const toggleFeature = (featId: string) => {
    if (selectedFeatures.includes(featId)) {
      setSelectedFeatures(selectedFeatures.filter((id) => id !== featId));
    } else {
      setSelectedFeatures([...selectedFeatures, featId]);
    }
  };

  const handleBookWithCalculation = () => {
    const featureNames = selectedFeatures
      .map((fid) => ESTIMATOR_OPTIONS.features.find((f) => f.id === fid)?.name)
      .filter(Boolean)
      .join(', ');

    const summary = `Estimated Project Scope:\n• Type: ${currentType.name}\n• Screens/Pages: ${screens}\n• Features: ${featureNames || 'Core Only'}\n• Speed: ${currentSpeed.name}\n• Estimated Cost: $${roundedMinPrice.toLocaleString()} - $${roundedMaxPrice.toLocaleString()}\n• Estimated Timeline: ${formattedWeeks}`;

    const estimatorData = {
      projectType: currentType.name,
      screens,
      features: selectedFeatures.map((fid) => ESTIMATOR_OPTIONS.features.find((f) => f.id === fid)?.name || fid),
      speed: currentSpeed.name,
      estimatedCost: `$${roundedMinPrice.toLocaleString()} - $${roundedMaxPrice.toLocaleString()}`,
      estimatedTimeline: formattedWeeks,
    };

    onBookWithEstimate(summary, estimatorData);
  };

  return (
    <section id="estimator" className="py-20 bg-slate-950/90 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5" /> Interactive Cost & Timeline Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Estimate Your Project Investment
          </h2>
          <p className="text-sm text-slate-400">
            Configure your product parameters to get instant transparent pricing & delivery estimates.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Configurator Left Column */}
          <div className="lg:col-span-7 space-y-6 bg-slate-900/80 p-6 sm:p-8 rounded-2xl border border-slate-800 backdrop-blur-xl">
            
            {/* 1. Project Type */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                1. Select Project Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ESTIMATOR_OPTIONS.projectTypes.map((type) => {
                  const isSelected = selectedType === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-slate-800 border-emerald-500 text-slate-100 ring-2 ring-emerald-500/20 font-semibold'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-400'
                      }`}
                    >
                      <span className="text-xs font-bold text-slate-200">{type.name}</span>
                      <span className="text-[11px] text-emerald-400 mt-1">From ${type.basePrice.toLocaleString()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Number of Screens/Pages */}
            <div className="space-y-3 pt-4 border-t border-slate-800/80">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  2. Number of Custom Screens / Pages
                </label>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2.5 py-0.5 rounded border border-emerald-800">
                  {screens} {screens === 1 ? 'Screen' : 'Screens'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={25}
                value={screens}
                onChange={(e) => setScreens(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-950 rounded-lg cursor-pointer h-2"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1 Screen (Landing Page)</span>
                <span>10 Screens</span>
                <span>25+ Screens (Full Platform)</span>
              </div>
            </div>

            {/* 3. Add-on Features */}
            <div className="space-y-3 pt-4 border-t border-slate-800/80">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                3. Add-on Technical Features
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ESTIMATOR_OPTIONS.features.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-3 rounded-xl border text-xs text-left transition-all cursor-pointer flex items-center justify-between ${
                        isChecked
                          ? 'bg-emerald-950/70 border-emerald-500 text-emerald-200'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-400'
                      }`}
                    >
                      <span className="font-medium">{feat.name}</span>
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${isChecked ? 'bg-emerald-500 border-emerald-400 text-slate-950' : 'border-slate-700'}`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Delivery Speed */}
            <div className="space-y-3 pt-4 border-t border-slate-800/80">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                4. Delivery Speed & Urgency
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ESTIMATOR_OPTIONS.deliverySpeeds.map((spd) => {
                  const isSelected = deliverySpeed === spd.id;
                  return (
                    <button
                      key={spd.id}
                      onClick={() => setDeliverySpeed(spd.id)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-slate-800 border-emerald-500 text-slate-100 font-semibold shadow-md'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-400'
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-200">{spd.name}</div>
                      <div className="text-[10px] text-slate-400 mt-1">{spd.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Results Summary Box Right Column */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-28 rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-xl">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" /> Instant Estimate Summary
                </span>
                <span className="text-[11px] font-mono bg-slate-950 text-emerald-400 border border-slate-800 px-2 py-0.5 rounded">
                  Live Calculated
                </span>
              </div>

              {/* Price Range */}
              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-medium block">Estimated Investment Range</span>
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight">
                  ${roundedMinPrice.toLocaleString()} - ${roundedMaxPrice.toLocaleString()}
                </div>
                <p className="text-[11px] text-slate-500">Includes Figma wireframes, UI design, React/Tailwind code & 30-day warranty.</p>
              </div>

              {/* Estimated Timeline */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                  <Clock className="w-4 h-4 text-indigo-400" /> Estimated Production Duration:
                </div>
                <div className="text-lg font-bold text-slate-200">
                  {formattedWeeks}
                </div>
              </div>

              {/* Scope Breakdown list */}
              <div className="space-y-2 text-xs text-slate-300">
                <div className="font-semibold text-slate-200">Selected Scope Breakdown:</div>
                <div className="space-y-1.5 pl-2 text-slate-400">
                  <div>• Project Type: <strong className="text-slate-200">{currentType.name}</strong></div>
                  <div>• Custom Views: <strong className="text-slate-200">{screens} Screens</strong></div>
                  <div>• Selected Features: <strong className="text-slate-200">{selectedFeatures.length} Add-ons</strong></div>
                  <div>• Urgency Level: <strong className="text-slate-200">{currentSpeed.name}</strong></div>
                </div>
              </div>

              {/* Guarantee */}
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-900/60 text-emerald-300 text-xs flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Price lock guarantee when booked within 14 days.</span>
              </div>

              {/* Action CTA */}
              <button
                onClick={handleBookWithCalculation}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 text-slate-950 font-bold text-xs shadow-xl hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Book Call with this Estimate Attached
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
