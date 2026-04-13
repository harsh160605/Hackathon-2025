import { useState, useRef, useEffect } from 'react';
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi';

const RESPONSES = {
  greetings: {
    patterns: ['hi', 'hello', 'hey', 'help', 'start'],
    response: "👋 Hello! I'm VolunteerAI Assistant. I can help you with:\n\n• 📝 Registration & profile\n• 📋 Finding tasks\n• 🏢 NGO information\n• 🤖 How matching works\n• ❓ General FAQ\n\nWhat would you like to know?"
  },
  register: {
    patterns: ['register', 'signup', 'sign up', 'join', 'create account'],
    response: "📝 **How to Register:**\n\n1. Click 'Sign Up' on the navigation bar\n2. Fill in your name, email, and password\n3. Select your role (Volunteer or NGO Admin)\n4. Choose your city and skills\n5. Click 'Create Account'\n\nOnce registered, you'll be redirected to your dashboard!"
  },
  tasks: {
    patterns: ['task', 'tasks', 'find task', 'available', 'work', 'help', 'volunteer'],
    response: "📋 **Finding Tasks:**\n\n• Go to your **Volunteer Dashboard**\n• Browse **Open Tasks** or check **Recommended** ones (matched to your skills!)\n• Each task shows required skills, urgency, and location\n• Green-highlighted skills are ones you match!\n\nTasks are sorted by priority — critical ones appear first."
  },
  matching: {
    patterns: ['match', 'matching', 'how match', 'algorithm', 'score'],
    response: "🤖 **How Matching Works:**\n\nOur AI uses a composite score:\n• **50%** Skill Match — Jaccard similarity between your skills and task requirements\n• **30%** Location — Haversine distance (closer = higher score)\n• **20%** Availability — Full-time > Part-time > Weekends\n\nThe system ranks all volunteers and suggests the best matches to NGOs!"
  },
  ngo: {
    patterns: ['ngo', 'organization', 'join ngo', 'create ngo'],
    response: "🏢 **NGO Operations:**\n\n• **Create NGO:** Login as NGO role → Fill in NGO details\n• **Create Tasks:** Use the task form on your NGO dashboard\n• **Find Matches:** Click '⚡ Find Match' on any open task\n• **Assign Volunteers:** Review match scores and assign the best fit"
  },
  skills: {
    patterns: ['skill', 'skills', 'what skills'],
    response: "🎯 **Available Skills:**\n\n• Medical • Teaching • Logistics\n• Cooking • Counseling • Driving\n• Construction • Tech • Translation\n• First Aid\n\nYou can update your skills anytime from your profile!"
  },
  urgency: {
    patterns: ['urgency', 'priority', 'critical', 'emergency'],
    response: "⚠️ **Urgency Levels:**\n\n• 🟢 **Low** — Can be completed at any time\n• 🟡 **Medium** — Should be done within a week\n• 🟠 **High** — Needs attention within 48 hours\n• 🔴 **Critical** — Emergency! Immediate action needed\n\nTasks with approaching deadlines get auto-boosted in priority."
  },
  about: {
    patterns: ['about', 'what is', 'platform', 'system'],
    response: "🚀 **About VolunteerAI:**\n\nA smart, data-driven platform that intelligently connects volunteers with community needs using:\n\n• Skill-based matching\n• Urgency prioritization\n• Real-time data analysis\n• Map visualization\n\nThink of it as **Uber for volunteering** — but smarter! 🧠"
  }
};

const DEFAULT_RESPONSE = "🤔 I'm not sure about that. Try asking about:\n• Registration\n• Tasks & matching\n• NGO operations\n• Skills\n• Priority system\n\nOr type **'help'** for a full guide!";

function getResponse(input) {
  const lower = input.toLowerCase().trim();
  for (const category of Object.values(RESPONSES)) {
    if (category.patterns.some(p => lower.includes(p))) {
      return category.response;
    }
  }
  return DEFAULT_RESPONSE;
}

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "👋 Hi! I'm VolunteerAI Assistant. How can I help you today?", time: new Date() }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input, time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    
    setTimeout(() => {
      const botMsg = { from: 'bot', text: getResponse(input), time: new Date() };
      setMessages(prev => [...prev, botMsg]);
    }, 500);
    
    setInput('');
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          right: '1.5rem',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem',
          boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
          zIndex: 1000,
          transition: 'transform 0.3s ease'
        }}
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
      >
        {isOpen ? <FiX /> : <FiMessageCircle />}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '5.5rem',
          right: '1.5rem',
          width: '380px',
          height: '520px',
          background: 'var(--bg-card)',
          borderRadius: '16px',
          border: '1px solid var(--glass-border)',
          boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 1000,
          overflow: 'hidden',
          animation: 'fadeIn 0.3s ease'
        }}>
          {/* Header */}
          <div style={{
            padding: '1rem 1.25rem',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(6,182,212,0.2))',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem'
            }}>🤖</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>VolunteerAI Assistant</div>
              <div style={{ fontSize: '0.75rem', color: '#34d399' }}>● Online</div>
            </div>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                alignSelf: msg.from === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%'
              }}>
                <div style={{
                  padding: '0.75rem 1rem',
                  borderRadius: msg.from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  background: msg.from === 'user' 
                    ? 'linear-gradient(135deg, #6366f1, #4f46e5)' 
                    : 'var(--bg-dark)',
                  border: msg.from === 'bot' ? '1px solid var(--border)' : 'none',
                  fontSize: '0.85rem',
                  lineHeight: 1.5,
                  whiteSpace: 'pre-line'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div style={{
            padding: '0.75rem 1rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            gap: '0.5rem'
          }}>
            <input
              className="input-field"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              style={{ flex: 1, fontSize: '0.85rem', padding: '0.625rem' }}
            />
            <button onClick={handleSend} className="btn btn-primary btn-sm" style={{ padding: '0.625rem' }}>
              <FiSend />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
