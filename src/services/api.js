/**
 * services/api.js
 *
 * Frontend API abstraction layer.
 * Currently backed entirely by mock data.
 * When the backend is ready, replace each function body with a real fetch() call.
 *
 * Convention:
 *   - All functions return a Promise so callers never need to change their await syntax.
 *   - Simulate a small network delay so the UI can render loading states.
 */

import {
  cameras,
  vehicles,
  trajectories,
  alerts,
  trafficData,
  analyticsData,
} from '../data/mockData'

// Simulated API latency (ms)
const MOCK_DELAY = 400

const delay = (ms = MOCK_DELAY) => new Promise((res) => setTimeout(res, ms))

// ─── Cameras ─────────────────────────────────────────────────────────────────

export const getCameras = async () => {
  await delay()
  return { data: cameras, total: cameras.length }
}

export const getCameraById = async (id) => {
  await delay()
  const camera = cameras.find((c) => c.id === id)
  if (!camera) throw new Error(`Camera ${id} not found`)
  return { data: camera }
}

// ─── Vehicles ─────────────────────────────────────────────────────────────────

export const getVehicles = async ({ flagged } = {}) => {
  await delay()
  const result = flagged !== undefined
    ? vehicles.filter((v) => v.flagged === flagged)
    : vehicles
  return { data: result, total: result.length }
}

export const getVehicleById = async (id) => {
  await delay()
  const vehicle = vehicles.find((v) => v.id === id)
  if (!vehicle) throw new Error(`Vehicle ${id} not found`)
  return { data: vehicle }
}

export const searchVehicleByPlate = async (plate) => {
  await delay()
  const result = vehicles.filter((v) =>
    v.plate.toLowerCase().includes(plate.toLowerCase())
  )
  return { data: result, total: result.length }
}

// ─── Trajectories ─────────────────────────────────────────────────────────────

export const getTrajectories = async () => {
  await delay()
  return { data: trajectories, total: trajectories.length }
}

export const getTrajectoryByVehicle = async (vehicleId) => {
  await delay()
  const trajectory = trajectories.find((t) => t.vehicleId === vehicleId)
  if (!trajectory) return { data: null }
  return { data: trajectory }
}

// ─── Alerts ───────────────────────────────────────────────────────────────────

export const getAlerts = async ({ status, severity } = {}) => {
  await delay()
  let result = [...alerts]
  if (status)   result = result.filter((a) => a.status === status)
  if (severity) result = result.filter((a) => a.severity === severity)
  return { data: result, total: result.length }
}

export const getAlertById = async (id) => {
  await delay()
  const alert = alerts.find((a) => a.id === id)
  if (!alert) throw new Error(`Alert ${id} not found`)
  return { data: alert }
}

export const acknowledgeAlert = async (id) => {
  await delay()
  // In production this would PATCH /alerts/:id
  console.info(`[api] Alert ${id} acknowledged (mock)`)
  return { success: true }
}

// ─── Traffic ──────────────────────────────────────────────────────────────────

export const getTrafficData = async () => {
  await delay()
  return { data: trafficData }
}

// ─── Analytics ────────────────────────────────────────────────────────────────

export const getAnalyticsData = async () => {
  await delay()
  return { data: analyticsData }
}
