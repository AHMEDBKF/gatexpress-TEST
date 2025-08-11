// Test Supabase connectivity
const https = require('https')

const testUrl = 'https://esonvrdmoepfsimvvgwe.supabase.co'

console.log('Testing Supabase URL:', testUrl)

https.get(testUrl, (res) => {
  console.log('✅ Connection successful!')
  console.log('Status:', res.statusCode)
  console.log('Headers:', res.headers)
}).on('error', (err) => {
  console.log('❌ Connection failed:', err.message)
  console.log('Error code:', err.code)
})
