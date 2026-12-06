import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AlertActionRecommendation from './AlertActionRecommendation'
import { 
  X, 
  ShieldAlert, 
  AlertTriangle, 
  Car, 
  Video, 
  MapPin, 
  Clock, 
  Navigation, 
  CheckCircle2, 
  ChevronRight, 
  Radio, 
  Gauge, 
  Info,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  Layers,
  Activity,
  AlertCircle
} from 'lucide-react'

export default function AlertDetails({ alert, onClose, onStatusChange, onApplyAction }) {
  const navigate = useNavigate()
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(false)

  if (!alert) return null

  const severityLower = alert.severity?.toLowerCase()
  const statusLower = alert.status?.toLowerCase()

  const formatTimestamp = (isoString) => {
    if (!isoString) return 'N/A'
    const d = new Date(isoString)
    return `${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} IST (${d.toLocaleDateString([], { day: '2-digit', month: 'short' })})`
  }

  const getRelativeTime = (isoString) => {
    if (!isoString) return 'Just now'
    return '2 min ago'
  }

  const handleViewVehicle = () => {
    if (alert.vehiclePlate || alert.plate) {
      const plate = alert.vehiclePlate || alert.plate
      navigate(`/vehicles?plate=${encodeURIComponent(plate)}`)
    }
  }

  const handleViewTrajectory = () => {
    if (alert.vehiclePlate || alert.plate) {
      const plate = alert.vehiclePlate || alert.plate
      navigate(`/vehicles?plate=${encodeURIComponent(plate)}&view=trajectory`)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-fade-in font-sans">
      {/* Modal Card */}
      <div 
        className="bg-[#091022] border border-slate-800 rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-hidden shadow-2xl flex flex-col relative text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── 1. Top Header Bar ── */}
        <div className="p-4 sm:p-5 bg-[#070c18] border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border ${
              severityLower === 'critical' ? 'bg-rose-500/15 text-rose-400 border-rose-500/30' :
              severityLower === 'high' ? 'bg-amber-500/15 text-amber-400 border-amber-500/30' :
              'bg-cyan-500/15 text-cyan-400 border-cyan-500/30'
            }`}>
              <ShieldAlert size={22} />
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-base font-bold font-mono text-white tracking-wide">
                  {alert.id}
                </span>
                <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded border ${
                  severityLower === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
                  severityLower === 'high' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                  'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                }`}>
                  {alert.severity} Priority
                </span>
                <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                  statusLower === 'active' ? 'bg-rose-950/80 text-rose-300 border-rose-800' :
                  statusLower === 'investigating' ? 'bg-amber-950/80 text-amber-300 border-amber-800' :
                  'bg-emerald-950/80 text-emerald-300 border-emerald-800'
                }`}>
                  {alert.status}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-200 mt-0.5">
                {alert.type}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#060a14] hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* ── 2. Modal Body (Scrollable) ── */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto custom-scrollbar flex-1">
          
          {/* ── PRIORITY 5-POINT OPERATOR SUMMARY (Feature 3) ── */}
          <div className="bg-[#050b16] border border-slate-800/90 rounded-xl p-4 space-y-3 font-mono">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
              <span className="text-[10px] uppercase font-bold tracking-wider text-cyan-400 flex items-center gap-1.5">
                <Activity size={13} />
                Operator Quick Assessment
              </span>
              <span className="text-[10px] text-slate-500">Live Surveillance Feed</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {/* 1. What Happened */}
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-slate-400">1. What happened?</span>
                <div className="font-bold text-white flex items-center gap-1.5 text-sm">
                  <AlertCircle size={14} className="text-rose-400" />
                  <span>{alert.type}</span>
                </div>
              </div>

              {/* 2. Where */}
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-slate-400">2. Where?</span>
                <div className="font-bold text-cyan-300 flex items-center gap-1.5 text-xs">
                  <MapPin size={13} className="text-cyan-400" />
                  <span className="truncate">{alert.cameraId} · {alert.location || 'Corridor Grid'}</span>
                </div>
              </div>

              {/* 3. When */}
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-slate-400">3. When?</span>
                <div className="font-bold text-slate-200 flex items-center gap-1.5 text-xs">
                  <Clock size={13} className="text-emerald-400" />
                  <span>{formatTimestamp(alert.timestamp).split('IST')[0]} IST · <span className="text-emerald-400">{getRelativeTime(alert.timestamp)}</span></span>
                </div>
              </div>

              {/* 4. Why is it important */}
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-slate-400">4. Why is it important?</span>
                <div className="font-bold text-amber-300 text-xs truncate">
                  {alert.description || alert.message || 'Corridor anomaly detected'}
                </div>
              </div>
            </div>
          </div>

          {/* ── 3. ASTRIX AI Recommendation & Prevention Action ── */}
          <AlertActionRecommendation 
            alert={alert} 
            onApplyAction={onApplyAction}
            onStatusChange={onStatusChange}
          />

          {/* ── 4. Expandable Technical Telemetry Accordion (Feature 3) ── */}
          <div className="border border-slate-800 rounded-xl overflow-hidden bg-[#060a14]">
            <button
              type="button"
              onClick={() => setShowTechnicalDetails(!showTechnicalDetails)}
              className="w-full p-3.5 bg-[#070c18] hover:bg-[#0c1428] text-left font-mono text-xs font-bold text-slate-300 hover:text-cyan-300 transition-colors flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Layers size={14} className="text-cyan-400" />
                <span>{showTechnicalDetails ? 'Hide Detailed Telemetry & Sensor Diagnostics' : 'View Full Technical Telemetry & Grid Coordinates'}</span>
              </div>
              <ChevronDown size={14} className={showTechnicalDetails ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>

            {showTechnicalDetails && (
              <div className="p-4 space-y-4 border-t border-slate-800 animate-fade-in">
                {/* Full Incident Narrative */}
                <div className="bg-[#050b16] border border-slate-800 rounded-lg p-3 space-y-1">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Info size={12} className="text-cyan-400" />
                    Full Incident Narrative
                  </span>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {alert.description || alert.message}
                  </p>
                </div>

                {/* Key Parameters Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                  {/* Vehicle Card */}
                  <div className="bg-[#070c18] border border-slate-800 rounded-lg p-3 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold mb-1">
                      <Car size={13} className="text-cyan-400" />
                      <span>Target Vehicle Telemetry</span>
                    </div>
                    {alert.vehiclePlate || alert.plate ? (
                      <div>
                        <div className="inline-flex items-center rounded-md border border-slate-600 bg-slate-950 text-xs font-bold text-white px-2 py-0.5 mb-1">
                          <span className="bg-cyan-600 text-slate-950 text-[9px] px-1 py-0.5 mr-1.5 rounded-xs font-black">IND</span>
                          {alert.vehiclePlate || alert.plate}
                        </div>
                        <div className="text-[10px] text-slate-500">ID: {alert.vehicleId || 'Correlated Target'}</div>
                      </div>
                    ) : (
                      <div className="text-slate-500 text-xs italic py-1">
                        Non-vehicular / Camera Grid Incident
                      </div>
                    )}
                  </div>

                  {/* Camera Sensor Card */}
                  <div className="bg-[#070c18] border border-slate-800 rounded-lg p-3 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold mb-1">
                      <Video size={13} className="text-amber-400" />
                      <span>Optical Sensor Node</span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">
                        {alert.cameraId || 'Unspecified'}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {alert.cameraName || 'Surveillance Node'}
                      </div>
                    </div>
                  </div>

                  {/* Location & GIS Coordinates */}
                  <div className="bg-[#070c18] border border-slate-800 rounded-lg p-3 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold mb-1">
                      <MapPin size={13} className="text-rose-400" />
                      <span>GIS Geo-Location</span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">
                        {alert.location || 'Mumbai MMR Grid'}
                      </div>
                      {alert.coords && (
                        <div className="text-[10px] text-cyan-400 mt-0.5">
                          {alert.coords.lat.toFixed(4)}° N, {alert.coords.lng.toFixed(4)}° E
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Speed Log */}
                  <div className="bg-[#070c18] border border-slate-800 rounded-lg p-3 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold mb-1">
                      <Gauge size={13} className="text-emerald-400" />
                      <span>Speed Telemetry</span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">
                        {alert.speed ? `${alert.speed} km/h` : 'N/A (Stationary/Flow Node)'}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Sensor Status: Calibrated
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Vehicle Navigation Actions */}
                {(alert.vehiclePlate || alert.plate) && (
                  <div className="bg-[#070c18] border border-cyan-500/30 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                      <span className="text-xs font-bold text-cyan-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
                        <Navigation size={12} />
                        Vehicle Intelligence
                      </span>
                      <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                        Inspect ANPR registry profile or replay corridor trajectory
                      </p>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs">
                      <button
                        type="button"
                        onClick={handleViewVehicle}
                        className="px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 transition-colors cursor-pointer font-bold flex items-center gap-1.5"
                      >
                        <Car size={12} />
                        <span>View Vehicle</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleViewTrajectory}
                        className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Navigation size={12} />
                        <span>View Trajectory</span>
                        <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── 5. Modal Footer Controls ── */}
        <div className="p-4 sm:p-5 bg-[#070c18] border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 font-mono text-xs shrink-0">
          {/* Status update actions */}
          <div className="flex items-center gap-2">
            {statusLower === 'active' && onStatusChange && (
              <button
                type="button"
                onClick={() => onStatusChange(alert.id, 'Investigating')}
                className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 transition-colors cursor-pointer flex items-center gap-1.5 font-semibold"
              >
                <Clock size={13} />
                <span>Mark Investigating</span>
              </button>
            )}
            {statusLower !== 'resolved' && onStatusChange && (
              <button
                type="button"
                onClick={() => onStatusChange(alert.id, 'Resolved')}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 transition-colors cursor-pointer flex items-center gap-1.5 font-semibold"
              >
                <CheckCircle2 size={13} />
                <span>Resolve Incident</span>
              </button>
            )}
            {statusLower === 'resolved' && (
              <span className="text-emerald-400 flex items-center gap-1.5 font-bold">
                <CheckCircle2 size={15} /> Incident Resolved
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer font-bold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
