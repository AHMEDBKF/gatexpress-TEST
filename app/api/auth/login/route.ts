import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { localAuth } from '@/lib/local-auth'

// Check if environment variables are configured
const supabaseUrl = process.env.SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY

export async function POST(request: NextRequest) {
  try {
    console.log('Login attempt - Environment check:')
    console.log('SUPABASE_URL:', supabaseUrl)
    console.log('SUPABASE_ANON_KEY exists:', !!supabaseAnonKey)

    const body = await request.json()
    console.log('Login request for:', body.email)

    const { email, password } = body

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Try Supabase first, but with shorter timeout to fail faster
    let result
    let usingLocalAuth = false

    if (supabaseUrl && supabaseAnonKey) {
      console.log('Testing Supabase connection with timeout...')
      try {
        // Add timeout to fail faster
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
        
        const testResponse = await fetch(supabaseUrl + '/rest/v1/', {
          signal: controller.signal
        })
        clearTimeout(timeoutId)
        
        console.log('Supabase test response status:', testResponse.status)
        
        // If connection test passes, try to use Supabase
        const supabase = createClient(supabaseUrl, supabaseAnonKey)
        
        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
          email,
          password
        })

        if (authError) {
          console.log('Supabase auth error:', authError)
          throw new Error(authError.message)
        }

        result = { user: authData.user }
        console.log('Login successful with Supabase:', result.user?.id)
        
      } catch (testError) {
        console.log('Supabase connection test failed:', testError)
        usingLocalAuth = true
      }
    } else {
      console.log('Supabase credentials not configured, using local auth')
      usingLocalAuth = true
    }

    // Use local auth if Supabase failed or is not configured
    if (usingLocalAuth) {
      console.log('Using local authentication system')
      try {
        result = await localAuth.signIn(email, password)
        console.log('Login successful with local auth:', result.user.id)
      } catch (localError) {
        console.log('Local auth error:', localError)
        return NextResponse.json(
          { success: false, error: localError instanceof Error ? localError.message : 'Login failed' },
          { status: 401 }
        )
      }
    }

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Login failed' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: `Login successful${usingLocalAuth ? ' (using local system)' : ' (using Supabase)'}`,
      user: result.user
    })

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
