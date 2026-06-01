import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Activity, 
  TrendingUp, 
  FileText, 
  Bell, 
  PlusCircle 
} from 'lucide-react';

export default function AIAssistant({ activeTab, setActiveTab }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'assistant',
      text: 'Good day! I am your AI GP Operations Assistant. I monitor clinic session logs, medical records, recall registries, and billing schedules. How can I help optimize clinic operations today?',
      timestamp: '19:55'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getAIResponse = (query) => {
    const q = query.toLowerCase();
    
    if (q.includes('recall') || q.includes('screening') || q.includes('preventive')) {
      return `### Overdue Recall Analytics
There are currently **28 patients overdue** for active care recalls:
1. **Cervical Screening Recalls (12 patients)**: Target cohort aged 25-74. Eligible for bulk SMS appointment invitations.
2. **Chronic Disease GP Management Plans (9 patients)**: Overdue for CDM reviews. Eligible for Medicare MBS Item 732 ($78.95) or Item 721 ($148.85).
3. **Immunisations (7 patients)**: Childhood scheduled vaccines overdue by >30 days.

**AI Action Proposal**: 
- Launch the recall scheduler in the **Communication Hub** to dispatch SMS invites.
- *Estimated Care Gap Revenue Recovery: $2,180.*`;
    } 
    
    if (q.includes('triage') || q.includes('urgent') || q.includes('pressure') || q.includes('emergency')) {
      return `### Active Clinic Triage Operations
Triage and session pressure status update:
- **Urgent Care walk-ins**: 8 active patient arrivals. 1 critical case: **Liam Sterling (52yo)** presenting with crushing chest tightness. AI recommends prioritizing Liam to Treatment Bay 1 immediately and placing Dr Patel on alert.
- **Session Overload (Dr Nguyen)**: 22 afternoon appointments scheduled. AI recommends shifting 4 low-risk cholesterol review and prescription renewals to Telehealth.

Would you like to open the **Session Monitor** to execute these triage allocations?`;
    } 
    
    if (q.includes('billing') || q.includes('revenue') || q.includes('medicare') || q.includes('calculator')) {
      return `### Financial Intelligence Report
- **Projected Daily Billing**: Currently tracking at **$21.4K** across scheduled doctors and nurse clinics.
- **Missed Revenue Flags**:
  - Identified **6 patients** attending today who are clinically eligible for MBS Item 721 (GP Management Plan) but are only booked for standard consultations. Upgrading these visits could capture an extra **$640** in billing today.
  - Identified **3 patients** overdue for detailed Heart Health Assessments (MBS Item 177 - $79.95).

**AI Recommendation**: Run the Kronos CDM matching engine in the **Billing Analytics** view to review eligible patient items.`;
    } 
    
    if (q.includes('note') || q.includes('referral') || q.includes('soap') || q.includes('document')) {
      return `### Documentation Assistant
- **Unfinished Records**: There are **17 clinical notes** and **9 specialist referral briefs** uncompleted from this morning's doctor sessions.
- **AI Tooling Available**: 
  - I can automatically draft standard SOAP notes based on brief clinician transcripts or triage comments.
  - I can draft referral packages containing recent blood results, diagnostic histories, and active medications.

Go to the **Clinical Documentation** tab to choose a template (Hypertension, Chronic Diabetes, Acute Respiratory) and copy pre-completed SOAP drafts.`;
    } 
    
    if (q.includes('pathology') || q.includes('result') || q.includes('abnormal')) {
      return `### Pathology Tracking & Clearance
There are **3 abnormal pathology laboratory notifications** awaiting clinician sign-off today:
1. **Eleanor Vance**: Hb levels registered at **89 g/L** (Severely Low). Indication of acute microcytic anemia.
2. **Marcus Brody**: HbA1c at **68 mmol/mol** (Elevated diabetic threshold). Requires transition to insulin/metformin regime.
3. **Siddharth Patel**: Highly elevated ALT (112 U/L) and AST (98 U/L). High index of hepatic stress.

**AI Action**: Flag these patient profiles, draft recall notifications, and prepare consult notes for GP sign-off.`;
    }

    // Default response
    return `### Clinic Health Summary
Here is your operations overview for today, June 1, 2026:
- **Provider Status**: 3 clinicians active. Dr. Nguyen is overbooked by 18%. Walk-in volume is high at Urgent Care.
- **Action Items**: 
  1. Review 3 abnormal pathology laboratory results.
  2. Clear the 17 pending morning clinical SOAP notes.
  3. Send SMS invitations to the 28 chronic recall candidates.
  
Ask me specific questions like: *"How can we optimize billing?"*, *"Tell me about abnormal results"*, or *"Draft a SOAP note for diabetes"*.`;
  };

  const handleSendMessage = (textToSend = inputText) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI typing delay
    setTimeout(() => {
      const responseText = getAIResponse(textToSend);
      const assistantMsg = {
        id: Date.now() + 1,
        sender: 'assistant',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const suggestionChips = [
    { label: 'Pathology results review', query: 'Tell me about the abnormal pathology results today' },
    { label: 'Analyze doctor pressure', query: 'Analyze afternoon session overbooking' },
    { label: 'Recalls & care gaps', query: 'How many patient recalls are due?' },
    { label: 'Medicare billing audit', query: 'How can we optimize Medicare billing opportunities?' }
  ];

  return (
    <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' }}>
      <div style={{ marginBottom: '16px' }}>
        <h2 style={{ fontSize: '22px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={22} style={{ color: 'var(--primary)' }} /> Ask the AI GP Assistant
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Query clinical notes, coordinate triage protocols, inspect recall registries, and audit daily billing compliance.</p>
      </div>

      {/* Main Chat Area */}
      <div className="premium-card" style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        backgroundColor: 'var(--card-bg)',
        overflow: 'hidden',
        padding: '16px',
        marginBottom: '16px'
      }}>
        {/* Messages Body */}
        <div style={{ 
          flex: 1, 
          overflowY: 'auto', 
          paddingRight: '4px',
          marginBottom: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              style={{
                display: 'flex',
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                alignItems: 'flex-start',
                gap: '8px'
              }}
            >
              {msg.sender === 'assistant' && (
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  backgroundColor: 'var(--primary)', color: 'white',
                  display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Bot size={16} />
                </div>
              )}
              
              <div 
                className={msg.sender === 'user' ? 'chat-bubble chat-bubble-user' : 'chat-bubble chat-bubble-assistant'}
                style={{ 
                  borderRadius: '16px', 
                  padding: '12px 18px',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                  fontSize: '14px',
                  whiteSpace: 'pre-line'
                }}
              >
                {/* Parse minor markdown headers inside AI chats */}
                {msg.text.split('\n').map((line, idx) => {
                  if (line.startsWith('### ')) {
                    return <h4 key={idx} style={{ margin: '8px 0 4px 0', color: 'var(--primary)' }}>{line.replace('### ', '')}</h4>;
                  }
                  if (line.startsWith('- ') || line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ')) {
                    return <div key={idx} style={{ paddingLeft: '12px', margin: '4px 0', textIndent: '-12px' }}>{line}</div>;
                  }
                  return <p key={idx} style={{ margin: '4px 0' }}>{line}</p>;
                })}
                <span style={{ 
                  display: 'block', 
                  fontSize: '10px', 
                  textAlign: 'right', 
                  marginTop: '8px', 
                  opacity: 0.7 
                }}>
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  backgroundColor: 'var(--info)', color: 'white',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <User size={16} />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%',
                backgroundColor: 'var(--primary)', color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Bot size={16} />
              </div>
              <div className="chat-bubble chat-bubble-assistant" style={{ padding: '12px 20px', borderRadius: '16px' }}>
                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                  <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--primary)', borderRadius: '50%', display: 'inline-block', animation: 'pulseBorder 1s infinite alternate' }}></span>
                  <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--primary)', borderRadius: '50%', display: 'inline-block', animation: 'pulseBorder 1s infinite alternate', animationDelay: '0.2s' }}></span>
                  <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--primary)', borderRadius: '50%', display: 'inline-block', animation: 'pulseBorder 1s infinite alternate', animationDelay: '0.4s' }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Chips */}
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          overflowX: 'auto', 
          paddingBottom: '8px',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '12px'
        }}>
          {suggestionChips.map((chip, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(chip.query)}
              style={{
                padding: '6px 12px',
                borderRadius: '9999px',
                border: '1px solid var(--primary-glow)',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                fontSize: '12px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s'
              }}
              className="chip-hover"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Type a clinical query (e.g. 'pathology results', 'billing advice', 'how are recalls doing?')..."
          className="custom-input"
          style={{ flex: 1 }}
        />
        <button 
          onClick={() => handleSendMessage()} 
          className="btn btn-primary"
          style={{ width: '120px' }}
        >
          <Send size={16} /> Ask AI
        </button>
      </div>
    </div>
  );
}
