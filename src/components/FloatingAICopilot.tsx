import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  X, 
  Minimize2, 
  Maximize2, 
  Send, 
  Mic, 
  Paperclip,
  Sparkles,
  User,
  Bot,
  Move
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { UserRole } from '../App';

interface FloatingAICopilotProps {
  userRole: UserRole;
  currentModule: string;
}

interface Message {
  id: string;
  content: string;
  timestamp: string;
  sender: 'user' | 'ai';
  type: 'text' | 'suggestion' | 'action';
  metadata?: {
    module?: string;
    action?: string;
    confidence?: number;
  };
}

const getModuleContext = (module: string, userRole: UserRole) => {
  const contexts = {
    patients: {
      context: "patient management and medical records",
      suggestions: [
        "Show me today's patient appointments",
        "Generate patient summary for Sarah Johnson",
        "What are pending tasks for active patients?",
        "Create treatment plan template"
      ]
    },
    leads: {
      context: "lead management and conversion tracking",
      suggestions: [
        "Show leads with high conversion probability",
        "Draft follow-up email for new leads",
        "What's our conversion rate this month?",
        "Schedule consultation for Lisa Anderson"
      ]
    },
    tasks: {
      context: "task management and workflow optimization",
      suggestions: [
        "Show overdue tasks",
        "Create task for insurance verification",
        "What tasks are due today?",
        "Assign follow-up tasks to team"
      ]
    },
    insurance: {
      context: "insurance claims and verification",
      suggestions: [
        "Check pending insurance claims",
        "Verify coverage for new patient",
        "Generate claim report",
        "What's the average claim processing time?"
      ]
    },
    scheduling: {
      context: "appointment scheduling and calendar management",
      suggestions: [
        "Show tomorrow's schedule",
        "Find available slots this week",
        "Reschedule appointment for patient",
        "Block time for procedure"
      ]
    },
    dashboard: {
      context: "analytics and performance metrics",
      suggestions: [
        "Show this month's key metrics",
        "Compare performance with last quarter",
        "Generate revenue report",
        "What's our patient satisfaction score?"
      ]
    }
  };

  return contexts[module as keyof typeof contexts] || {
    context: "general healthcare management",
    suggestions: [
      "What can I help you with today?",
      "Show me recent activities",
      "Generate a summary report",
      "Help me with patient care"
    ]
  };
};

export function FloatingAICopilot({ userRole, currentModule }: FloatingAICopilotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const moduleContext = getModuleContext(currentModule, userRole);

  const mockAIResponses = [
    "I can help you with that! Let me analyze the current data...",
    "Based on your role as " + userRole + ", here's what I recommend...",
    "I found some relevant information in the " + currentModule + " module...",
    "Let me check the latest updates for you...",
    "I can assist you with " + moduleContext.context + ". What specific task would you like help with?",
  ];

  useEffect(() => {
    if (messages.length === 0) {
      // Initialize with welcome message
      const welcomeMessage: Message = {
        id: '1',
        content: `Hi! I'm your AI assistant. I can help you with ${moduleContext.context}. How can I assist you today?`,
        timestamp: new Date().toISOString(),
        sender: 'ai',
        type: 'text',
        metadata: { module: currentModule }
      };
      setMessages([welcomeMessage]);
    }
  }, [currentModule, moduleContext.context, messages.length]);

  const handleDragStart = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.drag-handle')) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  const handleDragMove = (e: MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: Math.max(0, Math.min(window.innerWidth - 320, e.clientX - dragStart.x)),
        y: Math.max(0, Math.min(window.innerHeight - 400, e.clientY - dragStart.y))
      });
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleDragMove);
      document.addEventListener('mouseup', handleDragEnd);
      return () => {
        document.removeEventListener('mousemove', handleDragMove);
        document.removeEventListener('mouseup', handleDragEnd);
      };
    }
  }, [isDragging, dragStart]);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      timestamp: new Date().toISOString(),
      sender: 'user',
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: mockAIResponses[Math.floor(Math.random() * mockAIResponses.length)],
        timestamp: new Date().toISOString(),
        sender: 'ai',
        type: 'text',
        metadata: { 
          module: currentModule,
          confidence: Math.floor(Math.random() * 20) + 80 
        }
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
    setTimeout(() => sendMessage(), 100);
  };

  if (!isOpen) {
    return (
      <div 
        className="fixed z-50 cursor-pointer"
        style={{ 
          right: '20px', 
          bottom: '20px'
        }}
        onClick={() => setIsOpen(true)}
      >
        <div className="relative">
          <Button
            size="lg"
            className="h-14 w-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg"
          >
            <Sparkles className="h-6 w-6" />
          </Button>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full animate-pulse" />
          <Badge 
            variant="secondary" 
            className="absolute -top-8 right-0 text-xs whitespace-nowrap animate-pulse"
          >
            AI Assistant
          </Badge>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed z-50 select-none"
      style={{ 
        left: position.x, 
        top: position.y,
        width: '320px',
        height: isMinimized ? 'auto' : '480px'
      }}
      onMouseDown={handleDragStart}
    >
      <Card className="shadow-2xl border-2 bg-background/95 backdrop-blur-sm">
        <CardHeader className="pb-2 drag-handle cursor-move">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-sm">AI Copilot</CardTitle>
                <p className="text-xs text-muted-foreground">
                  {moduleContext.context}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="h-6 w-6 p-0"
              >
                {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-6 w-6 p-0"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="p-3 flex flex-col h-96">
            {/* Module Context Badge */}
            <div className="mb-3">
              <Badge variant="outline" className="text-xs">
                {currentModule.charAt(0).toUpperCase() + currentModule.slice(1)} Module
              </Badge>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-auto space-y-3 mb-4 scrollbar-thin">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      {message.sender === 'user' ? (
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                          <User className="h-3 w-3 text-primary-foreground" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                          <Bot className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div className={`p-2 rounded-lg text-sm ${
                      message.sender === 'user' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted'
                    }`}>
                      <p className="whitespace-pre-wrap">{message.content}</p>
                      {message.metadata?.confidence && (
                        <div className="text-xs opacity-70 mt-1">
                          Confidence: {message.metadata.confidence}%
                        </div>
                      )}
                      <div className="text-xs opacity-70 mt-1">
                        {new Date(message.timestamp).toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[80%]">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                      <Bot className="h-3 w-3 text-white" />
                    </div>
                    <div className="bg-muted p-2 rounded-lg">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggestions */}
            {messages.length <= 1 && (
              <div className="mb-3">
                <p className="text-xs text-muted-foreground mb-2">Quick suggestions:</p>
                <div className="space-y-1">
                  {moduleContext.suggestions.slice(0, 2).map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="w-full justify-start text-xs h-7"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="flex items-center gap-2">
              <div className="flex-1 flex items-center gap-1">
                <Input
                  placeholder="Ask AI anything..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  className="text-xs"
                  disabled={isTyping}
                />
              </div>
              <Button
                size="sm"
                onClick={sendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="h-8 w-8 p-0"
              >
                <Send className="h-3 w-3" />
              </Button>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Drag indicator */}
      {isDragging && (
        <div className="absolute top-2 right-2 opacity-50">
          <Move className="h-4 w-4" />
        </div>
      )}
    </div>
  );
}