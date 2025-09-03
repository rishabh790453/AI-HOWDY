import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { MessageCircle, X } from 'lucide-react'
import './App.css'

function App() {
  const [isWidgetOpen, setIsWidgetOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm Howdy AI, your student information assistant. I can help you with your academic records, schedule, and more. How can I help you today?", sender: 'bot' }
  ])
  const [inputText, setInputText] = useState('')
  const messagesEndRef = useRef(null)

  // Student data
  const studentData = {
    "student_id": "123456789",
    "name": "Vedanth Dharnish",
    "major": "Computer Science",
    "classification": "Sophomore",
    "gpa": 3.65,
    "schedule": [
      { "course": "CSCE 121", "title": "Intro to Program Design", "days": "MWF", "time": "10:20 - 11:10 AM" },
      { "course": "MATH 304", "title": "Linear Algebra", "days": "TR", "time": "1:30 - 2:45 PM" },
      { "course": "PHYS 208", "title": "Electricity & Magnetism", "days": "MWF", "time": "12:40 - 1:30 PM" }
    ],
    "financial_aid": {
      "status": "Awarded",
      "amount": 5000
    },
    "holds": [],
    "graduation_year": 2027
  }

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!inputText.trim()) return

    const userMessage = { id: Date.now(), text: inputText, sender: 'user' }
    setMessages(prev => [...prev, userMessage])

    // Student information bot response logic
    let botResponse = "I can help you with your student information! Ask me about your schedule, GPA, major, financial aid, or any other academic details."
    
    const userInput = inputText.toLowerCase()
    
    if (userInput.includes('name') || userInput.includes('who am i')) {
      botResponse = `Your name is ${studentData.name}. You're a ${studentData.classification} studying ${studentData.major}.`
    } else if (userInput.includes('gpa') || userInput.includes('grade')) {
      botResponse = `Your current GPA is ${studentData.gpa}. You're doing great academically!`
    } else if (userInput.includes('major') || userInput.includes('study')) {
      botResponse = `You're majoring in ${studentData.major}. You're currently a ${studentData.classification} and expected to graduate in ${studentData.graduation_year}.`
    } else if (userInput.includes('schedule') || userInput.includes('class') || userInput.includes('course')) {
      const scheduleText = studentData.schedule.map(course => 
        `${course.course} (${course.title}) - ${course.days} ${course.time}`
      ).join('\n');
      botResponse = `Here's your current schedule:\n${scheduleText}`
    } else if (userInput.includes('csc') || userInput.includes('121') || userInput.includes('program design')) {
      botResponse = `CSCE 121 - Intro to Program Design meets on MWF from 10:20 - 11:10 AM. This is a foundational computer science course.`
    } else if (userInput.includes('math') || userInput.includes('304') || userInput.includes('linear')) {
      botResponse = `MATH 304 - Linear Algebra meets on TR (Tuesday/Thursday) from 1:30 - 2:45 PM. This course covers linear algebra concepts.`
    } else if (userInput.includes('phys') || userInput.includes('208') || userInput.includes('electricity') || userInput.includes('magnetism')) {
      botResponse = `PHYS 208 - Electricity & Magnetism meets on MWF from 12:40 - 1:30 PM. This is a physics course covering electromagnetism.`
    } else if (userInput.includes('financial') || userInput.includes('aid') || userInput.includes('money') || userInput.includes('scholarship')) {
      botResponse = `Your financial aid status is ${studentData.financial_aid.status} with an amount of $${studentData.financial_aid.amount.toLocaleString()}.`
    } else if (userInput.includes('hold') || userInput.includes('restriction')) {
      if (studentData.holds.length === 0) {
        botResponse = `Great news! You have no holds on your account. You're all clear to register for classes.`
      } else {
        botResponse = `You have the following holds: ${studentData.holds.join(', ')}`
      }
    } else if (userInput.includes('graduation') || userInput.includes('graduate') || userInput.includes('2027')) {
      botResponse = `You're expected to graduate in ${studentData.graduation_year}. Keep up the great work!`
    } else if (userInput.includes('student id') || userInput.includes('id number')) {
      botResponse = `Your student ID is ${studentData.student_id}.`
    } else if (userInput.includes('classification') || userInput.includes('year')) {
      botResponse = `You're currently classified as a ${studentData.classification}.`
    } else if (userInput.includes('help') || userInput.includes('what can you do')) {
      botResponse = `I can help you with:\n• Your personal information (name, major, classification)\n• Academic records (GPA, graduation year)\n• Current class schedule\n• Financial aid information\n• Account holds and restrictions\n• Student ID and other details\n\nJust ask me anything about your student profile!`
    }

    setTimeout(() => {
      const botMessage = { id: Date.now() + 1, text: botResponse, sender: 'bot' }
      setMessages(prev => [...prev, botMessage])
    }, 500)

    setInputText('')
  }

  return (
    <div className="relative min-h-screen">
      <div className="howdy-backdrop"></div>

      {/* Howdy AI Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isWidgetOpen ? (
          <Button
            onClick={() => setIsWidgetOpen(true)}
            className="rounded-full w-16 h-16 bg-[#500000] hover:bg-[#600000] shadow-lg"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        ) : (
          <Card className="w-96 h-[28rem] shadow-xl">
            <CardHeader className="bg-[#500000] text-white rounded-t-lg">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Howdy AI</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsWidgetOpen(false)}
                  className="text-white hover:bg-red-600"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <CardDescription className="text-red-100">
                Student Information Assistant
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 flex flex-col h-[22rem]">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs p-3 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-[#500000] text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              
              {/* Input */}
              <div className="border-t p-4 bg-white">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask about your student information..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 h-10 text-sm"
                  />
                  <Button
                    onClick={handleSendMessage}
                    className="bg-[#500000] hover:bg-[#600000] h-10 px-4"
                  >
                    Send
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default App


