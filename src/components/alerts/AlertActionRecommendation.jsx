import { useState, useEffect, useMemo } from 'react'
import { 
  Sparkles, 
  Send, 
  CheckCircle2, 
  Wrench, 
  UserCheck, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Sliders, 
  RotateCcw, 
  ChevronDown, 
  Check, 
  ShieldCheck, 
  TrafficCone, 
  Radio, 
  AlertTriangle,
  FileText,
  Building2,
  Shield,
  Siren,
  Ambulance,
  Megaphone,
  Navigation,
  CheckCheck,
  Compass,
  CornerDownRight,
  Flame,
  Users
} from 'lucide-react'
import { 
  getAlertRecommendation, 
  maintenanceOperators,
  policeStations,
  publicTrafficEvents
} from '../../data/mockData'

export default function AlertActionRecommendation({ 
  alert, 
  onApplyAction,
  onStatusChange 
}) {
  const recommendation = useMemo(() => getAlertRecommendation(alert), [alert])

  // Track applied action state (from alert props or locally)
  const [appliedAction, setAppliedAction] = useState(alert?.appliedAction || null)
  const [isExecuting, setIsExecuting] = useState(false)

  // Maintenance operator flow state
  const [selectedOperator, setSelectedOperator] = useState(recommendation?.recommendedOperator || maintenanceOperators[0])
  const [maintenanceMessage, setMaintenanceMessage] = useState(recommendation?.prefilledMessage || '')
  const [showOperatorList, setShowOperatorList] = useState(false)

  // Police escalation flow state
  const [policeStation, setPoliceStation] = useState(recommendation?.nearestPoliceStation || policeStations[0])
  const [policeMessage, setPoliceMessage] = useState(recommendation?.prefilledPoliceMessage || '')
  const [showPoliceList, setShowPoliceList] = useState(false)

  // Public advisory custom message state
  const [advisoryWarningText, setAdvisoryWarningText] = useState(recommendation?.warningMessage || '')

  // Keep state synced when alert changes
  useEffect(() => {
    if (alert) {
      setAppliedAction(alert.appliedAction || null)
      const rec = getAlertRecommendation(alert)
      if (rec?.recommendedOperator) {
        setSelectedOperator(rec.recommendedOperator)
      }
      if (rec?.prefilledMessage) {
        setMaintenanceMessage(rec.prefilledMessage)
      }
      if (rec?.nearestPoliceStation) {
        setPoliceStation(rec.nearestPoliceStation)
      }
      if (rec?.prefilledPoliceMessage) {
        setPoliceMessage(rec.prefilledPoliceMessage)
      }
      if (rec?.warningMessage) {
        setAdvisoryWarningText(rec.warningMessage)
      }
    }
  }, [alert?.id])

  if (!recommendation) return null

  const category = recommendation.category

  // 1. Generic Action Trigger
  const handleExecuteAction = (actionType, customLabel, customConfirm, extraData = {}) => {
    setIsExecuting(true)
    setTimeout(() => {
      const now = new Date()
      const timeStr = `${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} IST`
      
      const actionRecord = {
        actionType: actionType || recommendation.actionType,
        label: customLabel || recommendation.actionLabel || recommendation.preventionAction,
        confirmationMessage: customConfirm || recommendation.confirmationMessage,
        appliedAt: timeStr,
        appliedTimestamp: now.toISOString(),
        ...extraData
      }

      setAppliedAction(actionRecord)
      setIsExecuting(false)

      if (onApplyAction && alert?.id) {
        onApplyAction(alert.id, actionRecord)
      }

      if (onStatusChange && alert?.status?.toLowerCase() === 'active') {
        onStatusChange(alert.id, 'Investigating')
      }
    }, 400)
  }

  // 2. Police Escalation Action
  const handleSendPoliceIncident = () => {
    handleExecuteAction(
      'police_escalation',
      'Send to Police Station',
      '✓ Incident sent successfully',
      {
        policeStation: policeStation.name,
        message: policeMessage,
        ticketId: `POL-${alert.id}-${Math.floor(100 + Math.random() * 900)}`,
        fullConfirmation: `✓ Incident sent successfully to ${policeStation.name}. Police intercept dispatched.`
      }
    )
  }

  // 3. Public Traffic Advisory Action
  const handleSendPublicAdvisory = () => {
    handleExecuteAction(
      'public_advisory_broadcast',
      'Send Public Advisory',
      '✓ Public advisory published',
      {
        affectedRoad: recommendation.affectedRoad,
        alternateRoute: recommendation.alternateRoute,
        warning: advisoryWarningText,
        fullConfirmation: `✓ Public advisory published. Advisory transmitted to commuters approaching affected zone.`
      }
    )
  }

  // 4. Emergency Route Approval Action
  const handleApproveEmergencyRoute = () => {
    handleExecuteAction(
      'emergency_route_approval',
      'Approve Route Recommendation',
      '✓ Emergency route recommendation approved',
      {
        recommendedRoute: recommendation.recommendedRoute,
        destination: recommendation.destination,
        fullConfirmation: '✓ Emergency route recommendation approved. Downstream signal green corridor engaged.'
      }
    )
  }

  // 5. Maintenance Operator Send Action
  const handleSendMaintenance = () => {
    handleExecuteAction(
      'dispatch_maintenance',
      'Send to Operator',
      `Message sent to ${selectedOperator.name}.`,
      {
        operator: selectedOperator,
        message: maintenanceMessage,
        ticketId: `TKT-${alert.id}-${Math.floor(100 + Math.random() * 900)}`,
        fullConfirmation: `Message sent to ${selectedOperator.name}. Maintenance dispatch ticket logged.`
      }
    )
  }

  // Reset action to allow testing / re-triggering
  const handleResetAction = (e) => {
    e.stopPropagation()
    setAppliedAction(null)
    if (onApplyAction && alert?.id) {
      onApplyAction(alert.id, null)
    }
  }

  return (
    <div className="rounded-xl border border-cyan-500/30 bg-gradient-to-b from-[#08152e]/95 to-[#060c18]/95 p-4 sm:p-5 shadow-xl relative overflow-hidden font-sans">
      {/* Subtle Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* ── Section Header ── */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-cyan-500/20">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
            <Sparkles size={16} className="animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-cyan-400">
                ASTRIX AI Recommendation & Action
              </span>
              <span className="text-[9px] font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 px-1.5 py-0.2 rounded uppercase">
                Operator Response Engine
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Targeted incident mitigation and automated operator workflow
            </p>
          </div>
        </div>

        {appliedAction && (
          <button
            type="button"
            onClick={handleResetAction}
            className="text-[11px] font-mono text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer bg-slate-900/60 px-2 py-1 rounded border border-slate-800"
            title="Reset to re-apply action"
          >
            <RotateCcw size={11} />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* ── Applied Confirmation State ── */}
      {appliedAction ? (
        <div className="space-y-3.5 animate-fade-in">
          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mt-0.5">
                <CheckCircle2 size={20} />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono font-bold uppercase text-emerald-400 tracking-wide">
                    Action Confirmed & Executed
                  </span>
                  <span className="text-[10px] font-mono text-emerald-300/80 bg-emerald-900/50 px-2 py-0.5 rounded border border-emerald-800/60">
                    Logged at {appliedAction.appliedAt}
                  </span>
                </div>
                <p className="text-sm font-bold text-white">
                  {appliedAction.fullConfirmation || appliedAction.confirmationMessage}
                </p>
                {appliedAction.ticketId && (
                  <p className="text-[11px] font-mono text-emerald-300/70">
                    Incident / Ticket Ref: <span className="font-bold text-white">{appliedAction.ticketId}</span>
                  </p>
                )}
                {appliedAction.alternateRoute && (
                  <p className="text-[11px] font-mono text-cyan-300">
                    Active Alternate Route: <span className="font-bold text-white">{appliedAction.alternateRoute}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                <ShieldCheck size={14} />
                <span>Protocol Active</span>
              </span>
            </div>
          </div>

          <div className="bg-[#050b16] border border-slate-800/80 rounded-lg p-3 text-xs text-slate-300 font-mono flex items-center justify-between flex-wrap gap-2">
            <span className="text-slate-400">Response Type: <strong className="text-white">{appliedAction.label || appliedAction.actionType}</strong></span>
            <span className="text-slate-400">Corridor Node: <strong className="text-cyan-300">{alert.cameraId || alert.location || 'Network Grid'}</strong></span>
            <span className="text-emerald-400 text-[11px] flex items-center gap-1 font-bold">
              <Radio size={12} className="animate-pulse" /> Telemetry Synced
            </span>
          </div>
        </div>
      ) : (
        /* ── Pending Action Workflows by Category ── */
        <div className="space-y-4">
          
          {/* Recommendation Top Banner */}
          <div className="bg-[#050b16] border border-cyan-500/25 rounded-xl p-3.5 sm:p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles size={13} />
              <span>Recommended Action</span>
            </div>
            <p className="text-sm font-bold text-white">
              "{recommendation.recommendation}"
            </p>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {recommendation.recommendationDetail}
            </p>
          </div>

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* 1. PUBLIC TRAFFIC ADVISORY (Feature 1 & Feature 2)             */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {category === 'public_advisory' && (
            <div className="bg-[#060e1e] border border-cyan-500/30 rounded-xl p-4 space-y-3.5 font-mono">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase tracking-wider">
                  <Megaphone size={14} className="text-cyan-400" />
                  <span>Public Traffic Advisory Event</span>
                </div>
                <span className="text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/40 px-2 py-0.5 rounded font-bold uppercase">
                  Impact: {recommendation.expectedImpact}
                </span>
              </div>

              {/* Event & Affected Area */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#040812] border border-slate-800 p-2.5 rounded-lg space-y-1">
                  <span className="text-[10px] uppercase text-slate-400 font-bold">Affected Road:</span>
                  <div className="font-bold text-rose-300 flex items-center gap-1.5">
                    <MapPin size={12} />
                    <span>{recommendation.affectedRoad}</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Expected Duration: {recommendation.expectedDuration}</div>
                </div>

                <div className="bg-[#040812] border border-slate-800 p-2.5 rounded-lg space-y-1">
                  <span className="text-[10px] uppercase text-slate-400 font-bold">Approaching Vehicles:</span>
                  <div className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Users size={12} />
                    <span>{recommendation.affectedTravelersCount} vehicles approaching</span>
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Target: <span className="text-slate-300">Commuters approaching affected zone</span>
                  </div>
                </div>
              </div>

              {/* ETA Warning Callout */}
              <div className="bg-amber-950/30 border border-amber-500/40 rounded-lg p-3 space-y-1">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                  <Clock size={13} />
                  <span>Predicted Impact / Warning Broadcast (~{recommendation.etaWarningMinutes} mins)</span>
                </div>
                <p className="text-sm font-bold text-amber-200 font-sans">
                  "{recommendation.warningMessage}"
                </p>
                <div className="text-[10px] text-slate-400">
                  Targeted to commuters arriving at {recommendation.affectedRoad} within {recommendation.etaWarningMinutes} minutes.
                </div>
              </div>

              {/* Specific Alternate Route */}
              <div className="bg-[#040812] border border-cyan-500/40 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase text-cyan-400 font-bold tracking-wider flex items-center gap-1.5">
                    <Navigation size={12} />
                    Recommended Alternate Route
                  </span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded font-bold">
                    {recommendation.alternateRouteTime}
                  </span>
                </div>

                {/* Visible Route Flow: Affected Road -> Alternate Route Steps */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-1.5 text-xs text-rose-400 bg-rose-950/40 px-2.5 py-1.5 rounded border border-rose-800/60">
                    <span className="text-[10px] uppercase font-bold text-rose-300">Affected Road:</span>
                    <span className="line-through">{recommendation.affectedRoad}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs flex-wrap">
                    <span className="text-[10px] uppercase font-bold text-cyan-300 bg-cyan-950 px-2 py-1 rounded border border-cyan-800">
                      Recommended Route:
                    </span>
                    {recommendation.alternateRouteSteps?.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-1">
                        <span className="bg-[#0a1835] text-white px-2 py-1 rounded border border-cyan-500/40 text-xs font-semibold">
                          {step}
                        </span>
                        {idx < recommendation.alternateRouteSteps.length - 1 && (
                          <ArrowRight size={12} className="text-cyan-400" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Send Button */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <span className="text-[10px] text-slate-500 hidden sm:inline">
                  Broadcasts advisory to commuters approaching affected zone
                </span>
                <button
                  type="button"
                  onClick={handleSendPublicAdvisory}
                  disabled={isExecuting}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/25 active:scale-98 disabled:opacity-50"
                >
                  {isExecuting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Publishing Advisory...</span>
                    </>
                  ) : (
                    <>
                      <Megaphone size={14} />
                      <span>Send Public Advisory</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* 2. POLICE ESCALATION FOR SUSPECTED VEHICLES (Feature 3)        */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {category === 'police_escalation' && (
            <div className="bg-[#060e1e] border border-rose-500/30 rounded-xl p-4 space-y-3.5 font-mono">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                  <Siren size={14} className="text-rose-400 animate-pulse" />
                  <span>Police Escalation Protocol</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPoliceList(!showPoliceList)}
                  className="text-[11px] font-mono text-slate-400 hover:text-rose-300 transition-colors flex items-center gap-1 cursor-pointer bg-slate-900 px-2 py-0.5 rounded border border-slate-800"
                >
                  <span>Change Police Station</span>
                  <ChevronDown size={11} className={showPoliceList ? 'rotate-180 transition-transform' : 'transition-transform'} />
                </button>
              </div>

              {/* Station selector dropdown */}
              {showPoliceList && (
                <div className="bg-[#040812] border border-slate-700 rounded-lg p-2 space-y-1.5 animate-fade-in font-mono text-xs">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider px-1 pb-1 border-b border-slate-800">
                    Select Jurisdiction Police Station:
                  </div>
                  {policeStations.map(station => (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => {
                        setPoliceStation(station)
                        setShowPoliceList(false)
                      }}
                      className={`w-full text-left p-2 rounded-md flex items-center justify-between transition-colors cursor-pointer ${
                        policeStation.id === station.id ? 'bg-rose-500/20 text-rose-200 border border-rose-500/40' : 'hover:bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      <div>
                        <div className="font-bold flex items-center gap-2">
                          {station.name}
                          <span className="text-[9px] bg-rose-950 text-rose-300 border border-rose-800 px-1 py-0.2 rounded uppercase">
                            {station.zone}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400">{station.location} · {station.officerOnDuty}</div>
                      </div>
                      <div className="text-right text-[10px] text-slate-400 font-mono">
                        <div>{station.distanceKm} km away</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Priority Information Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Vehicle & Last Seen */}
                <div className="bg-[#040812] border border-slate-800 p-3 rounded-lg space-y-1.5">
                  <div className="text-[10px] uppercase text-slate-400 font-bold">Vehicle:</div>
                  <div className="inline-flex items-center rounded-md border border-slate-600 bg-slate-950 text-xs font-bold text-white px-2 py-0.5">
                    <span className="bg-rose-600 text-white text-[9px] px-1 py-0.5 mr-1.5 rounded-xs font-black">ALERT</span>
                    {recommendation.vehiclePlate}
                  </div>
                  <div className="text-[11px] text-slate-300 pt-1">
                    <span className="text-slate-500">Last Seen:</span> <strong>{recommendation.lastSeen}</strong>
                  </div>
                  <div className="text-[11px] text-slate-300">
                    <span className="text-slate-500">Time:</span> <strong className="text-emerald-400">{recommendation.time}</strong>
                  </div>
                </div>

                {/* Reason & Nearest Police Station */}
                <div className="bg-[#040812] border border-slate-800 p-3 rounded-lg space-y-1.5">
                  <div className="text-[10px] uppercase text-slate-400 font-bold">Reason:</div>
                  <div className="text-xs font-bold text-amber-300 truncate">
                    {recommendation.reason}
                  </div>
                  <div className="text-[10px] uppercase text-slate-400 font-bold pt-1">Nearest Police Station:</div>
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <Building2 size={13} className="text-rose-400" />
                    <span>{policeStation.name}</span>
                  </div>
                  <div className="text-[10px] text-rose-400 font-bold">
                    {policeStation.distanceKm} km away · {policeStation.officerOnDuty}
                  </div>
                </div>
              </div>

              {/* Pre-filled Incident Message */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 flex items-center gap-1.5">
                  <FileText size={12} className="text-rose-400" />
                  Pre-Filled Incident Report Message:
                </label>
                <textarea
                  value={policeMessage}
                  onChange={(e) => setPoliceMessage(e.target.value)}
                  rows={2}
                  className="w-full bg-[#040812] border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-rose-500/60 font-sans leading-relaxed transition-colors resize-none"
                  placeholder="Incident report details..."
                />
              </div>

              {/* Send Button */}
              <div className="pt-1 flex items-center justify-between gap-3">
                <span className="text-[10px] text-slate-500 hidden sm:inline">
                  Transmits pre-filled incident report to nearest police station
                </span>
                <button
                  type="button"
                  onClick={handleSendPoliceIncident}
                  disabled={isExecuting}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 via-rose-700 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-rose-600/25 active:scale-98 disabled:opacity-50"
                >
                  {isExecuting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Transmitting Incident...</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Send to Police Station</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* 3. EMERGENCY VEHICLE ROUTE RECOMMENDATION (Feature 4)          */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {category === 'emergency_route' && (
            <div className="bg-[#060e1e] border border-emerald-500/30 rounded-xl p-4 space-y-3.5 font-mono">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <Ambulance size={14} className="text-emerald-400 animate-pulse" />
                  <span>Emergency Vehicle Green Corridor Routing</span>
                </div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded font-bold uppercase">
                  Priority: Life Safety
                </span>
              </div>

              {/* Location & Destination */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#040812] border border-slate-800 p-2.5 rounded-lg space-y-1">
                  <span className="text-[10px] uppercase text-slate-400 font-bold">Emergency Vehicle & Location:</span>
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <span className="bg-emerald-600 text-white text-[9px] px-1 py-0.5 rounded-xs font-black">EMERGENCY</span>
                    <span>{recommendation.vehiclePlate} ({recommendation.vehicleType})</span>
                  </div>
                  <div className="text-[11px] text-slate-300 flex items-center gap-1">
                    <MapPin size={11} className="text-emerald-400" />
                    <span>Current: {recommendation.currentLocation}</span>
                  </div>
                </div>

                <div className="bg-[#040812] border border-slate-800 p-2.5 rounded-lg space-y-1">
                  <span className="text-[10px] uppercase text-slate-400 font-bold">Destination Hospital:</span>
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <Building2 size={12} className="text-cyan-400" />
                    <span>{recommendation.destination}</span>
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Corridor Traffic: <strong className="text-emerald-400">{recommendation.congestionLevel} Congestion</strong>
                  </div>
                </div>
              </div>

              {/* Route & Travel Time Comparison */}
              <div className="bg-[#040812] border border-emerald-500/40 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-[10px] uppercase text-emerald-400 font-bold tracking-wider flex items-center gap-1.5">
                    <Navigation size={12} />
                    Recommended Route
                  </span>
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="text-slate-400">Estimated Time: <strong className="text-emerald-300">{recommendation.estimatedTime}</strong></span>
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.2 rounded font-bold">
                      {recommendation.timeSaved}
                    </span>
                  </div>
                </div>

                {/* Route Steps */}
                <div className="flex items-center gap-1.5 text-xs flex-wrap pt-1">
                  {recommendation.routeSteps?.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-1">
                      <span className="bg-[#0a241e] text-emerald-200 px-2 py-1 rounded border border-emerald-500/40 text-xs font-semibold">
                        {step}
                      </span>
                      {idx < recommendation.routeSteps.length - 1 && (
                        <ArrowRight size={12} className="text-emerald-400" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800/80">
                  <span>Congestion: <strong className="text-emerald-400">{recommendation.congestionLevel}</strong></span>
                  <span className="text-cyan-400">Signal Timing: Priority Green Clearance</span>
                </div>
              </div>

              {/* Approve Button */}
              <div className="pt-1 flex items-center justify-between gap-3">
                <span className="text-[10px] text-slate-500 hidden sm:inline">
                  Clears recommended route for priority emergency transit
                </span>
                <button
                  type="button"
                  onClick={handleApproveEmergencyRoute}
                  disabled={isExecuting}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 active:scale-98 disabled:opacity-50"
                >
                  {isExecuting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Approving Route...</span>
                    </>
                  ) : (
                    <>
                      <CheckCheck size={15} />
                      <span>Approve Route Recommendation</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* 4. CAMERA OFFLINE MAINTENANCE (Existing Feature 2)            */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {category === 'maintenance' && (
            <div className="bg-[#060e1e] border border-amber-500/30 rounded-xl p-3.5 space-y-3 font-mono">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <UserCheck size={14} />
                  <span>Recommended Maintenance Operator</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOperatorList(!showOperatorList)}
                  className="text-[11px] font-mono text-slate-400 hover:text-amber-300 transition-colors flex items-center gap-1 cursor-pointer bg-slate-900 px-2 py-0.5 rounded border border-slate-800"
                >
                  <span>Change Operator</span>
                  <ChevronDown size={11} className={showOperatorList ? 'rotate-180 transition-transform' : 'transition-transform'} />
                </button>
              </div>

              {/* Operator Selector dropdown */}
              {showOperatorList && (
                <div className="bg-[#040812] border border-slate-700 rounded-lg p-2 space-y-1.5 animate-fade-in font-mono text-xs">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider px-1 pb-1 border-b border-slate-800">
                    Select Available Field Technician:
                  </div>
                  {maintenanceOperators.map(op => (
                    <button
                      key={op.id}
                      type="button"
                      onClick={() => {
                        setSelectedOperator(op)
                        setShowOperatorList(false)
                      }}
                      className={`w-full text-left p-2 rounded-md flex items-center justify-between transition-colors cursor-pointer ${
                        selectedOperator.id === op.id ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40' : 'hover:bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      <div>
                        <div className="font-bold flex items-center gap-2">
                          {op.name}
                          <span className={`text-[9px] px-1.5 py-0.2 rounded uppercase ${
                            op.status === 'Available' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          }`}>
                            {op.status}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400">{op.role} · {op.location}</div>
                      </div>
                      <div className="text-right text-[10px] text-slate-400 font-mono">
                        <div>{op.distanceKm} km away</div>
                        <div className="text-slate-500">{op.activeTasks} tasks active</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Active Selected Operator Card */}
              <div className="bg-[#040812]/90 border border-slate-800/90 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-rose-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
                    {selectedOperator.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">
                        {selectedOperator.name}
                      </span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.2 rounded font-bold uppercase">
                        {selectedOperator.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-sans">
                      {selectedOperator.role}
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col items-end justify-between text-[11px] text-slate-400 sm:text-right border-t sm:border-t-0 border-slate-800/60 pt-2 sm:pt-0">
                  <div className="flex items-center gap-1 text-slate-300">
                    <MapPin size={11} className="text-rose-400" />
                    <span>{selectedOperator.location}</span>
                  </div>
                  <div className="text-amber-400 font-bold text-[10px]">
                    {selectedOperator.distanceKm} km away · {selectedOperator.activeTasks} active tasks
                  </div>
                </div>
              </div>

              {/* Reason Rationale */}
              <div className="text-[11px] font-mono text-slate-300 bg-[#040812]/50 px-3 py-1.5 rounded border border-slate-800 flex items-center gap-1.5">
                <span className="text-amber-400 font-bold">Reason:</span>
                <span className="text-slate-300">
                  {selectedOperator.id === 'OP-01' 
                    ? recommendation.recommendationReason 
                    : `Assigned technician for corridor maintenance (${selectedOperator.distanceKm} km away in ${selectedOperator.location}).`}
                </span>
              </div>

              {/* Pre-filled Message */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 flex items-center gap-1.5">
                  <FileText size={12} className="text-cyan-400" />
                  Pre-Written Dispatch Message:
                </label>
                <textarea
                  value={maintenanceMessage}
                  onChange={(e) => setMaintenanceMessage(e.target.value)}
                  rows={2}
                  className="w-full bg-[#040812] border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500/60 font-sans leading-relaxed transition-colors resize-none"
                  placeholder="Enter dispatch message for operator..."
                />
              </div>

              {/* Send Button */}
              <div className="pt-1 flex items-center justify-between gap-3">
                <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
                  Sends simulated mobile dispatch notice to technician
                </span>
                <button
                  type="button"
                  onClick={handleSendMaintenance}
                  disabled={isExecuting}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-amber-600/25 active:scale-98 disabled:opacity-50"
                >
                  {isExecuting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Dispatching...</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Send to Operator</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* 5. TRAFFIC MANAGEMENT & STANDARD ACTIONS                      */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {category !== 'public_advisory' && category !== 'police_escalation' && category !== 'emergency_route' && category !== 'maintenance' && (
            <div className="bg-[#060e1e] border border-cyan-500/30 rounded-xl p-3.5 sm:p-4 space-y-3 font-mono">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <TrafficCone size={13} />
                  Prevention / Action
                </span>
                <span className="text-[10px] text-slate-400">
                  One-click Operator Response
                </span>
              </div>

              {/* Main Action Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleExecuteAction()}
                  disabled={isExecuting}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/25 active:scale-98 disabled:opacity-50"
                >
                  {isExecuting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Applying...</span>
                    </>
                  ) : (
                    <>
                      <Check size={15} className="text-cyan-200" />
                      <span>{recommendation.actionLabel || 'Apply Recommendation'}</span>
                    </>
                  )}
                </button>

                {/* Secondary Action */}
                {recommendation.secondaryAction && (
                  <button
                    type="button"
                    onClick={() => handleExecuteAction(
                      recommendation.secondaryAction.actionType,
                      recommendation.secondaryAction.label,
                      recommendation.secondaryAction.confirmationMessage
                    )}
                    disabled={isExecuting}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/40 text-slate-200 hover:text-white font-mono text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                    title={recommendation.secondaryAction.detail}
                  >
                    <Sliders size={13} className="text-amber-400" />
                    <span>{recommendation.secondaryAction.label}</span>
                  </button>
                )}
              </div>

              {recommendation.secondaryAction && (
                <div className="text-[10px] text-slate-400 flex items-center gap-1 bg-[#040812]/60 px-2.5 py-1 rounded border border-slate-800/80">
                  <span className="text-amber-400 font-bold">Note:</span>
                  <span>Recommended traffic-management action (prototype simulation).</span>
                </div>
              )}
            </div>
          )}

        </div>
      )}
    </div>
  )
}
