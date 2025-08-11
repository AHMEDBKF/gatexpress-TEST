import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { localAuth } from '@/lib/local-auth'

// Check if environment variables are configured
const supabaseUrl = process.env.SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY

export async function POST(request: NextRequest) {
  try {
    console.log('Environment check:')
    console.log('SUPABASE_URL:', supabaseUrl)
    console.log('SUPABASE_ANON_KEY exists:', !!supabaseAnonKey)

    const body = await request.json()
    console.log('Registration request:', body)

    const {
      fullName,
      email,
      phone,
      address,
      city,
      password,
      confirmPassword,
      userType
    } = body

    // Validate required fields
    if (!fullName || !email || !phone || !address || !city || !password || !userType) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate password match
    if (password !== confirmPassword) {
      return NextResponse.json(
        { success: false, error: 'Passwords do not match' },
        { status: 400 }
      )
    }

    // Validate user type
    if (!['CLIENT', 'DRIVER', 'ADMIN'].includes(userType)) {
      return NextResponse.json(
        { success: false, error: 'Invalid user type' },
        { status: 400 }
      )
    }

    // Try Supabase first, fallback to local auth if it fails
    let result
    let usingLocalAuth = false

    if (supabaseUrl && supabaseAnonKey) {
      console.log('Testing Supabase connection...')
      try {
        const testResponse = await fetch(supabaseUrl + '/rest/v1/')
        console.log('Supabase test response status:', testResponse.status)
        
        // If connection test passes, try to use Supabase
        const supabase = createClient(supabaseUrl, supabaseAnonKey)
        
        const { data: authData, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              phone,
              address,
              city,
              user_type: userType
            }
          }
        })

        if (authError) {
          console.log('Supabase auth error:', authError)
          throw new Error(authError.message)
        }

        result = { user: authData.user }
        console.log('Registration successful with Supabase:', result.user?.id)
        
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
        result = await localAuth.signUp({
          email,
          password,
          fullName,
          phone,
          address,
          city,
          userType
        })
        console.log('Registration successful with local auth:', result.user.id)
      } catch (localError) {
        console.log('Local auth error:', localError)
        return NextResponse.json(
          { success: false, error: localError instanceof Error ? localError.message : 'Registration failed' },
          { status: 400 }
        )
      }
    }

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Registration failed' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: `Registration successful${usingLocalAuth ? ' (using local system)' : ' (using Supabase)'}`,
      user: result.user
    })

  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
