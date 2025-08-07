import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const { fullName, phone, email, subject, message } = body

    // Validate required fields
    if (!fullName || !phone || !email || !message) {
      return NextResponse.json({
        success: false,
        message: "All fields are required"
      }, { status: 400 })
    }

    // Create contact entry
    const contact = {
      id: Math.random().toString(36).substr(2, 9),
      fullName,
      phone,
      email,
      subject: subject || "General Inquiry",
      message,
      status: "new",
      createdAt: new Date().toISOString()
    }

    // In a real app, save to database and send email notification
    console.log("New contact message:", contact)

    // Simulate email sending (you would integrate with a service like SendGrid, Mailgun, etc.)
    const emailNotification = {
      to: "info@gatexpress.ma",
      from: email,
      subject: `New Contact: ${subject || "General Inquiry"}`,
      html: `
        <h2>New Contact Message from Website</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject || "General Inquiry"}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr>
        <p><small>Sent from GatExpress website on ${new Date().toLocaleString()}</small></p>
      `
    }

    console.log("Email notification would be sent:", emailNotification)

    return NextResponse.json({
      success: true,
      data: contact,
      message: "Message sent successfully! We will respond within 24 hours."
    })

  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({
      success: false,
      message: "Failed to send message. Please try again."
    }, { status: 500 })
  }
}

export async function GET() {
  // Return sample contact messages (in a real app, fetch from database)
  const sampleContacts = [
    {
      id: "msg123456",
      fullName: "Mohammed Alami",
      phone: "+212661234567",
      email: "mohammed@example.com",
      subject: "Shipping Inquiry",
      message: "I need to ship some goods from Casablanca to Marrakech. Can you provide pricing?",
      status: "replied",
      createdAt: "2025-01-22T09:30:00Z"
    }
  ]

  return NextResponse.json({
    success: true,
    data: sampleContacts
  })
}
