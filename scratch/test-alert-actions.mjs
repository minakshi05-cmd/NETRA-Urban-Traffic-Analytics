import { alerts, maintenanceOperators, getAlertRecommendation } from '../src/data/mockData.js'

console.log('=== VERIFYING ALERT ACTIONS & RECOMMENDATIONS ===\n')

// 1. Verify mock maintenance operators
console.log(`[1] Maintenance Operators Count: ${maintenanceOperators.length}`)
if (maintenanceOperators.length !== 3) {
  throw new Error(`Expected 3 operators, got ${maintenanceOperators.length}`)
}
maintenanceOperators.forEach(op => {
  console.log(`  - Operator: ${op.name} (${op.role}) | Status: ${op.status} | Dist: ${op.distanceKm}km | Loc: ${op.location}`)
})

// 2. Verify Camera Offline alert (ALT-003)
console.log('\n[2] Testing ALT-003 (Camera Offline)...')
const alt003 = alerts.find(a => a.id === 'ALT-003')
const rec003 = getAlertRecommendation(alt003)
console.log('  Category:', rec003.category)
console.log('  Recommendation:', rec003.recommendation)
console.log('  Recommended Operator:', rec003.recommendedOperator.name)
console.log('  Reason:', rec003.recommendationReason)
console.log('  Prefilled Message:', rec003.prefilledMessage)
console.log('  Action Label:', rec003.actionLabel)

if (rec003.recommendedOperator.name !== 'Rahul Sharma') {
  throw new Error(`Expected Rahul Sharma to be recommended, got ${rec003.recommendedOperator.name}`)
}
if (!rec003.prefilledMessage.includes('CAM-004')) {
  throw new Error('Prefilled message missing CAM-004')
}

// 3. Testing Congestion Alerts (ALT-005 & ALT-007)
console.log('\n[3] Testing ALT-005 & ALT-007 (Congestion & Density Spike)...')
const alt005 = alerts.find(a => a.id === 'ALT-005')
const rec005 = getAlertRecommendation(alt005)
console.log('  ALT-005 Recommendation:', rec005.recommendation)
console.log('  ALT-005 Action Label:', rec005.actionLabel)
console.log('  ALT-005 Secondary Action:', rec005.secondaryAction?.label)

const alt007 = alerts.find(a => a.id === 'ALT-007')
const rec007 = getAlertRecommendation(alt007)
console.log('  ALT-007 Recommendation:', rec007.recommendation)
console.log('  ALT-007 Action Label:', rec007.actionLabel)

if (rec005.actionLabel !== 'Apply Traffic Diversion') {
  throw new Error(`Expected 'Apply Traffic Diversion', got ${rec005.actionLabel}`)
}

// 4. Test all alerts in dataset
console.log('\n[4] Testing all alerts in dataset...')
alerts.forEach(alert => {
  const rec = getAlertRecommendation(alert)
  if (!rec || !rec.recommendation || (!rec.actionLabel && !rec.preventionAction)) {
    throw new Error(`Invalid recommendation for alert ${alert.id}`)
  }
  console.log(`  ✓ ${alert.id} (${alert.type}) -> [${rec.recommendation}] | Action: [${rec.actionLabel || rec.preventionAction}]`)
})

console.log('\n=== ALL VERIFICATION CHECKS PASSED SUCCESSFULLY ===')
