/**
 * hooks/useWebSocket.js
 *
 * Placeholder WebSocket hook.
 * Currently returns static mock state — no real connection is made.
 * Replace the internals with a real WebSocket or socket.io client
 * once the backend is available.
 */

import { useCallback, useEffect, useRef, useState } from 'react'

const WS_STATES = {
  CONNECTING: 'connecting',
  OPEN: 'open',
  CLOSING: 'closing',
  CLOSED: 'closed',
}

/**
 * @param {string}   url          - WebSocket URL (not used yet — placeholder)
 * @param {object}   [options]
 * @param {boolean}  [options.enabled=false] - Set to true to activate the connection
 * @param {Function} [options.onMessage]     - Called with each parsed message
 */
export function useWebSocket(url, { enabled = false, onMessage } = {}) {
  const [status, setStatus] = useState(WS_STATES.CLOSED)
  const [lastMessage, setLastMessage] = useState(null)
  const [error, setError] = useState(null)
  const wsRef = useRef(null)

  // Placeholder: when enabled & backend is ready, open the connection here.
  useEffect(() => {
    if (!enabled || !url) return

    // TODO: Uncomment when the backend WebSocket server is available.
    //
    // setStatus(WS_STATES.CONNECTING)
    // wsRef.current = new WebSocket(url)
    //
    // wsRef.current.onopen = () => setStatus(WS_STATES.OPEN)
    // wsRef.current.onerror = (e) => setError(e)
    // wsRef.current.onclose = () => setStatus(WS_STATES.CLOSED)
    // wsRef.current.onmessage = (e) => {
    //   const msg = JSON.parse(e.data)
    //   setLastMessage(msg)
    //   onMessage?.(msg)
    // }
    //
    // return () => {
    //   setStatus(WS_STATES.CLOSING)
    //   wsRef.current.close()
    // }

    console.info('[useWebSocket] Placeholder — real connection disabled.')
  }, [enabled, url, onMessage])

  /** Send a message when the socket is open */
  const sendMessage = useCallback((data) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(data))
    } else {
      console.warn('[useWebSocket] Socket not open — message not sent:', data)
    }
  }, [])

  /** Manually close the connection */
  const disconnect = useCallback(() => {
    wsRef.current?.close()
  }, [])

  return {
    status,
    isConnected: status === WS_STATES.OPEN,
    lastMessage,
    error,
    sendMessage,
    disconnect,
  }
}

export default useWebSocket
