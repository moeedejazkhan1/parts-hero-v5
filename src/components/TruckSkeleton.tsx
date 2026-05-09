import { useState, useCallback, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Eye, Layers } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export interface SkeletonZone {
  id: string;
  label: string;
  description: string;
  pathD: string;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  r?: number;
  rect?: { x: number; y: number; width: number; height: number; rx?: number };
}

interface TruckSkeletonProps {
  onZoneClick: (zoneId: string, zoneName: string) => void;
  activeZone?: string | null;
}

const zones: SkeletonZone[] = [
  { id: 'engine-hood', label: 'Engine / Hood', description: 'Engine blocks, gaskets, fuel injection', pathD: 'M 280 200 L 280 130 L 460 130 L 460 200 Z' },
  { id: 'cab', label: 'Cab', description: 'Seats, mirrors, HVAC, electrical', pathD: 'M 80 280 L 80 140 L 270 140 L 270 280 Z' },
  { id: 'exhaust-def', label: 'Exhaust / DEF', description: 'DPF, DOC, SCR, aftertreatment', pathD: 'M 360 210 L 360 240 L 500 240 L 500 210 Z' },
  { id: 'frame-chassis', label: 'Frame / Chassis', description: 'Frame rails, crossmembers, mounting', pathD: 'M 70 290 L 730 290 L 730 310 L 70 310 Z' },
  { id: 'front-axle', label: 'Front Axle / Steering', description: 'Steering gear, tie rods, king pins', pathD: 'M 140 320 L 140 280 L 220 280 L 220 320 Z' },
  { id: 'rear-axle', label: 'Rear Axle / Drivetrain', description: 'Differential, driveshaft, U-joints', pathD: 'M 520 320 L 520 280 L 650 280 L 650 320 Z' },
  { id: 'brakes', label: 'Brakes', description: 'Air disc, drum, slack adjusters, ABS', pathD: 'M 130 330 L 230 330 L 230 350 L 130 350 Z' },
  { id: 'suspension', label: 'Suspension', description: 'Air springs, shocks, leaf springs', pathD: 'M 240 300 L 500 300 L 500 320 L 240 320 Z' },
  { id: 'fifth-wheel', label: 'Fifth Wheel / Coupling', description: 'Fifth wheels, king pins, sliders', pathD: 'M 620 250 L 620 220 L 680 220 L 680 250 Z' },
  { id: 'fuel-tank', label: 'Fuel Tank', description: 'Fuel tanks, caps, straps, senders', pathD: 'M 480 260 L 480 230 L 560 230 L 560 260 Z' },
  { id: 'electrical', label: 'Electrical / Lights', description: 'Alternators, starters, LED lighting', pathD: 'M 90 180 L 90 150 L 140 150 L 140 180 Z' },
  { id: 'cooling', label: 'Cooling', description: 'Radiator, coolant, thermostat, fan clutch', pathD: 'M 280 125 L 280 90 L 380 90 L 380 125 Z' },
];

export default function TruckSkeleton({ onZoneClick, activeZone }: TruckSkeletonProps) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [xrayMode, setXrayMode] = useState(false);
  const [zoom, setZoom] = useState(1);
  const svgRef = useRef<SVGSVGElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  const handleZoomIn = () => setZoom(z => Math.min(z + 0.2, 2));
  const handleZoomOut = () => setZoom(z => Math.max(z - 0.2, 0.6));
  const handleReset = () => { setZoom(1); setXrayMode(false); };

  // Color tokens
  const gridStroke = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.03)';
  const outlineStroke = isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.15)';
  const windshieldFill = isLight ? 'rgba(59,130,246,0.08)' : 'rgba(0,217,255,0.05)';
  const bumperFill = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.03)';
  const zoneLabelDefault = isLight ? 'rgba(75,85,99,0.6)' : 'rgba(255,255,255,0.5)';
  const zoneLabelActive = isLight ? '#2563EB' : '#00D9FF';
  const descDefault = isLight ? 'rgba(107,114,128,0.5)' : 'rgba(255,255,255,0.25)';
  const descActive = isLight ? 'rgba(75,85,99,0.8)' : 'rgba(255,255,255,0.7)';
  const zoneFillDefault = isLight ? 'rgba(59,130,246,0.04)' : 'rgba(0,217,255,0.02)';
  const zoneFillHover = isLight ? 'rgba(59,130,246,0.10)' : 'rgba(0,217,255,0.08)';
  const zoneFillActive = isLight ? 'rgba(59,130,246,0.18)' : 'rgba(0,217,255,0.15)';
  const zoneStrokeDefault = isLight ? 'rgba(59,130,246,0.25)' : 'rgba(0,217,255,0.15)';
  const zoneStrokeHover = isLight ? 'rgba(59,130,246,0.5)' : 'rgba(0,217,255,0.6)';
  const zoneStrokeActive = isLight ? '#2563EB' : '#00D9FF';
  const tooltipBg = isLight ? 'bg-white/95 border-gray-200 shadow-lg' : 'bg-black/90 border-cyan-500/30';
  const tooltipTitle = isLight ? 'text-blue-600' : 'text-cyan-400';
  const tooltipBody = isLight ? 'text-gray-600' : 'text-gray-400';
  const tooltipHint = isLight ? 'text-gray-400' : 'text-gray-500';
  const mobileHint = isLight ? 'text-gray-400' : 'text-gray-600';

  // X-ray ghost effect — the outline becomes semi-transparent and inner components glow
  const xrayOpacity = xrayMode ? 0.35 : 1;
  
  return (
    <div className="relative w-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div className="flex items-center gap-1.5">
          <button onClick={handleZoomIn} className={`p-1.5 rounded-lg transition-all ${isLight ? 'bg-gray-100 hover:bg-gray-200 text-gray-700' : 'bg-white/10 hover:bg-white/20 text-gray-300'}`} title="Zoom In"><ZoomIn className="w-4 h-4" /></button>
          <button onClick={handleZoomOut} className={`p-1.5 rounded-lg transition-all ${isLight ? 'bg-gray-100 hover:bg-gray-200 text-gray-700' : 'bg-white/10 hover:bg-white/20 text-gray-300'}`} title="Zoom Out"><ZoomOut className="w-4 h-4" /></button>
          <button onClick={handleReset} className={`p-1.5 rounded-lg transition-all ${isLight ? 'bg-gray-100 hover:bg-gray-200 text-gray-700' : 'bg-white/10 hover:bg-white/20 text-gray-300'}`} title="Reset View"><RotateCcw className="w-4 h-4" /></button>
          <span className={`text-[10px] px-2 py-1 rounded-md ${isLight ? 'bg-gray-100 text-gray-500' : 'bg-white/5 text-gray-400'} font-mono`}>{Math.round(zoom * 100)}%</span>
        </div>
        <button
          onClick={() => setXrayMode(!xrayMode)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${xrayMode ? (isLight ? 'bg-blue-600 text-white' : 'bg-cyan-500 text-black') : (isLight ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'bg-white/10 text-gray-400 hover:bg-white/20')}`}
        >
          <Layers className="w-3.5 h-3.5" /> {xrayMode ? 'X-Ray ON' : 'X-Ray View'}
        </button>
      </div>

      <div className="overflow-x-auto -mx-4 lg:-mx-6 px-4 lg:px-6 pb-2">
        <svg
          ref={svgRef}
          viewBox="0 0 800 420"
          className="w-full min-w-[320px] max-w-[900px] h-auto mx-auto"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center', transition: 'transform 0.3s ease' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredZone(null)}
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke={gridStroke} strokeWidth="0.5" />
            </pattern>
            {/* Glow filter for x-ray mode */}
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            {/* Inner glow for components */}
            <radialGradient id="interiorGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={isLight ? '#3B82F6' : '#06B6D4'} stopOpacity="0.2" />
              <stop offset="100%" stopColor={isLight ? '#3B82F6' : '#06B6D4'} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="800" height="420" fill="transparent" />
          <rect width="800" height="420" fill="url(#grid)" />

          {/* ═══ MAIN TRUCK OUTLINE — Ghost / X-Ray Effect ═══ */}
          <g stroke={outlineStroke} strokeWidth="1.5" fill="none" opacity={xrayOpacity}>
            {/* Cab */}
            <path d="M 80 280 L 80 140 Q 80 120 100 120 L 270 120 Q 290 120 290 140 L 290 280 Z" />
            {/* Windshield */}
            <path d="M 95 145 L 275 145 L 275 180 L 95 180 Z" fill={windshieldFill} />
            {/* Engine hood */}
            <path d="M 295 280 L 295 130 Q 295 115 315 115 L 460 115 Q 480 115 480 130 L 480 200 Q 480 210 470 210 L 470 280 Z" />
            {/* Hood line */}
            <line x1="295" y1="155" x2="475" y2="155" />
            {/* Sleeper */}
            <path d="M 485 280 L 485 140 L 600 140 L 600 280 Z" />
            {/* Rear body */}
            <path d="M 605 280 L 605 150 L 730 150 L 730 280 Z" />
            {/* Frame rails */}
            <line x1="70" y1="290" x2="740" y2="290" strokeWidth="2" />
            <line x1="70" y1="305" x2="740" y2="305" strokeWidth="2" />
            {/* Wheels */}
            <circle cx="160" cy="330" r="35" />
            <circle cx="160" cy="330" r="20" />
            <circle cx="480" cy="330" r="30" />
            <circle cx="480" cy="330" r="15" />
            <circle cx="585" cy="330" r="30" />
            <circle cx="585" cy="330" r="15" />
            <circle cx="690" cy="330" r="30" />
            <circle cx="690" cy="330" r="15" />
            {/* Axle lines */}
            <line x1="160" y1="290" x2="160" y2="330" strokeDasharray="3 3" />
            <line x1="480" y1="290" x2="480" y2="330" strokeDasharray="3 3" />
            <line x1="585" y1="290" x2="585" y2="330" strokeDasharray="3 3" />
            <line x1="690" y1="290" x2="690" y2="330" strokeDasharray="3 3" />
            {/* Bumper */}
            <path d="M 75 280 L 60 295 L 60 310 L 80 310 Z" fill={bumperFill} />
          </g>

          {/* ═══ INTERIOR COMPONENT GHOST LINES — Visible in X-Ray Mode ═══ */}
          {xrayMode && (
            <g stroke={isLight ? 'rgba(59,130,246,0.25)' : 'rgba(6,182,212,0.3)'} strokeWidth="1" fill="none" strokeDasharray="4 4">
              {/* Engine block ghost */}
              <rect x="310" y="160" width="130" height="60" rx="4" fill="url(#interiorGlow)" />
              <text x="375" y="192" textAnchor="middle" fill={isLight ? 'rgba(59,130,246,0.5)' : 'rgba(6,182,212,0.6)'} fontSize="9" fontWeight="600">ENGINE</text>
              {/* Transmission ghost */}
              <rect x="320" y="235" width="80" height="35" rx="3" fill="url(#interiorGlow)" />
              <text x="360" y="257" textAnchor="middle" fill={isLight ? 'rgba(59,130,246,0.5)' : 'rgba(6,182,212,0.6)'} fontSize="8">TRANSMISSION</text>
              {/* Driveshaft ghost */}
              <line x1="400" y1="252" x2="560" y2="252" />
              {/* Differential ghost */}
              <circle cx="585" cy="252" r="20" fill="url(#interiorGlow)" />
              <text x="585" y="256" textAnchor="middle" fill={isLight ? 'rgba(59,130,246,0.5)' : 'rgba(6,182,212,0.6)'} fontSize="7">DIFF</text>
              {/* Radiator ghost */}
              <rect x="295" y="135" width="100" height="20" rx="2" fill="url(#interiorGlow)" />
              <text x="345" y="148" textAnchor="middle" fill={isLight ? 'rgba(59,130,246,0.5)' : 'rgba(6,182,212,0.6)'} fontSize="7">RADIATOR</text>
              {/* Steering gear ghost */}
              <rect x="100" y="245" width="50" height="25" rx="2" fill="url(#interiorGlow)" />
              <text x="125" y="261" textAnchor="middle" fill={isLight ? 'rgba(59,130,246,0.5)' : 'rgba(6,182,212,0.6)'} fontSize="7">STEERING</text>
              {/* Alternator ghost */}
              <circle cx="325" cy="145" r="10" fill="url(#interiorGlow)" />
              <text x="325" y="149" textAnchor="middle" fill={isLight ? 'rgba(59,130,246,0.5)' : 'rgba(6,182,212,0.6)'} fontSize="6">ALT</text>
            </g>
          )}

          {/* ═══ ZONE HOTSPOTS ═══ */}
          {zones.map((zone) => {
            const isHovered = hoveredZone === zone.id;
            const isActive = activeZone === zone.id;

            return (
              <g
                key={zone.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredZone(zone.id)}
                onMouseLeave={() => setHoveredZone(null)}
                onClick={() => onZoneClick(zone.id, zone.label)}
              >
                {/* Hit area with enhanced glow */}
                <path
                  d={zone.pathD}
                  fill={isActive ? zoneFillActive : isHovered ? zoneFillHover : zoneFillDefault}
                  stroke={isActive ? zoneStrokeActive : isHovered ? zoneStrokeHover : zoneStrokeDefault}
                  strokeWidth={isActive ? 2.5 : isHovered ? 2 : 1}
                  strokeDasharray={xrayMode ? '2 3' : isActive ? 'none' : '4 3'}
                  rx="8"
                  style={{ transition: 'all 0.2s ease' }}
                  filter={isHovered || isActive ? 'url(#glow)' : undefined}
                />

                {/* Zone label */}
                <text
                  x={getZoneCenter(zone).x}
                  y={getZoneCenter(zone).y - 6}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={isActive || isHovered ? zoneLabelActive : zoneLabelDefault}
                  fontSize="10"
                  fontWeight="600"
                  style={{ transition: 'all 0.2s ease', pointerEvents: 'none' }}
                >
                  {zone.label}
                </text>

                {/* Part count hint */}
                <text
                  x={getZoneCenter(zone).x}
                  y={getZoneCenter(zone).y + 10}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={isActive || isHovered ? descActive : descDefault}
                  fontSize="8"
                  style={{ transition: 'all 0.2s ease', pointerEvents: 'none' }}
                >
                  {zone.description}
                </text>

                {/* Pulsing glow ring on hover */}
                {(isHovered || isActive) && (
                  <circle
                    cx={getZoneCenter(zone).x}
                    cy={getZoneCenter(zone).y}
                    r={getZoneRadius(zone)}
                    fill="none"
                    stroke={isLight ? 'rgba(59,130,246,0.4)' : 'rgba(0,217,255,0.4)'}
                    strokeWidth="1.5"
                    opacity="0.6"
                  >
                    <animate attributeName="r" values={`${getZoneRadius(zone)};${getZoneRadius(zone) + 12};${getZoneRadius(zone)}`} dur="1.2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0.15;0.6" dur="1.2s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Floating tooltip */}
      {hoveredZone && (
        <div
          className={`absolute pointer-events-none z-50 backdrop-blur-md rounded-xl px-3 py-2 border ${tooltipBg}`}
          style={{
            left: `${(tooltipPos.x / 800) * 100}%`,
            top: `${(tooltipPos.y / 420) * 100}%`,
            transform: 'translate(-50%, -120%)',
            minWidth: '180px',
          }}
        >
          <div className={`text-xs font-semibold ${tooltipTitle}`}>
            {zones.find(z => z.id === hoveredZone)?.label}
          </div>
          <div className={`text-[10px] mt-0.5 ${tooltipBody}`}>
            {zones.find(z => z.id === hoveredZone)?.description}
          </div>
          <div className={`text-[10px] mt-1 flex items-center gap-1 ${tooltipHint}`}>
            <Eye className="w-3 h-3" /> Click to explore parts
          </div>
        </div>
      )}

      {/* Mobile instruction */}
      <p className={`text-center text-[10px] mt-2 lg:hidden ${mobileHint}`}>
        Tap a zone on the truck to find parts
      </p>
    </div>
  );
}

function getZoneCenter(zone: SkeletonZone): { x: number; y: number } {
  const coords = zone.pathD.match(/[\d.]+/g)?.map(Number) || [];
  if (coords.length >= 4) {
    const xs = coords.filter((_, i) => i % 2 === 0);
    const ys = coords.filter((_, i) => i % 2 === 1);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    return { x: (minX + maxX) / 2, y: (minY + maxY) / 2 };
  }
  return { x: 400, y: 210 };
}

function getZoneRadius(zone: SkeletonZone): number {
  const coords = zone.pathD.match(/[\d.]+/g)?.map(Number) || [];
  if (coords.length >= 4) {
    const xs = coords.filter((_, i) => i % 2 === 0);
    const ys = coords.filter((_, i) => i % 2 === 1);
    const w = Math.max(...xs) - Math.min(...xs);
    const h = Math.max(...ys) - Math.min(...ys);
    return Math.max(w, h) / 2 + 5;
  }
  return 40;
}
