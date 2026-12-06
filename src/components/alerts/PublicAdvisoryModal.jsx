import { useState } from 'react'
import { 
  X, 
  Megaphone, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Navigation, 
  Users, 
  CheckCircle2, 
  AlertTriangle,
  Radio,
  Flame,
  ShieldCheck,
  Plus
} from 'lucide-react'
import { publicTrafficEvents } from '../../data/mockData'

export default function PublicAdvisoryModal({ onClose, onBroadcastAdvisory }) {
  const [selectedEventId, setSelectedEventId] = useState(publicTrafficEvents[0].id)
  const [isBroadcasting, setIsBroadcasting] = useState(false)
  const [broadcastConfirmed, setBroadcastConfirmed] = useState(null)

  const activeEvent = publicTrafficEvents.find(e => e.id === selectedEventId) || publicTrafficEvents[0]

  const handleBroadcast = () => {
    setIsBroadcasting(true)
    setTimeout(() => {
      const now = new Date()
      const timeStr = `${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} IST`
      const record = {
        event: activeEvent,
        time: timeStr,
        confirmed: true
      }
      setBroadcastConfirmed(record)
      setIsBroadcasting(false)

      if (onBroadcastAdvisory) {
        onBroadcastAdvisory(record)
      }
    }, 450)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-fade-in font-sans">
      <div 
        className="bg-[#091022] border border-cyan-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col relative text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-[#070c18] border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <Megaphone size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold font-mono text-white">Public Traffic Advisory Dispatch</h2>
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                  Live Public Broadcast
                </span>
              </div>
              <p className="text-xs text-slate-400 font-sans">
                Deploy proactive detour advisories for major traffic-impacting events
              </p>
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

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto custom-scrollbar flex-1 font-mono">
          {/* Event Selector Chips */}
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-400">Select Active Incident Event:</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {publicTrafficEvents.map(evt => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => {
                    setSelectedEventId(evt.id)
                    setBroadcastConfirmed(null)
                  }}
                  className={`p-2 rounded-lg text-left border text-xs transition-all cursor-pointer flex flex-col justify-between ${
                    selectedEventId === evt.id 
                      ? 'bg-cyan-500/20 border-cyan-500/60 text-white shadow-sm' 
                      : 'bg-[#060e1e] border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <span className="font-bold text-[11px] truncate">{evt.category}</span>
                  <span className="text-[9px] text-slate-500 mt-1">{evt.zone}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Broadcast Confirmation Banner */}
          {broadcastConfirmed ? (
            <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 space-y-2 animate-fade-in">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle2 size={18} />
                <span>✓ Advisory sent to affected travelers</span>
              </div>
              <p className="text-xs text-slate-200 font-sans leading-relaxed">
                Advisory successfully pushed to navigation feeds and electronic message gantries. Inbound motorists arriving in {activeEvent.etaWarningMinutes} mins are now being routed via <strong className="text-cyan-300">{activeEvent.alternateRoute}</strong>.
              </p>
              <div className="text-[10px] text-emerald-300/80 pt-1 border-t border-emerald-900/60 flex items-center justify-between">
                <span>Logged at {broadcastConfirmed.time}</span>
                <span className="flex items-center gap-1 font-bold text-emerald-400">
                  <Radio size={11} className="animate-pulse" /> Live Telemetry Synced
                </span>
              </div>
            </div>
          ) : (
            /* Active Event Details Card */
            <div className="bg-[#050b16] border border-slate-800 rounded-xl p-4 space-y-3.5">
              <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2.5">
                <div>
                  <span className="text-[10px] uppercase font-bold text-cyan-400">Event Overview</span>
                  <h3 className="text-sm font-bold text-white">{activeEvent.title}</h3>
                </div>
                <span className="text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/40 px-2 py-0.5 rounded font-bold uppercase">
                  Impact: {activeEvent.expectedImpact}
                </span>
              </div>

              {/* Location & Impact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#070c18] border border-slate-800 p-2.5 rounded-lg space-y-1">
                  <span className="text-[10px] uppercase text-slate-400 font-bold">Affected Roadway:</span>
                  <div className="font-bold text-rose-300 flex items-center gap-1.5">
                    <MapPin size={13} className="text-rose-400" />
                    <span>{activeEvent.affectedRoad}</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Duration: {activeEvent.expectedDuration}</div>
                </div>

                <div className="bg-[#070c18] border border-slate-800 p-2.5 rounded-lg space-y-1">
                  <span className="text-[10px] uppercase text-slate-400 font-bold">Inbound Motorists:</span>
                  <div className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Users size={13} className="text-amber-400" />
                    <span>{activeEvent.affectedTravelersCount} Approaching Vehicles</span>
                  </div>
                  <div className="text-[10px] text-slate-500">ETA Window: {activeEvent.etaWarningMinutes} mins ahead</div>
                </div>
              </div>

              {/* ETA Warning */}
              <div className="bg-amber-950/30 border border-amber-500/30 rounded-lg p-3 space-y-1">
                <span className="text-[10px] uppercase font-bold text-amber-400 flex items-center gap-1">
                  <Clock size={12} />
                  Live Traveler Warning Message:
                </span>
                <p className="text-xs font-bold text-amber-200 font-sans">
                  "{activeEvent.warningMessage}"
                </p>
              </div>

              {/* Alternate Route Flow */}
              <div className="bg-[#070c18] border border-cyan-500/30 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-cyan-400 flex items-center gap-1">
                    <Navigation size={12} />
                    Recommended Alternate Route
                  </span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.2 rounded font-bold">
                    {activeEvent.alternateRouteTime}
                  </span>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center gap-1.5 text-xs text-rose-400 bg-rose-950/40 px-2 py-1 rounded border border-rose-900/60">
                    <span className="text-[9px] uppercase font-bold text-rose-300">Avoid:</span>
                    <span className="line-through truncate">{activeEvent.affectedRoad}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs flex-wrap">
                    <span className="text-[9px] uppercase font-bold text-cyan-300 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800">
                      Detour:
                    </span>
                    {activeEvent.alternateRouteSteps?.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-1">
                        <span className="bg-[#0a1835] text-white px-2 py-0.5 rounded border border-cyan-500/40 text-[11px] font-semibold">
                          {step}
                        </span>
                        {idx < activeEvent.alternateRouteSteps.length - 1 && (
                          <ArrowRight size={11} className="text-cyan-400" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-[#070c18] border-t border-slate-800 flex items-center justify-between gap-3 font-mono text-xs shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer font-bold"
          >
            Close
          </button>

          {!broadcastConfirmed && (
            <button
              type="button"
              onClick={handleBroadcast}
              disabled={isBroadcasting}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shadow-lg shadow-cyan-600/25 active:scale-98 disabled:opacity-50"
            >
              {isBroadcasting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Broadcasting Advisory...</span>
                </>
              ) : (
                <>
                  <Megaphone size={14} />
                  <span>Send Public Advisory</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
