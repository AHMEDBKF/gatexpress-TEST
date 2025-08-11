#!/usr/bin/env node

const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

// Configuration options
const PROJECTS = {
  current: {
    name: 'Current Project (wlovjcujpulllwdtmjyu)',
    url: 'https://wlovjcujpulllwdtmjyu.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indsb3ZqY3VqcHVsbGx3ZHRtanl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIwMTQ0MDYsImV4cCI6MjA2NzU5MDQwNn0.pBRatsISFYcvQQGF8A3d3narLDvsQGlzUWvvFVZazbM'
  },
  new: {
    name: 'New Project (Template)',
    url: 'https://your-new-project-id.supabase.co',
    anonKey: 'your-new-anon-key'
  },
  development: {
    name: 'Development (Dummy)',
    url: 'https://dummy.supabase.co',
    anonKey: 'dummy-key'
  }
}

async function testConnection(projectKey, project) {
  console.log(`\n🔧 Testing ${project.name}...`)
  console.log(`URL: ${project.url}`)
  
  try {
    const supabase = createClient(project.url, project.anonKey)
    
    // Test basic connection
    const { data, error } = await supabase.rpc('now')
    
    if (error) {
      console.log(`❌ Connection failed: ${error.message}`)
      return false
    }
    
    console.log(`✅ Connection successful!`)
    console.log(`Server time: ${data}`)
    return true
    
  } catch (err) {
    console.log(`❌ Connection error: ${err.message}`)
    return false
  }
}

async function updateConfig(projectKey) {
  const configPath = path.join(__dirname, 'lib', 'supabase-config.ts')
  
  if (!fs.existsSync(configPath)) {
    console.log('❌ Configuration file not found')
    return false
  }
  
  try {
    let content = fs.readFileSync(configPath, 'utf8')
    
    // Update the ACTIVE_PROJECT line
    content = content.replace(
      /export const ACTIVE_PROJECT = ['"`][^'"`]*['"`]/,
      `export const ACTIVE_PROJECT = '${projectKey}'`
    )
    
    fs.writeFileSync(configPath, content)
    console.log(`✅ Updated configuration to use ${projectKey} project`)
    return true
    
  } catch (err) {
    console.log(`❌ Failed to update configuration: ${err.message}`)
    return false
  }
}

function showMenu() {
  console.log('\n🚀 Supabase Project Setup')
  console.log('========================')
  console.log('1. Test Current Project')
  console.log('2. Test New Project Template')
  console.log('3. Test Development (Dummy)')
  console.log('4. Switch to Current Project')
  console.log('5. Switch to New Project')
  console.log('6. Switch to Development')
  console.log('7. Test All Projects')
  console.log('8. Exit')
  console.log('\nChoose an option (1-8):')
}

async function main() {
  const readline = require('readline')
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  })
  
  const question = (query) => new Promise((resolve) => rl.question(query, resolve))
  
  while (true) {
    showMenu()
    const choice = await question('')
    
    switch (choice) {
      case '1':
        await testConnection('current', PROJECTS.current)
        break
        
      case '2':
        await testConnection('new', PROJECTS.new)
        break
        
      case '3':
        await testConnection('development', PROJECTS.development)
        break
        
      case '4':
        await updateConfig('current')
        break
        
      case '5':
        await updateConfig('new')
        break
        
      case '6':
        await updateConfig('development')
        break
        
      case '7':
        console.log('\n🧪 Testing all projects...')
        for (const [key, project] of Object.entries(PROJECTS)) {
          await testConnection(key, project)
        }
        break
        
      case '8':
        console.log('\n👋 Goodbye!')
        rl.close()
        return
        
      default:
        console.log('\n❌ Invalid option. Please choose 1-8.')
    }
    
    await question('\nPress Enter to continue...')
  }
}

// Run if called directly
if (require.main === module) {
  main().catch(console.error)
}

module.exports = { PROJECTS, testConnection, updateConfig } 