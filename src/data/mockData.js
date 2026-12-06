// ─── Cameras (Mumbai / Navi Mumbai Urban Corridor) ─────────────────────────
export const cameras = [
  {
    id: 'CAM-001',
    name: 'Bandra-Worli Sea Link Toll',
    location: { lat: 19.0270, lng: 72.8180 },
    status: 'active', // online
    type: 'fixed',
    lastSeen: '2026-09-07T06:10:00Z',
    zone: 'Mumbai West',
    vehiclesDetected: 3420,
    speedLimit: 80,
  },
  {
    id: 'CAM-002',
    name: 'Sion Circle Junction',
    location: { lat: 19.0390, lng: 72.8619 },
    status: 'active', // online
    type: 'ptz',
    lastSeen: '2026-09-07T06:12:00Z',
    zone: 'Central Corridor',
    vehiclesDetected: 2890,
    speedLimit: 50,
  },
  {
    id: 'CAM-003',
    name: 'Vashi Bridge Toll Plaza',
    location: { lat: 19.0620, lng: 72.9850 },
    status: 'warning', // warning/high latency
    type: 'fixed',
    lastSeen: '2026-09-07T05:55:00Z',
    zone: 'Navi Mumbai Entry',
    vehiclesDetected: 4150,
    speedLimit: 60,
  },
  {
    id: 'CAM-004',
    name: 'Palm Beach Road Sector-19',
    location: { lat: 19.0195, lng: 73.0200 },
    status: 'offline', // offline
    type: 'fixed',
    lastSeen: '2026-09-07T04:45:00Z',
    zone: 'Navi Mumbai South',
    vehiclesDetected: 820,
    speedLimit: 70,
  },
  {
    id: 'CAM-005',
    name: 'Eastern Freeway Chembur Exit',
    location: { lat: 19.0550, lng: 72.8880 },
    status: 'active', // online
    type: 'ptz',
    lastSeen: '2026-09-07T06:14:00Z',
    zone: 'Mumbai East',
    vehiclesDetected: 1980,
    speedLimit: 80,
  },
  {
    id: 'CAM-006',
    name: 'Marine Drive Promenade',
    location: { lat: 18.9430, lng: 72.8230 },
    status: 'active', // online
    type: 'fixed',
    lastSeen: '2026-09-07T06:15:00Z',
    zone: 'South Mumbai',
    vehiclesDetected: 2640,
    speedLimit: 60,
  },
]

// ─── Vehicles ────────────────────────────────────────────────────────────────
export const vehicles = [
  {
    id: 'VH-1001',
    plate: 'MH 01 AV 1234',
    type: 'car',
    make: 'Maruti Swift',
    color: 'white',
    status: 'tracked',
    firstSeen: '2026-09-07T05:30:00Z',
    lastSeen: '2026-09-07T06:14:00Z',
    totalSightings: 6,
    flagged: false,
    currentLocation: { lat: 19.0270, lng: 72.8180 },
  },
  {
    id: 'VH-1002',
    plate: 'MH 04 BT 9876',
    type: 'truck',
    make: 'Tata LPT 1613',
    color: 'blue',
    status: 'flagged',
    firstSeen: '2026-09-07T03:20:00Z',
    lastSeen: '2026-09-07T06:10:00Z',
    totalSightings: 12,
    flagged: true,
    flagReason: 'Suspected stolen vehicle',
    currentLocation: { lat: 19.0390, lng: 72.8619 },
  },
  {
    id: 'VH-1003',
    plate: 'MH 43 DK 5541',
    type: 'motorcycle',
    make: 'Royal Enfield Classic 350',
    color: 'black',
    status: 'tracked',
    firstSeen: '2026-09-07T06:00:00Z',
    lastSeen: '2026-09-07T06:13:00Z',
    totalSightings: 3,
    flagged: false,
    currentLocation: { lat: 19.0620, lng: 72.9850 },
  },
  {
    id: 'VH-1004',
    plate: 'MH 02 CF 4421',
    type: 'bus',
    make: 'Volvo 9400',
    color: 'red',
    status: 'tracked',
    firstSeen: '2026-09-07T05:45:00Z',
    lastSeen: '2026-09-07T06:12:00Z',
    totalSightings: 5,
    flagged: false,
    currentLocation: { lat: 19.0550, lng: 72.8880 },
  },
  {
    id: 'VH-1005',
    plate: 'MH 12 AB 3310',
    type: 'car',
    make: 'Honda City',
    color: 'silver',
    status: 'flagged',
    firstSeen: '2026-09-07T04:10:00Z',
    lastSeen: '2026-09-07T05:58:00Z',
    totalSightings: 9,
    flagged: true,
    flagReason: 'Exceeding speed limit repeatedly',
    currentLocation: { lat: 19.0270, lng: 72.8180 },
  },
]

// ─── Trajectories ─────────────────────────────────────────────────────────────
export const trajectories = [
  {
    vehicleId: 'VH-1001',
    plate: 'MH 01 AV 1234',
    points: [
      { 
        sequence: 1, 
        cameraId: 'CAM-006', 
        cameraName: 'Marine Drive Promenade',
        cameraLocation: 'South Mumbai', 
        lat: 18.9430, 
        lng: 72.8230, 
        latitude: 18.9430, 
        longitude: 72.8230, 
        timestamp: '2026-09-07T05:30:00Z',
        plate: 'MH 01 AV 1234',
        speed: 52
      },
      { 
        sequence: 2, 
        cameraId: 'CAM-001', 
        cameraName: 'Bandra-Worli Sea Link Toll',
        cameraLocation: 'Mumbai West', 
        lat: 19.0270, 
        lng: 72.8180, 
        latitude: 19.0270, 
        longitude: 72.8180, 
        timestamp: '2026-09-07T05:48:00Z',
        plate: 'MH 01 AV 1234',
        speed: 78
      },
      { 
        sequence: 3, 
        cameraId: 'CAM-002', 
        cameraName: 'Sion Circle Junction',
        cameraLocation: 'Central Corridor', 
        lat: 19.0390, 
        lng: 72.8619, 
        latitude: 19.0390, 
        longitude: 72.8619, 
        timestamp: '2026-09-07T06:02:00Z',
        plate: 'MH 01 AV 1234',
        speed: 46
      },
      { 
        sequence: 4, 
        cameraId: 'CAM-005', 
        cameraName: 'Eastern Freeway Chembur Exit',
        cameraLocation: 'Mumbai East', 
        lat: 19.0550, 
        lng: 72.8880, 
        latitude: 19.0550, 
        longitude: 72.8880, 
        timestamp: '2026-09-07T06:14:00Z',
        plate: 'MH 01 AV 1234',
        speed: 64
      },
    ],
  },
  {
    vehicleId: 'VH-1002',
    plate: 'MH 04 BT 9876',
    points: [
      { 
        sequence: 1, 
        cameraId: 'CAM-004', 
        cameraName: 'Palm Beach Road Sector-19',
        cameraLocation: 'Navi Mumbai South', 
        lat: 19.0195, 
        lng: 73.0200, 
        latitude: 19.0195, 
        longitude: 73.0200, 
        timestamp: '2026-09-07T03:20:00Z',
        plate: 'MH 04 BT 9876',
        speed: 48
      },
      { 
        sequence: 2, 
        cameraId: 'CAM-003', 
        cameraName: 'Vashi Bridge Toll Plaza',
        cameraLocation: 'Navi Mumbai Entry', 
        lat: 19.0620, 
        lng: 72.9850, 
        latitude: 19.0620, 
        longitude: 72.9850, 
        timestamp: '2026-09-07T04:10:00Z',
        plate: 'MH 04 BT 9876',
        speed: 55
      },
      { 
        sequence: 3, 
        cameraId: 'CAM-005', 
        cameraName: 'Eastern Freeway Chembur Exit',
        cameraLocation: 'Mumbai East', 
        lat: 19.0550, 
        lng: 72.8880, 
        latitude: 19.0550, 
        longitude: 72.8880, 
        timestamp: '2026-09-07T05:00:00Z',
        plate: 'MH 04 BT 9876',
        speed: 62
      },
      { 
        sequence: 4, 
        cameraId: 'CAM-002', 
        cameraName: 'Sion Circle Junction',
        cameraLocation: 'Central Corridor', 
        lat: 19.0390, 
        lng: 72.8619, 
        latitude: 19.0390, 
        longitude: 72.8619, 
        timestamp: '2026-09-07T06:10:00Z',
        plate: 'MH 04 BT 9876',
        speed: 38
      },
    ],
  },
  {
    vehicleId: 'VH-1003',
    plate: 'MH 43 DK 5541',
    points: [
      { 
        sequence: 1, 
        cameraId: 'CAM-004', 
        cameraName: 'Palm Beach Road Sector-19',
        cameraLocation: 'Navi Mumbai South', 
        lat: 19.0195, 
        lng: 73.0200, 
        latitude: 19.0195, 
        longitude: 73.0200, 
        timestamp: '2026-09-07T06:00:00Z',
        plate: 'MH 43 DK 5541',
        speed: 68
      },
      { 
        sequence: 2, 
        cameraId: 'CAM-003', 
        cameraName: 'Vashi Bridge Toll Plaza',
        cameraLocation: 'Navi Mumbai Entry', 
        lat: 19.0620, 
        lng: 72.9850, 
        latitude: 19.0620, 
        longitude: 72.9850, 
        timestamp: '2026-09-07T06:13:00Z',
        plate: 'MH 43 DK 5541',
        speed: 74
      },
    ],
  },
  {
    vehicleId: 'VH-1004',
    plate: 'MH 02 CF 4421',
    points: [
      { 
        sequence: 1, 
        cameraId: 'CAM-006', 
        cameraName: 'Marine Drive Promenade',
        cameraLocation: 'South Mumbai', 
        lat: 18.9430, 
        lng: 72.8230, 
        latitude: 18.9430, 
        longitude: 72.8230, 
        timestamp: '2026-09-07T05:45:00Z',
        plate: 'MH 02 CF 4421',
        speed: 40
      },
      { 
        sequence: 2, 
        cameraId: 'CAM-001', 
        cameraName: 'Bandra-Worli Sea Link Toll',
        cameraLocation: 'Mumbai West', 
        lat: 19.0270, 
        lng: 72.8180, 
        latitude: 19.0270, 
        longitude: 72.8180, 
        timestamp: '2026-09-07T05:58:00Z',
        plate: 'MH 02 CF 4421',
        speed: 65
      },
      { 
        sequence: 3, 
        cameraId: 'CAM-005', 
        cameraName: 'Eastern Freeway Chembur Exit',
        cameraLocation: 'Mumbai East', 
        lat: 19.0550, 
        lng: 72.8880, 
        latitude: 19.0550, 
        longitude: 72.8880, 
        timestamp: '2026-09-07T06:12:00Z',
        plate: 'MH 02 CF 4421',
        speed: 58
      },
    ],
  },
  {
    vehicleId: 'VH-1005',
    plate: 'MH 12 AB 3310',
    points: [
      { 
        sequence: 1, 
        cameraId: 'CAM-003', 
        cameraName: 'Vashi Bridge Toll Plaza',
        cameraLocation: 'Navi Mumbai Entry', 
        lat: 19.0620, 
        lng: 72.9850, 
        latitude: 19.0620, 
        longitude: 72.9850, 
        timestamp: '2026-09-07T04:10:00Z',
        plate: 'MH 12 AB 3310',
        speed: 85
      },
      { 
        sequence: 2, 
        cameraId: 'CAM-005', 
        cameraName: 'Eastern Freeway Chembur Exit',
        cameraLocation: 'Mumbai East', 
        lat: 19.0550, 
        lng: 72.8880, 
        latitude: 19.0550, 
        longitude: 72.8880, 
        timestamp: '2026-09-07T04:55:00Z',
        plate: 'MH 12 AB 3310',
        speed: 98
      },
      { 
        sequence: 3, 
        cameraId: 'CAM-002', 
        cameraName: 'Sion Circle Junction',
        cameraLocation: 'Central Corridor', 
        lat: 19.0390, 
        lng: 72.8619, 
        latitude: 19.0390, 
        longitude: 72.8619, 
        timestamp: '2026-09-07T05:30:00Z',
        plate: 'MH 12 AB 3310',
        speed: 72
      },
      { 
        sequence: 4, 
        cameraId: 'CAM-001', 
        cameraName: 'Bandra-Worli Sea Link Toll',
        cameraLocation: 'Mumbai West', 
        lat: 19.0270, 
        lng: 72.8180, 
        latitude: 19.0270, 
        longitude: 72.8180, 
        timestamp: '2026-09-07T05:58:00Z',
        plate: 'MH 12 AB 3310',
        speed: 112
      },
    ],
  },
]

// Helper to look up trajectory by plate or vehicle ID
export const getVehicleTrajectory = (plateOrId) => {
  if (!plateOrId) return null
  const cleanStr = String(plateOrId).replace(/[\s\-_]/g, '').toUpperCase()
  return trajectories.find(t => 
    t.plate.replace(/[\s\-_]/g, '').toUpperCase() === cleanStr ||
    t.vehicleId.toUpperCase() === cleanStr
  ) || null
}

// ─── Alerts ───────────────────────────────────────────────────────────────────
export const alerts = [
  {
    id: 'ALT-001',
    type: 'Suspicious Vehicle Movement',
    severity: 'Critical',
    status: 'Active',
    vehicleId: 'VH-1002',
    vehiclePlate: 'MH 04 BT 9876',
    plate: 'MH 04 BT 9876',
    cameraId: 'CAM-002',
    cameraName: 'Sion Circle Junction',
    location: 'Sion Circle Junction, Central Corridor',
    timestamp: '2026-09-07T06:10:00Z',
    description: 'Suspected stolen vehicle detected by ANPR correlation while transiting Sion Circle junction.',
    message: 'Suspected stolen vehicle detected at Sion Circle Junction',
    coords: { lat: 19.0390, lng: 72.8619 },
    speed: 38,
  },
  {
    id: 'ALT-002',
    type: 'Overspeed Detection',
    severity: 'High',
    status: 'Active',
    vehicleId: 'VH-1005',
    vehiclePlate: 'MH 12 AB 3310',
    plate: 'MH 12 AB 3310',
    cameraId: 'CAM-001',
    cameraName: 'Bandra-Worli Sea Link Toll',
    location: 'Bandra-Worli Sea Link Toll, Mumbai West',
    timestamp: '2026-09-07T05:58:00Z',
    description: 'Vehicle clocked at 112 km/h exceeding the maximum configured 80 km/h corridor speed limit.',
    message: 'Vehicle clocked at 112 km/h in an 80 km/h Sea Link zone',
    coords: { lat: 19.0270, lng: 72.8180 },
    speed: 112,
  },
  {
    id: 'ALT-003',
    type: 'Camera Offline',
    severity: 'Medium',
    status: 'Investigating',
    vehicleId: null,
    vehiclePlate: null,
    plate: null,
    cameraId: 'CAM-004',
    cameraName: 'Palm Beach Road Sector-19',
    location: 'Palm Beach Road Sector-19, Navi Mumbai South',
    timestamp: '2026-09-07T04:45:00Z',
    description: 'Optical fiber feed and telemetry heartbeat dropped. Field maintenance team dispatched.',
    message: 'Camera CAM-004 (Palm Beach Road Sector-19) signal dropped',
    coords: { lat: 19.0195, lng: 73.0200 },
    speed: null,
  },
  {
    id: 'ALT-004',
    type: 'Wrong-Way Driving',
    severity: 'Critical',
    status: 'Resolved',
    vehicleId: 'VH-1003',
    vehiclePlate: 'MH 43 DK 5541',
    plate: 'MH 43 DK 5541',
    cameraId: 'CAM-003',
    cameraName: 'Vashi Bridge Toll Plaza',
    location: 'Vashi Bridge Toll Plaza, Navi Mumbai Entry',
    timestamp: '2026-09-07T06:05:00Z',
    description: 'Wrong-way motorcycle detected on northbound Vashi Bridge approach ramp. Traffic police intercepted vehicle.',
    message: 'Wrong-way motorcycle detected on Vashi Bridge approach',
    coords: { lat: 19.0620, lng: 72.9850 },
    speed: 74,
  },
  {
    id: 'ALT-005',
    type: 'Heavy Congestion',
    severity: 'Low',
    status: 'Active',
    vehicleId: null,
    vehiclePlate: null,
    plate: null,
    cameraId: 'CAM-005',
    cameraName: 'Eastern Freeway Chembur Exit',
    location: 'Eastern Freeway Chembur Exit, Mumbai East',
    timestamp: '2026-09-07T06:00:00Z',
    description: 'High vehicular concentration causing significant merge delay and exit queue spillback onto mainline.',
    message: 'Heavy congestion detected — Eastern Freeway Chembur Exit',
    coords: { lat: 19.0550, lng: 72.8880 },
    speed: 24,
  },
  {
    id: 'ALT-006',
    type: 'Route Anomaly',
    severity: 'High',
    status: 'Investigating',
    vehicleId: 'VH-1001',
    vehiclePlate: 'MH 01 AV 1234',
    plate: 'MH 01 AV 1234',
    cameraId: 'CAM-006',
    cameraName: 'Marine Drive Promenade',
    location: 'Marine Drive Promenade, South Mumbai',
    timestamp: '2026-09-07T05:30:00Z',
    description: 'Vehicle trajectory deviated from scheduled commercial delivery corridor into restricted coastal zone.',
    message: 'Vehicle trajectory deviated into restricted coastal zone',
    coords: { lat: 18.9430, lng: 72.8230 },
    speed: 52,
  },
  {
    id: 'ALT-007',
    type: 'Traffic Density Spike',
    severity: 'High',
    status: 'Active',
    vehicleId: null,
    vehiclePlate: null,
    plate: null,
    cameraId: 'CAM-002',
    cameraName: 'Sion Circle Junction',
    location: 'Sion Circle Junction, Central Corridor',
    timestamp: '2026-09-07T06:12:00Z',
    description: 'Density spike exceeded 90% threshold with flow volume reaching 1,480 vph during morning rush peak.',
    message: 'Traffic density spike exceeded 90% threshold',
    coords: { lat: 19.0390, lng: 72.8619 },
    speed: 18,
  },
  {
    id: 'ALT-008',
    type: 'Camera Warning',
    severity: 'Medium',
    status: 'Investigating',
    vehicleId: null,
    vehiclePlate: null,
    plate: null,
    cameraId: 'CAM-003',
    cameraName: 'Vashi Bridge Toll Plaza',
    location: 'Vashi Bridge Toll Plaza, Navi Mumbai Entry',
    timestamp: '2026-09-07T05:55:00Z',
    description: 'Telemetry reports packet latency of 340ms exceeding normal 50ms operating limit. Potential network jitter.',
    message: 'High network latency detected on camera optical link',
    coords: { lat: 19.0620, lng: 72.9850 },
    speed: null,
  },
  {
    id: 'ALT-009',
    type: 'Overspeed Detection',
    severity: 'Critical',
    status: 'Active',
    vehicleId: 'VH-1005',
    vehiclePlate: 'MH 12 AB 3310',
    plate: 'MH 12 AB 3310',
    cameraId: 'CAM-005',
    cameraName: 'Eastern Freeway Chembur Exit',
    location: 'Eastern Freeway Chembur Exit, Mumbai East',
    timestamp: '2026-09-07T04:55:00Z',
    description: 'Extreme speed recorded at 98 km/h in a 60 km/h restricted terminal curve section.',
    message: 'Severe speed violation recorded in terminal curve',
    coords: { lat: 19.0550, lng: 72.8880 },
    speed: 98,
  },
  {
    id: 'ALT-010',
    type: 'Route Anomaly',
    severity: 'Medium',
    status: 'Resolved',
    vehicleId: 'VH-1004',
    vehiclePlate: 'MH 02 CF 4421',
    plate: 'MH 02 CF 4421',
    cameraId: 'CAM-001',
    cameraName: 'Bandra-Worli Sea Link Toll',
    location: 'Bandra-Worli Sea Link Toll, Mumbai West',
    timestamp: '2026-09-07T05:58:00Z',
    description: 'Inter-city bus routed through toll plaza without valid transponder lane match. Manually verified & resolved.',
    message: 'Commercial bus lane deviation resolved',
    coords: { lat: 19.0270, lng: 72.8180 },
    speed: 65,
  },
  {
    id: 'ALT-011',
    type: 'Emergency Vehicle Route Request',
    severity: 'Critical',
    status: 'Active',
    vehicleId: 'EV-901',
    vehiclePlate: 'MH 01 AM 9911',
    plate: 'MH 01 AM 9911',
    vehicleType: 'Emergency Cardiac Ambulance',
    cameraId: 'CAM-002',
    cameraName: 'Sion Circle Junction',
    location: 'Sion Circle Junction Approach, Central Corridor',
    timestamp: '2026-09-07T06:14:00Z',
    description: 'Active emergency cardiac response transit. Fast-track green corridor route clearance requested to KEM Hospital Trauma Center.',
    message: 'Emergency Ambulance MH 01 AM 9911 inbound at Sion Circle',
    coords: { lat: 19.0390, lng: 72.8619 },
    speed: 72,
    destination: 'KEM Hospital Trauma Center, Parel',
  },
  {
    id: 'ALT-012',
    type: 'Major Road Blockage / Public Advisory',
    severity: 'High',
    status: 'Active',
    vehicleId: null,
    vehiclePlate: null,
    plate: null,
    eventId: 'EVT-101',
    cameraId: 'CAM-001',
    cameraName: 'Bandra-Worli Sea Link Toll',
    location: 'Dr. Annie Besant Road & Worli Naka, Mumbai West',
    timestamp: '2026-09-07T06:15:00Z',
    description: 'Scheduled political rally & assembly causing heavy corridor merge bottleneck. Pre-emptive detour advisory recommended for approaching motorists.',
    message: 'Political Rally: Heavy congestion ahead at Dr. Annie Besant Road',
    coords: { lat: 19.0270, lng: 72.8180 },
    speed: null,
  },
]

// ─── Traffic Data ─────────────────────────────────────────────────────────────
export const trafficData = [
  { time: '00:00', volume: 120,  speed: 72, incidents: 0 },
  { time: '01:00', volume: 80,   speed: 85, incidents: 0 },
  { time: '02:00', volume: 55,   speed: 90, incidents: 1 },
  { time: '03:00', volume: 40,   speed: 88, incidents: 0 },
  { time: '04:00', volume: 70,   speed: 80, incidents: 0 },
  { time: '05:00', volume: 210,  speed: 65, incidents: 1 },
  { time: '06:00', volume: 580,  speed: 48, incidents: 2 },
  { time: '07:00', volume: 920,  speed: 28, incidents: 4 },
  { time: '08:00', volume: 1100, speed: 18, incidents: 6 },
  { time: '09:00', volume: 870,  speed: 35, incidents: 3 },
  { time: '10:00', volume: 640,  speed: 52, incidents: 1 },
  { time: '11:00', volume: 590,  speed: 58, incidents: 1 },
]

// ─── Analytics Data ───────────────────────────────────────────────────────────
export const analyticsData = {
  summary: {
    totalVehiclesTracked: 1847,
    activeCameras: 4,
    totalCameras: 6,
    openAlerts: 3,
    resolvedAlerts: 1,
    flaggedVehicles: 2,
    averageSpeed: 54,
    peakHourVolume: 1100,
  },
  vehicleTypeBreakdown: [
    { name: 'Cars',        value: 1012 },
    { name: 'Motorcycles', value: 412  },
    { name: 'Trucks',      value: 248  },
    { name: 'Buses',       value: 121  },
    { name: 'Others',      value: 54   },
  ],
  alertsByType: [
    { type: 'Speed Violation', count: 18 },
    { type: 'Stolen Vehicle',  count: 4  },
    { type: 'Wrong Way',       count: 3  },
    { type: 'Congestion',      count: 9  },
    { type: 'Camera Offline',  count: 2  },
  ],
  weeklyVolume: [
    { day: 'Mon', volume: 8200 },
    { day: 'Tue', volume: 7900 },
    { day: 'Wed', volume: 8500 },
    { day: 'Thu', volume: 8100 },
    { day: 'Fri', volume: 9300 },
    { day: 'Sat', volume: 6100 },
    { day: 'Sun', volume: 4800 },
  ],
  topCorridors: [
    { corridor: 'Bandra-Worli Sea Link', avgVolume: 1100, avgSpeed: 74 },
    { corridor: 'Sion Circle',           avgVolume: 980,  avgSpeed: 38 },
    { corridor: 'Vashi Toll Plaza',      avgVolume: 860,  avgSpeed: 52 },
    { corridor: 'Palm Beach Road',       avgVolume: 640,  avgSpeed: 68 },
  ],
}

// ─── Traffic Density Heatmap Geographic Data ─────────────────────────────────
export const trafficHeatmapData = [
  {
    id: 'HM-001',
    name: 'Sion Circle Junction',
    zone: 'Central Corridor',
    lat: 19.0390,
    lng: 72.8619,
    latitude: 19.0390,
    longitude: 72.8619,
    intensity: 0.92,
    level: 'high',
    vehicleCount: 1480,
    avgSpeed: 18,
    status: 'Heavy Congestion',
    radius: 950,
  },
  {
    id: 'HM-002',
    name: 'Eastern Freeway Chembur Exit',
    zone: 'Mumbai East',
    lat: 19.0550,
    lng: 72.8880,
    latitude: 19.0550,
    longitude: 72.8880,
    intensity: 0.88,
    level: 'high',
    vehicleCount: 1320,
    avgSpeed: 24,
    status: 'Severe Slowdown',
    radius: 900,
  },
  {
    id: 'HM-003',
    name: 'Kurla Kamani Junction',
    zone: 'Central Suburbs',
    lat: 19.0720,
    lng: 72.8800,
    latitude: 19.0720,
    longitude: 72.8800,
    intensity: 0.90,
    level: 'high',
    vehicleCount: 1410,
    avgSpeed: 16,
    status: 'Gridlock Warning',
    radius: 920,
  },
  {
    id: 'HM-004',
    name: 'Dadar TT Circle',
    zone: 'South-Central Hub',
    lat: 19.0178,
    lng: 72.8478,
    latitude: 19.0178,
    longitude: 72.8478,
    intensity: 0.85,
    level: 'high',
    vehicleCount: 1290,
    avgSpeed: 20,
    status: 'Heavy Congestion',
    radius: 880,
  },
  {
    id: 'HM-005',
    name: 'Vashi Bridge Toll Plaza',
    zone: 'Navi Mumbai Entry',
    lat: 19.0620,
    lng: 72.9850,
    latitude: 19.0620,
    longitude: 72.9850,
    intensity: 0.72,
    level: 'medium',
    vehicleCount: 1150,
    avgSpeed: 35,
    status: 'Moderate Flow',
    radius: 800,
  },
  {
    id: 'HM-006',
    name: 'Kalanagar Bandra East',
    zone: 'Western Corridor',
    lat: 19.0600,
    lng: 72.8520,
    latitude: 19.0600,
    longitude: 72.8520,
    intensity: 0.65,
    level: 'medium',
    vehicleCount: 980,
    avgSpeed: 32,
    status: 'Steady Traffic',
    radius: 750,
  },
  {
    id: 'HM-007',
    name: 'Ghatkopar Mankhurd Link Road',
    zone: 'Eastern Hub',
    lat: 19.0810,
    lng: 72.9150,
    latitude: 19.0810,
    longitude: 72.9150,
    intensity: 0.62,
    level: 'medium',
    vehicleCount: 890,
    avgSpeed: 40,
    status: 'Moderate Flow',
    radius: 720,
  },
  {
    id: 'HM-008',
    name: 'Bandra-Worli Sea Link Toll',
    zone: 'Mumbai West',
    lat: 19.0270,
    lng: 72.8180,
    latitude: 19.0270,
    longitude: 72.8180,
    intensity: 0.55,
    level: 'medium',
    vehicleCount: 940,
    avgSpeed: 58,
    status: 'Smooth Transit',
    radius: 700,
  },
  {
    id: 'HM-009',
    name: 'Worli Naka Junction',
    zone: 'South Mumbai Central',
    lat: 19.0060,
    lng: 72.8170,
    latitude: 19.0060,
    longitude: 72.8170,
    intensity: 0.52,
    level: 'medium',
    vehicleCount: 820,
    avgSpeed: 38,
    status: 'Steady Traffic',
    radius: 680,
  },
  {
    id: 'HM-010',
    name: 'Marine Drive Promenade',
    zone: 'South Mumbai Coast',
    lat: 18.9430,
    lng: 72.8230,
    latitude: 18.9430,
    longitude: 72.8230,
    intensity: 0.32,
    level: 'low',
    vehicleCount: 420,
    avgSpeed: 55,
    status: 'Free Flow',
    radius: 600,
  },
  {
    id: 'HM-011',
    name: 'Palm Beach Road Sector-19',
    zone: 'Navi Mumbai South',
    lat: 19.0195,
    lng: 73.0200,
    latitude: 19.0195,
    longitude: 73.0200,
    intensity: 0.28,
    level: 'low',
    vehicleCount: 380,
    avgSpeed: 68,
    status: 'Free Flow',
    radius: 580,
  },
  {
    id: 'HM-012',
    name: 'Belapur CBD Flyover',
    zone: 'Navi Mumbai Hub',
    lat: 19.0140,
    lng: 73.0410,
    latitude: 19.0140,
    longitude: 73.0410,
    intensity: 0.35,
    level: 'low',
    vehicleCount: 490,
    avgSpeed: 62,
    status: 'Free Flow',
    radius: 620,
  },
]

// ─── Speed Trend Analytics Data ──────────────────────────────────────────────
export const speedTrendData = [
  { time: '00:00', avgSpeed: 72, targetLimit: 60, minSpeed: 60, maxSpeed: 85, density: 'low' },
  { time: '01:00', avgSpeed: 85, targetLimit: 60, minSpeed: 70, maxSpeed: 95, density: 'low' },
  { time: '02:00', avgSpeed: 90, targetLimit: 60, minSpeed: 75, maxSpeed: 100, density: 'low' },
  { time: '03:00', avgSpeed: 88, targetLimit: 60, minSpeed: 72, maxSpeed: 98, density: 'low' },
  { time: '04:00', avgSpeed: 80, targetLimit: 60, minSpeed: 65, maxSpeed: 92, density: 'low' },
  { time: '05:00', avgSpeed: 65, targetLimit: 60, minSpeed: 50, maxSpeed: 80, density: 'medium' },
  { time: '06:00', avgSpeed: 48, targetLimit: 60, minSpeed: 35, maxSpeed: 62, density: 'medium' },
  { time: '07:00', avgSpeed: 28, targetLimit: 60, minSpeed: 18, maxSpeed: 42, density: 'high' },
  { time: '08:00', avgSpeed: 18, targetLimit: 60, minSpeed: 12, maxSpeed: 26, density: 'high' },
  { time: '09:00', avgSpeed: 35, targetLimit: 60, minSpeed: 22, maxSpeed: 48, density: 'high' },
  { time: '10:00', avgSpeed: 52, targetLimit: 60, minSpeed: 38, maxSpeed: 64, density: 'medium' },
  { time: '11:00', avgSpeed: 58, targetLimit: 60, minSpeed: 44, maxSpeed: 70, density: 'medium' },
]

// ─── Top Congested Zones ─────────────────────────────────────────────────────
export const congestionZonesData = [
  {
    id: 'CZ-01',
    location: 'Sion Circle Junction',
    corridor: 'Central Corridor (LBS / Eastern Exp)',
    level: 'Critical',
    density: 92,
    avgSpeed: 18,
    volume: 1480,
    status: 'Severe Gridlock',
    trend: '+8.5%',
    trendDirection: 'up',
  },
  {
    id: 'CZ-02',
    location: 'Kurla Kamani Junction',
    corridor: 'Central Suburbs (BKC Connector)',
    level: 'Critical',
    density: 90,
    avgSpeed: 16,
    volume: 1410,
    status: 'Bottleneck',
    trend: '+6.2%',
    trendDirection: 'up',
  },
  {
    id: 'CZ-03',
    location: 'Eastern Freeway Chembur Exit',
    corridor: 'Mumbai East (Freeway Terminal)',
    level: 'High',
    density: 88,
    avgSpeed: 24,
    volume: 1320,
    status: 'Heavy Crawl',
    trend: '+4.1%',
    trendDirection: 'up',
  },
  {
    id: 'CZ-04',
    location: 'Dadar TT Circle',
    corridor: 'South-Central Hub (Dr. BA Road)',
    level: 'High',
    density: 85,
    avgSpeed: 20,
    volume: 1290,
    status: 'High Density',
    trend: '+3.0%',
    trendDirection: 'up',
  },
  {
    id: 'CZ-05',
    location: 'Vashi Bridge Toll Plaza',
    corridor: 'Navi Mumbai Entry (Sion-Panvel Hwy)',
    level: 'Medium',
    density: 72,
    avgSpeed: 35,
    volume: 1150,
    status: 'Steady Queue',
    trend: '-2.4%',
    trendDirection: 'down',
  },
]

// ─── Traffic Insights ────────────────────────────────────────────────────────
export const trafficInsightsData = [
  {
    id: 'INS-001',
    category: 'Peak Flow',
    severity: 'warning',
    title: 'Morning Peak Hour Detected (08:00–10:00)',
    description: 'Network volume peaked at 1,100 vph across Sion Circle and Sea Link approaches. Network congestion index touched 92%.',
    timestamp: '10 mins ago',
    metric: '1,100 vph peak',
    badge: 'Morning Rush',
  },
  {
    id: 'INS-002',
    category: 'Critical Hotspot',
    severity: 'critical',
    title: 'Sion Circle & Chembur Exit Bottlenecks',
    description: 'Average corridor speeds decreased to 18 km/h due to high vehicle concentration and merging bottleneck from Eastern Freeway.',
    timestamp: '25 mins ago',
    metric: '18 km/h avg',
    badge: 'Bottleneck',
  },
  {
    id: 'INS-003',
    category: 'Speed Drop',
    severity: 'advisory',
    title: '14% Velocity Drop in Central Urban Grid',
    description: 'Average transit speeds dropped from 54 km/h to 42 km/h across central urban corridors during commuter transit window.',
    timestamp: '40 mins ago',
    metric: '-14% velocity',
    badge: 'Speed Drop',
  },
  {
    id: 'INS-004',
    category: 'Corridor Optimal',
    severity: 'optimal',
    title: 'Coastal & Navi Mumbai Corridors Free Flowing',
    description: 'Marine Drive and Palm Beach Road maintaining high transit speeds (> 60 km/h) with optimal throughput and zero delays.',
    timestamp: '1 hour ago',
    metric: '68 km/h flow',
    badge: 'Free Flow',
  },
]

// ─── Analytics Comprehensive KPIs ────────────────────────────────────────────
export const analyticsKPIs = [
  {
    id: 'kpi-vehicles',
    label: 'Total Vehicles',
    value: '18,470',
    unit: 'tracked (24h)',
    change: '+12.4%',
    trend: 'up',
    isPositive: true,
    subtext: 'vs previous 24h cycle',
  },
  {
    id: 'kpi-speed',
    label: 'Average Speed',
    value: '42',
    unit: 'km/h',
    change: '+6.2%',
    trend: 'up',
    isPositive: true,
    subtext: 'Across all 6 corridors',
  },
  {
    id: 'kpi-density',
    label: 'Traffic Density',
    value: '68%',
    unit: 'Grid Index',
    change: '-3.1%',
    trend: 'down',
    isPositive: true,
    subtext: 'Moderate-High load',
  },
  {
    id: 'kpi-congestion',
    label: 'Congestion Zones',
    value: '4',
    unit: 'Critical Nodes',
    change: '+1 zone',
    trend: 'up',
    isPositive: false,
    subtext: 'Sion & Kurla bottlenecks',
  },
  {
    id: 'kpi-cameras',
    label: 'Active Cameras',
    value: '4 / 6',
    unit: 'Online',
    change: '66.7%',
    trend: 'neutral',
    isPositive: true,
    subtext: '1 warning · 1 offline',
  },
  {
    id: 'kpi-flow',
    label: 'Traffic Flow',
    value: '1,100',
    unit: 'vph Peak',
    change: '+8.0%',
    trend: 'up',
    isPositive: false,
    subtext: 'Peak hour throughput',
  },
]

// ─── Maintenance Operators ───────────────────────────────────────────────────
export const maintenanceOperators = [
  {
    id: 'OP-01',
    name: 'Rahul Sharma',
    role: 'Senior Field Telecom Engineer',
    phone: '+91 98201 44521',
    status: 'Available',
    location: 'Navi Mumbai South - Sector 15',
    coords: { lat: 19.0220, lng: 73.0180 },
    distanceKm: 2.1,
    activeTasks: 0,
    specialty: 'Fiber Optics & Node Telemetry',
    rating: '4.9/5.0',
    badgeColor: 'emerald',
  },
  {
    id: 'OP-02',
    name: 'Amit Patel',
    role: 'Hardware & Sensor Specialist',
    phone: '+91 98334 11209',
    status: 'On Field',
    location: 'Central Corridor - Sion East',
    coords: { lat: 19.0410, lng: 72.8650 },
    distanceKm: 6.8,
    activeTasks: 1,
    specialty: 'PTZ Sensors & Power Systems',
    rating: '4.8/5.0',
    badgeColor: 'amber',
  },
  {
    id: 'OP-03',
    name: 'Priya Desai',
    role: 'Network Operations Technician',
    phone: '+91 98190 77634',
    status: 'Available',
    location: 'Mumbai West - Bandra Reclamation',
    coords: { lat: 19.0300, lng: 72.8250 },
    distanceKm: 11.4,
    activeTasks: 0,
    specialty: 'Optical Switch & Edge Gateway',
    rating: '4.9/5.0',
    badgeColor: 'emerald',
  },
]

// ─── Police Stations Fleet ──────────────────────────────────────────────────
export const policeStations = [
  {
    id: 'PS-01',
    name: 'Sion Police Station',
    zone: 'Central Zone',
    location: 'Sion Circle West, Mumbai',
    distanceKm: 0.8,
    phone: '+91 22 2407 1234',
    officerOnDuty: 'Inspector S. K. Kadam',
    assignedZone: 'Central Corridor',
  },
  {
    id: 'PS-02',
    name: 'Worli Police Station',
    zone: 'South Zone',
    location: 'Dr. Annie Besant Rd, Worli',
    distanceKm: 1.4,
    phone: '+91 22 2493 5678',
    officerOnDuty: 'Inspector V. R. Pawar',
    assignedZone: 'Mumbai West',
  },
  {
    id: 'PS-03',
    name: 'Vashi Police Station',
    zone: 'Navi Mumbai Zone',
    location: 'Sector 17, Vashi, Navi Mumbai',
    distanceKm: 1.1,
    phone: '+91 22 2789 9012',
    officerOnDuty: 'Inspector A. M. Shinde',
    assignedZone: 'Navi Mumbai Entry',
  },
  {
    id: 'PS-04',
    name: 'Marine Drive Police Station',
    zone: 'South Mumbai Zone',
    location: 'Dinshaw Vacha Rd, Churchgate',
    distanceKm: 0.9,
    phone: '+91 22 2281 3344',
    officerOnDuty: 'Inspector M. N. More',
    assignedZone: 'South Mumbai',
  },
]

// ─── Public Traffic Events ──────────────────────────────────────────────────
// ─── Public Traffic Events ──────────────────────────────────────────────────
export const publicTrafficEvents = [
  {
    id: 'EVT-101',
    title: 'Political Rally & Procession',
    category: 'Political Rally',
    severity: 'High',
    affectedRoad: 'Dr. Annie Besant Road & Worli Naka',
    zone: 'Mumbai West',
    expectedDuration: '45 mins',
    expectedImpact: 'Heavy congestion expected',
    etaWarningMinutes: 8,
    warningMessage: 'Traffic advisory: Heavy congestion expected ahead in 8 minutes. Please follow recommended detour.',
    alternateRoute: 'Worli Seaface Road → Senapati Bapat Marg → Tulsi Pipe Road',
    alternateRouteSteps: ['Worli Seaface Road', 'Senapati Bapat Marg', 'Tulsi Pipe Road'],
    alternateRouteTime: '14 min (saves 22 min)',
    affectedTravelersCount: 340,
    targetAudience: 'Commuters approaching affected zone (340 vehicles)',
  },
  {
    id: 'EVT-102',
    title: 'Multi-Vehicle Collision Blockage',
    category: 'Accident',
    severity: 'Critical',
    affectedRoad: 'Eastern Freeway Chembur Exit Ramp',
    zone: 'Mumbai East',
    expectedDuration: '60 mins',
    expectedImpact: 'Severe blockage expected',
    etaWarningMinutes: 6,
    warningMessage: 'Traffic advisory: Multi-vehicle accident ahead in 6 minutes. Exit ramp blocked.',
    alternateRoute: 'Sion-Trombay Road → Ghatkopar-Mankhurd Link Road → LBS Marg',
    alternateRouteSteps: ['Sion-Trombay Road', 'Ghatkopar-Mankhurd Link Road', 'LBS Marg'],
    alternateRouteTime: '18 min (saves 35 min)',
    affectedTravelersCount: 512,
    targetAudience: 'Commuters approaching affected zone (512 vehicles)',
  },
  {
    id: 'EVT-103',
    title: 'Chemical Tanker Oil Spill',
    category: 'Oil Spill',
    severity: 'Critical',
    affectedRoad: 'Vashi Bridge Inbound Expressway Lane 2 & 3',
    zone: 'Navi Mumbai Entry',
    expectedDuration: '90 mins',
    expectedImpact: 'Hazardous lane closure',
    etaWarningMinutes: 10,
    warningMessage: 'Traffic advisory: Hazardous oil spill & lane closure ahead in 10 minutes. Reduce speed.',
    alternateRoute: 'Airoli Bridge Corridor → Thane-Belapur Expressway → Mulund Check Naka',
    alternateRouteSteps: ['Airoli Bridge Corridor', 'Thane-Belapur Expressway', 'Mulund Check Naka'],
    alternateRouteTime: '22 min (saves 40 min)',
    affectedTravelersCount: 780,
    targetAudience: 'Commuters approaching affected zone (780 vehicles)',
  },
  {
    id: 'EVT-104',
    title: 'Water Main Burst & Road Blockage',
    category: 'Road Blockage',
    severity: 'High',
    affectedRoad: 'Sion Circle Southbound Underpass',
    zone: 'Central Corridor',
    expectedDuration: '120 mins',
    expectedImpact: 'Underpass inundation & closure',
    etaWarningMinutes: 5,
    warningMessage: 'Traffic advisory: Underpass road blockage ahead in 5 minutes. Diversion in effect.',
    alternateRoute: 'Bhaudaji Road Flyover → King\'s Circle Bypass → Tilak Hospital Marg',
    alternateRouteSteps: ['Bhaudaji Road Flyover', 'King\'s Circle Bypass', 'Tilak Hospital Marg'],
    alternateRouteTime: '11 min (saves 19 min)',
    affectedTravelersCount: 425,
    targetAudience: 'Commuters approaching affected zone (425 vehicles)',
  },
  {
    id: 'EVT-105',
    title: 'Peak-Hour Gridlock & Bottleneck',
    category: 'Major Congestion',
    severity: 'High',
    affectedRoad: 'Marine Drive & Nariman Point Corridor',
    zone: 'South Mumbai',
    expectedDuration: '50 mins',
    expectedImpact: 'Severe merge bottleneck',
    etaWarningMinutes: 7,
    warningMessage: 'Traffic advisory: Major congestion and gridlock expected ahead in 7 minutes.',
    alternateRoute: 'Maharshi Karve Road → Madame Cama Marg → Cuffe Parade Freeway',
    alternateRouteSteps: ['Maharshi Karve Road', 'Madame Cama Marg', 'Cuffe Parade Freeway'],
    alternateRouteTime: '15 min (saves 25 min)',
    affectedTravelersCount: 620,
    targetAudience: 'Commuters approaching affected zone (620 vehicles)',
  },
]

// Helper to find nearest police station by camera or location
export const getNearestPoliceStation = (locationOrCamera) => {
  const str = String(locationOrCamera || '').toLowerCase()
  if (str.includes('sion') || str.includes('cam-002')) return policeStations[0]
  if (str.includes('worli') || str.includes('bandra') || str.includes('cam-001')) return policeStations[1]
  if (str.includes('vashi') || str.includes('palm beach') || str.includes('cam-003') || str.includes('cam-004')) return policeStations[2]
  if (str.includes('marine drive') || str.includes('cam-006')) return policeStations[3]
  return policeStations[0]
}

// ─── Alert Action & Prevention Recommendation Logic ─────────────────────────
export const getAlertRecommendation = (alert) => {
  if (!alert) return null

  const alertType = (alert.type || '').toLowerCase()
  const cameraId = alert.cameraId || 'CAM-00X'
  const location = alert.location || 'Corridor Grid'
  const plate = alert.vehiclePlate || alert.plate || 'MH 04 BT 9876'
  const timeStr = alert.timestamp 
    ? new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '14:32'

  // 1. Emergency Vehicle Route Recommendation (Feature 4)
  if (
    alertType.includes('emergency vehicle') || 
    alertType.includes('ambulance') || 
    alertType.includes('green corridor') ||
    alert.vehicleType?.toLowerCase().includes('ambulance')
  ) {
    return {
      category: 'emergency_route',
      recommendation: 'Approve Emergency Green Corridor Route',
      recommendationDetail: 'Emergency vehicle detected in transit. Automated downstream signal synchronization and low-congestion routing recommended.',
      vehiclePlate: plate,
      vehicleType: alert.vehicleType || 'Ambulance A-01',
      currentLocation: location,
      destination: alert.destination || 'City Hospital / KEM Trauma Center',
      recommendedRoute: 'Road A (Eastern Freeway Ramp) → Road B (P D\'Mello Bypass) → Road C (Acharya Donde Marg)',
      routeSteps: ['Road A (Eastern Freeway Ramp)', 'Road B (P D\'Mello Bypass)', 'Road C (Acharya Donde Marg)'],
      estimatedTime: '12 min',
      standardTime: '28 min',
      timeSaved: '16 min saved',
      congestionLevel: 'Low',
      actionLabel: 'Approve Route Recommendation',
      actionType: 'emergency_route_approval',
      confirmationMessage: '✓ Emergency route recommendation approved',
    }
  }

  // 2. Public Traffic Advisory (Feature 1 & Feature 2)
  if (
    alertType.includes('public advisory') || 
    alertType.includes('blockage') || 
    alertType.includes('rally') || 
    alertType.includes('oil spill') || 
    alertType.includes('accident') ||
    alert.eventId
  ) {
    const event = publicTrafficEvents.find(e => e.id === alert.eventId) || publicTrafficEvents[0]
    return {
      category: 'public_advisory',
      recommendation: 'Send Public Advisory & Recommended Alternate Route',
      recommendationDetail: `${event.title} causing traffic disruption on ${event.affectedRoad}. Warn approaching commuters before they reach the affected area.`,
      eventTitle: event.title,
      eventCategory: event.category,
      affectedRoad: event.affectedRoad,
      expectedImpact: event.expectedImpact,
      expectedDuration: event.expectedDuration,
      etaWarningMinutes: event.etaWarningMinutes,
      warningMessage: event.warningMessage,
      alternateRoute: event.alternateRoute,
      alternateRouteSteps: event.alternateRouteSteps,
      alternateRouteTime: event.alternateRouteTime,
      affectedTravelersCount: event.affectedTravelersCount,
      targetAudience: event.targetAudience,
      actionLabel: 'Send Public Advisory',
      actionType: 'public_advisory_broadcast',
      confirmationMessage: '✓ Public advisory published',
    }
  }

  // 3. Police Escalation: Suspected Vehicle / Blacklisted / Unusual Route Anomaly (Feature 3)
  if (
    alertType.includes('suspicious') || 
    alertType.includes('suspected') || 
    alertType.includes('stolen') || 
    alertType.includes('blacklisted') || 
    alertType.includes('unusual') || 
    alertType.includes('route anomaly') || 
    alertType.includes('flagged')
  ) {
    const station = getNearestPoliceStation(alert.location || alert.cameraId)
    const reasonText = alert.description || alert.message || 'Unusual route movement'
    return {
      category: 'police_escalation',
      recommendation: 'Send Incident Report to Nearest Police Station',
      recommendationDetail: `Automated ANPR match confirmed target with suspicious/unusual movement near ${cameraId}. Rapid law-enforcement intercept recommended.`,
      vehiclePlate: plate,
      lastSeen: `Camera ${cameraId} · ${location}`,
      time: timeStr,
      reason: reasonText,
      nearestPoliceStation: station,
      prefilledPoliceMessage: `Suspected vehicle ${plate} detected near Camera ${cameraId}. Unusual route movement identified. Last detected at ${timeStr}. Please review and take appropriate action.`,
      actionLabel: 'Send to Police Station',
      actionType: 'police_escalation',
      confirmationMessage: '✓ Incident sent successfully',
    }
  }

  // 4. Camera Offline / Hardware Maintenance
  if (
    alertType.includes('camera offline') || 
    alertType.includes('camera warning') || 
    alertType.includes('signal dropped') || 
    alertType.includes('latency')
  ) {
    const availableOperators = maintenanceOperators.filter(op => op.status === 'Available')
    const recommendedOp = availableOperators.length > 0
      ? availableOperators.reduce((prev, curr) => (curr.distanceKm < prev.distanceKm ? curr : prev), availableOperators[0])
      : maintenanceOperators[0]

    return {
      category: 'maintenance',
      recommendation: 'Assign Field Maintenance Technician',
      recommendationDetail: `ASTRIX detected optical link drop and heartbeat timeout on sensor node ${cameraId}. Immediate field inspection recommended to restore telemetry feeds.`,
      recommendedOperator: recommendedOp,
      recommendationReason: `Available and closest to the affected camera (${recommendedOp.distanceKm} km away in ${recommendedOp.location}).`,
      prefilledMessage: `Camera ${cameraId} is offline at ${location}. Please inspect optical feed, check power supply, and restore the camera.`,
      actionLabel: 'Send to Operator',
      actionType: 'dispatch_maintenance',
      confirmationMessage: `Message sent to ${recommendedOp.name}. Maintenance dispatch ticket logged.`,
    }
  }

  // 5. Heavy Congestion / Traffic Density Spike
  if (alertType.includes('congestion') || alertType.includes('density spike') || alertType.includes('traffic density')) {
    return {
      category: 'traffic_management',
      recommendation: 'Divert traffic to an alternate route.',
      recommendationDetail: 'Traffic density is increasing and average corridor speed is falling below 20 km/h. Divert inbound vehicular flow to relieve merge bottlenecks.',
      preventionAction: 'Apply Traffic Diversion',
      actionLabel: 'Apply Traffic Diversion',
      actionType: 'traffic_diversion',
      secondaryAction: {
        label: 'Increase Green-Light Duration (+20s)',
        actionType: 'signal_timing',
        detail: 'Recommended traffic-management action for inbound corridor signal cycle.',
        confirmationMessage: 'Green-light duration advisory (+20s) broadcast to corridor controller.',
      },
      confirmationMessage: 'Traffic diversion recommendation applied. Electronic VMS gantries updated and dynamic routing advisory published.',
    }
  }

  // 6. Overspeed Detection
  if (alertType.includes('overspeed') || alertType.includes('speed violation')) {
    return {
      category: 'enforcement',
      recommendation: 'Issue Automated Speed Advisory & Notify Downstream Checkpoint',
      recommendationDetail: `Vehicle recorded at ${alert.speed ? alert.speed + ' km/h' : 'excessive velocity'}. Transmit automated speed violation log and alert downstream checkpoint post.`,
      preventionAction: 'Notify Downstream Checkpoint',
      actionLabel: 'Notify Downstream Checkpoint',
      actionType: 'checkpoint_advisory',
      confirmationMessage: 'Downstream toll post and PCR unit alerted with target vehicle telemetry and speed record.',
    }
  }

  // 7. Wrong-Way Driving
  if (alertType.includes('wrong-way') || alertType.includes('wrong way')) {
    return {
      category: 'safety_emergency',
      recommendation: 'Activate Overhead Hazard Warning & Alert Emergency Response',
      recommendationDetail: 'Immediate collision hazard detected on transit corridor approach. Flash emergency warning gantries and notify local traffic control.',
      preventionAction: 'Activate Emergency Hazard Warning',
      actionLabel: 'Activate Hazard Warning',
      actionType: 'hazard_warning',
      confirmationMessage: 'Emergency hazard advisory activated on overhead variable message signs. Traffic control alerted.',
    }
  }

  // Fallback / General Alert
  return {
    category: 'general',
    recommendation: 'Apply Automated Corridor Safety Protocol',
    recommendationDetail: 'Incident event requires standard verification and notification to corridor dispatch.',
    preventionAction: 'Apply Recommendation',
    actionLabel: 'Apply Recommendation',
    actionType: 'general_recommendation',
    confirmationMessage: 'Incident prevention protocol successfully applied.',
  }
}
