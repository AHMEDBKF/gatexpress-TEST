"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  MessageCircle, 
  X, 
  Send, 
  Minimize2,
  Phone,
  User,
  Clock
} from "lucide-react"

interface Message {
  id: string
  sender: 'user' | 'support'
  content: string
  timestamp: string
}

interface LiveChatProps {
  locale: string
}

export default function LiveChat({ locale }: LiveChatProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [message, setMessage] = useState("")
  const [isOnline, setIsOnline] = useState(true)
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'support',
      content: 'مرحباً! كيف يمكنني مساعدتك اليوم؟',
      timestamp: '14:30'
    }
  ])

  const handleSendMessage = () => {
    if (!message.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: message,
      timestamp: new Date().toLocaleTimeString('ar-MA', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    }

    setMessages(prev => [...prev, newMessage])
    setMessage("")

    // Simulate support response
    setTimeout(() => {
      const supportResponse: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'support',
        content: 'شكراً لك على رسالتك. سأقوم بالرد عليك في أقرب وقت ممكن.',
        timestamp: new Date().toLocaleTimeString('ar-MA', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })
      }
      setMessages(prev => [...prev, supportResponse])
    }, 2000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            onClick={() => setIsOpen(true)}
            className="rounded-full h-14 w-14 shadow-lg hover:shadow-xl transition-all duration-300 bg-red-600 hover:bg-red-700"
          >
            <MessageCircle className="h-6 w-6" />
          </Button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-6 right-6 w-80 z-50 transition-all duration-300 ${
          isMinimized ? 'h-16' : 'h-96'
        }`}>
          <Card className="h-full shadow-xl">
            {/* Header */}
            <CardHeader className="p-4 bg-red-600 text-white rounded-t-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" />
                    <AvatarFallback>د.ع</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-sm">دعم العملاء</h4>
                    <div className="flex items-center text-xs">
                      <div className={`w-2 h-2 rounded-full mr-1 ${
                        isOnline ? 'bg-green-400' : 'bg-gray-400'
                      }`}></div>
                      {isOnline ? 'متصل الآن' : 'غير متصل'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="text-white hover:bg-red-700"
                  >
                    <Minimize2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                    className="text-white hover:bg-red-700"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            {!isMinimized && (
              <>
                {/* Messages */}
                <CardContent className="flex-1 p-4 h-64 overflow-y-auto">
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs p-3 rounded-lg ${
                            msg.sender === 'user'
                              ? 'bg-red-600 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{msg.content}</p>
                          <div className="flex items-center text-xs mt-1 opacity-70">
                            <Clock className="h-3 w-3 mr-1" />
                            {msg.timestamp}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>

                {/* Input */}
                <div className="p-4 border-t">
                  <div className="flex space-x-2">
                    <Input
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="اكتب رسالتك..."
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} size="sm">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="flex space-x-2 mt-2">
                    <Button variant="outline" size="sm" className="text-xs">
                      تتبع طرد
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs">
                      مشكلة في التسليم
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs">
                      <Phone className="h-3 w-3 mr-1" />
                      اتصال
                    </Button>
                  </div>
                </div>
              </>
            )}
          </Card>
        </div>
      )}
    </>
  )
}
