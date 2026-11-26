import React, { useState, useEffect, useMemo } from 'react';
import { Calculator, Sprout, Info, Phone, ShoppingBag } from 'lucide-react';
import { img, whatsappUrl } from '../utils/assets';

const PLANT_PRESETS = [
  { id: 'vegetables', label: 'Vegetables & Kitchen Greens', defaultDepth: 8 },
  { id: 'flowers', label: 'Flowers & Ornamentals', defaultDepth: 5 },
  { id: 'lawn', label: 'Lawns & Grass Turf', defaultDepth: 2 },
  { id: 'trees', label: 'Fruit Trees & Orchards', defaultDepth: 12 },
  { id: 'nursery', label: 'Seedlings & Nurseries', defaultDepth: 4 },
];

const SOIL_TYPES = [
  {
    id: 'average',
    label: 'Loamy / Balanced Soil',
    multiplier: 1.0,
    advice:
      'Loamy soil provides a balanced foundation. Mixing in organic compost replenishes beneficial microbes and maintains steady nutrient release.',
  },
  {
    id: 'clay',
    label: 'Clay Soil (Heavy, Poor Drainage)',
    multiplier: 1.25,
    advice:
      'Heavy clay compacts easily and traps water. Incorporating 25% extra compost plus Dahaiyya opens pore spaces so roots breathe and drain cleanly.',
  },
  {
    id: 'sandy',
    label: 'Sandy Soil (Dry, Fast Draining)',
    multiplier: 1.15,
    advice:
      'Sandy soil loses moisture and nutrients rapidly. Rich compost acts like a natural sponge, boosting water-holding capacity around active roots.',
  },
];

function computeBagBreakdown(totalKg) {
  let remaining = totalKg;
  const bags20 = Math.floor(remaining / 20);
  remaining %= 20;

  let bags10 = 0;
  let bags5 = 0;

  if (remaining > 15) {
    return { bags20: bags20 + 1, bags10: 0, bags5: 0 };
  }
  if (remaining > 10) {
    bags10 = 1;
    bags5 = 1;
  } else if (remaining > 5) {
    bags10 = 1;
  } else if (remaining > 0) {
    bags5 = 1;
  }

  return { bags20, bags10, bags5 };
}

export default function SoilCalculator() {
  const [area, setArea] = useState(12);
  const [depth, setDepth] = useState(8);
  const [plantType, setPlantType] = useState('vegetables');
  const [soilType, setSoilType] = useState('average');

  useEffect(() => {
    const preset = PLANT_PRESETS.find((p) => p.id === plantType);
    if (preset) setDepth(preset.defaultDepth);
  }, [plantType]);

  const activeSoil = useMemo(
    () => SOIL_TYPES.find((s) => s.id === soilType) || SOIL_TYPES[0],
    [soilType]
  );

  const activePlant = useMemo(
    () => PLANT_PRESETS.find((p) => p.id === plantType) || PLANT_PRESETS[0],
    [plantType]
  );

  const estimatedKg = useMemo(() => {
    const volume = area * (depth / 100);
    return Math.max(5, Math.ceil(volume * 600 * activeSoil.multiplier));
  }, [area, depth, activeSoil]);

  const bagPlan = useMemo(() => computeBagBreakdown(estimatedKg), [estimatedKg]);

  const bagSummaryText = [
    bagPlan.bags20 > 0 ? `${bagPlan.bags20} × 20 KG` : null,
    bagPlan.bags10 > 0 ? `${bagPlan.bags10} × 10 KG` : null,
    bagPlan.bags5 > 0 ? `${bagPlan.bags5} × 5 KG` : null,
  ]
    .filter(Boolean)
    .join(' + ');

  return (
    <section id="calculator" className="py-16 md:py-24 bg-primary-950 text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06] bg-cover bg-center"
        style={{ backgroundImage: `url('${img('Images/Compost10KG.jpg')}')` }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <div className="section-eyebrow bg-white/10 text-harvest-300 border-white/15 mb-4">
              <Calculator size={14} />
              <span>Soil Volume Estimator</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-3 leading-tight">
              Interactive Compost Calculator
            </h2>
            <p className="text-primary-200/90 text-sm sm:text-base leading-relaxed">
              Estimate the exact weight and optimal bag combination of Saruliyadda Organic Compost for your garden bed or orchard.
            </p>
          </div>

          <div className="bg-white/[0.07] backdrop-blur-xl border border-white/15 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Controls */}
              <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
                <div>
                  <label
                    htmlFor="calc-plant"
                    className="block text-xs font-semibold text-primary-200 mb-2 uppercase tracking-wider"
                  >
                    What Are You Growing?
                  </label>
                  <select
                    id="calc-plant"
                    value={plantType}
                    onChange={(e) => setPlantType(e.target.value)}
                    className="w-full bg-primary-900/90 rounded-xl px-4 py-3 border border-white/20 focus:border-harvest-300 outline-none text-white font-medium text-sm transition-colors cursor-pointer"
                  >
                    {PLANT_PRESETS.map((p) => (
                      <option key={p.id} value={p.id} className="bg-primary-900 text-white">
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="calc-soil"
                    className="block text-xs font-semibold text-primary-200 mb-2 uppercase tracking-wider"
                  >
                    Existing Soil Condition
                  </label>
                  <select
                    id="calc-soil"
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                    className="w-full bg-primary-900/90 rounded-xl px-4 py-3 border border-white/20 focus:border-harvest-300 outline-none text-white font-medium text-sm transition-colors cursor-pointer"
                  >
                    {SOIL_TYPES.map((s) => (
                      <option key={s.id} value={s.id} className="bg-primary-900 text-white">
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="calc-area"
                      className="block text-xs font-semibold text-primary-200 mb-2 uppercase tracking-wider"
                    >
                      Bed Area (m&sup2;)
                    </label>
                    <div className="flex items-center bg-primary-900/90 rounded-xl px-3.5 py-2.5 border border-white/20 focus-within:border-harvest-300">
                      <input
                        id="calc-area"
                        type="number"
                        min="1"
                        max="10000"
                        value={area}
                        onChange={(e) => setArea(Math.max(1, Number(e.target.value) || 1))}
                        className="bg-transparent w-full outline-none font-bold text-lg text-white"
                      />
                      <span className="text-primary-300 text-xs font-semibold ml-1">m&sup2;</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="calc-depth"
                      className="block text-xs font-semibold text-primary-200 mb-2 uppercase tracking-wider"
                    >
                      Layer Depth (cm)
                    </label>
                    <div className="flex items-center bg-primary-900/90 rounded-xl px-3.5 py-2.5 border border-white/20 focus-within:border-harvest-300">
                      <input
                        id="calc-depth"
                        type="number"
                        min="1"
                        max="40"
                        value={depth}
                        onChange={(e) => setDepth(Math.max(1, Math.min(40, Number(e.target.value) || 1)))}
                        className="bg-transparent w-full outline-none font-bold text-lg text-white"
                      />
                      <span className="text-primary-300 text-xs font-semibold ml-1">cm</span>
                    </div>
                  </div>
                </div>

                {/* Live Bed Profile Visualizer */}
                <div className="bg-primary-900/70 border border-white/10 rounded-2xl p-4">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-primary-200 uppercase tracking-wider mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Sprout size={14} className="text-harvest-300" />
                      Soil Cross-Section
                    </span>
                    <span className="font-mono text-primary-300">
                      {area} m&sup2; &times; {depth} cm
                    </span>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-white/15 bg-[#2A1B12]">
                    <div className="bg-primary-950/70 px-3 py-2 flex justify-around items-end border-b border-emerald-500/20">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Sprout
                          key={i}
                          size={Math.min(24, 15 + Math.floor(depth / 3))}
                          className="text-emerald-400"
                        />
                      ))}
                    </div>
                    <div
                      className="bg-[#5D3F24] transition-all duration-300 flex items-center justify-between px-3 py-1.5 border-b border-black/25"
                      style={{ height: `${Math.min(72, 28 + depth * 2.5)}px` }}
                    >
                      <span className="text-[10px] font-mono font-bold text-amber-100">
                        SARULIYADDA COMPOST ({depth} cm)
                      </span>
                    </div>
                    <div className="bg-[#29190E] px-3 py-2 flex items-center justify-between">
                      <span className="text-[10px] font-mono font-semibold text-amber-200/70 uppercase">
                        BASE: {soilType} SOIL
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Output & Recommended Order */}
              <div className="lg:col-span-7 bg-white text-primary-950 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-elevated">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-stone-400">
                      Recommended Quantity
                    </span>
                    <span className="text-xs font-semibold text-primary-700 bg-primary-50 px-3 py-1 rounded-full border border-primary-100">
                      {activePlant.label}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 my-2">
                    <span className="font-serif text-5xl sm:text-6xl font-bold text-primary-950 tracking-tight">
                      {estimatedKg}
                    </span>
                    <span className="text-xl sm:text-2xl font-bold text-primary-600">KG</span>
                  </div>

                  {/* Smart Pack Breakdown */}
                  <div className="bg-cream rounded-2xl p-4 border border-stone-200/80 my-5">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2.5">
                      Optimal Pack Combination
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {bagPlan.bags20 > 0 && (
                        <div className="bg-white border border-primary-200 rounded-xl px-4 py-2.5 shadow-sm">
                          <span className="block text-lg font-bold text-primary-950">
                            {bagPlan.bags20} &times; 20 KG
                          </span>
                          <span className="text-[11px] text-stone-500 font-medium">Estate Pack</span>
                        </div>
                      )}
                      {bagPlan.bags10 > 0 && (
                        <div className="bg-white border border-primary-200 rounded-xl px-4 py-2.5 shadow-sm">
                          <span className="block text-lg font-bold text-primary-950">
                            {bagPlan.bags10} &times; 10 KG
                          </span>
                          <span className="text-[11px] text-stone-500 font-medium">Garden Pack</span>
                        </div>
                      )}
                      {bagPlan.bags5 > 0 && (
                        <div className="bg-white border border-primary-200 rounded-xl px-4 py-2.5 shadow-sm">
                          <span className="block text-lg font-bold text-primary-950">
                            {bagPlan.bags5} &times; 5 KG
                          </span>
                          <span className="text-[11px] text-stone-500 font-medium">Home Pack</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Agronomic Advice */}
                  <div className="bg-primary-50/80 rounded-2xl p-4 border border-primary-100 mb-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary-800 mb-1.5 flex items-center gap-1.5">
                      <Info size={14} className="text-primary-600" />
                      Agronomic Tip for {activeSoil.label}
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {activeSoil.advice}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl(
                      `Ayubowan! Based on the Saruliyadda Soil Calculator for ${area} m² (${activePlant.label}, ${activeSoil.label}), I need ~${estimatedKg} KG of organic compost (${bagSummaryText}). Please let me know availability and delivery options.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp flex-1 py-3.5 text-sm font-bold"
                  >
                    <Phone size={16} />
                    <span>Order Estimate via WhatsApp</span>
                  </a>
                  <a
                    href="#products"
                    className="btn-secondary flex-1 py-3.5 text-sm font-semibold"
                  >
                    <ShoppingBag size={16} />
                    <span>View Compost Bags</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
