import React, { useState } from 'react';
import { 
  Send, 
  MessageSquare, 
  Smartphone, 
  Check, 
  Info, 
  AlertCircle 
} from 'lucide-react';

export default function CommunicationHub() {
  const [campaignType, setCampaignType] = useState('general');
  const [patientName, setPatientName] = useState('Eleanor Vance');
  
  const smsTemplates = {
    general: `Hi Eleanor, this is a friendly reminder from your GP Clinic that you are due for a health follow-up. Please contact reception on 03 9876 5432 to book an appointment, or book online.`,
    pathology: `Hi Eleanor, Dr Patel has reviewed your recent pathology results. While not an emergency, we require you to book a follow-up consultation to discuss these results. Book online: https://clinic.gp/book`,
    careplan: `Hi Eleanor, your Chronic Disease Management Plan is due for its 6-month clinical review. This is fully covered under Medicare. Please call us to schedule your nurse assessment.`
  };

  const [smsText, setSmsText] = useState(smsTemplates.general);
  const [sending, setSending] = useState(false);
  const [sentMessage, setSentMessage] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState(''); // '', 'sent', 'delivered'

  const handleCampaignChange = (type) => {
    setCampaignType(type);
    setSmsText(smsTemplates[type]);
    setSentMessage('');
    setDeliveryStatus('');
  };

  const handleSendSMS = () => {
    if (!smsText.trim()) return;
    setSending(true);
    setDeliveryStatus('sending');

    setTimeout(() => {
      setSending(false);
      setSentMessage(smsText);
      setDeliveryStatus('sent');
      
      // Simulate delivered status after another delay
      setTimeout(() => {
        setDeliveryStatus('delivered');
      }, 1500);
    }, 1200);
  };

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '22px' }}>Patient Communication Hub</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Draft patient communications and preview them in real-time on virtual mobile screens before bulk SMS campaign dispatches.</p>
      </div>

      <div className="grid-2">
        {/* Left Card: Input Text and Campaign Chooser */}
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>Select Recall Category</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => handleCampaignChange('general')}
                style={{
                  padding: '8px 12px', borderRadius: 'var(--radius-sm)', fontSize: '12px', cursor: 'pointer',
                  border: '1px solid', borderColor: campaignType === 'general' ? 'var(--primary)' : 'var(--border-color)',
                  backgroundColor: campaignType === 'general' ? 'var(--primary-light)' : 'var(--input-bg)',
                  color: campaignType === 'general' ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: campaignType === 'general' ? '600' : '400', transition: 'all 0.2s'
                }}
              >
                Routine Health Assessment
              </button>
              <button
                onClick={() => handleCampaignChange('pathology')}
                style={{
                  padding: '8px 12px', borderRadius: 'var(--radius-sm)', fontSize: '12px', cursor: 'pointer',
                  border: '1px solid', borderColor: campaignType === 'pathology' ? 'var(--primary)' : 'var(--border-color)',
                  backgroundColor: campaignType === 'pathology' ? 'var(--primary-light)' : 'var(--input-bg)',
                  color: campaignType === 'pathology' ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: campaignType === 'pathology' ? '600' : '400', transition: 'all 0.2s'
                }}
              >
                Pathology Follow-up Review
              </button>
              <button
                onClick={() => handleCampaignChange('careplan')}
                style={{
                  padding: '8px 12px', borderRadius: 'var(--radius-sm)', fontSize: '12px', cursor: 'pointer',
                  border: '1px solid', borderColor: campaignType === 'careplan' ? 'var(--primary)' : 'var(--border-color)',
                  backgroundColor: campaignType === 'careplan' ? 'var(--primary-light)' : 'var(--input-bg)',
                  color: campaignType === 'careplan' ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: campaignType === 'careplan' ? '600' : '400', transition: 'all 0.2s'
                }}
              >
                Chronic Care Plan Review
              </button>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>Target Patient Name</label>
            <input 
              value={patientName} 
              onChange={(e) => {
                const name = e.target.value;
                setPatientName(name);
                // Update placeholder in smsText
                setSmsText(prev => prev.replace(patientName, name));
              }}
              placeholder="Enter patient name..." 
              className="custom-input" 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>Recall Message Content</label>
            <textarea
              value={smsText}
              onChange={(e) => setSmsText(e.target.value)}
              style={{
                width: '100%', height: '140px', padding: '12px',
                borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)',
                backgroundColor: 'var(--input-bg)', color: 'var(--text-primary)',
                fontFamily: 'sans-serif', fontSize: '14px', outline: 'none', resize: 'none',
                lineHeight: '1.4'
              }}
            />
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginTop: '4px', textAlign: 'right' }}>
              Characters: {smsText.length} • SMS Segments: {Math.ceil(smsText.length / 160)}
            </span>
          </div>

          <button 
            onClick={handleSendSMS} 
            disabled={!smsText.trim() || sending}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
          >
            <Send size={14} /> {sending ? 'Transmitting Notice...' : 'Dispatch Recall SMS'}
          </button>

          <div style={{ 
            marginTop: 'auto',
            padding: '12px', 
            borderRadius: 'var(--radius-md)', 
            backgroundColor: 'var(--primary-light)', 
            color: 'var(--text-secondary)',
            fontSize: '12px',
            display: 'flex',
            gap: '8px',
            alignItems: 'center'
          }}>
            <Info size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
            <span>Campaign messages are securely dispatched through compliant clinical SMS gateways.</span>
          </div>
        </div>

        {/* Right Card: Live SMS Simulator */}
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '560px' }}>
          <h3 style={{ alignSelf: 'flex-start', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Smartphone size={18} style={{ color: 'var(--primary)' }} /> Live Smartphone Preview
          </h3>

          <div className="phone-mockup">
            <div className="phone-notch"></div>
            <div className="phone-header">
              <span>Clinic Alert Manager</span>
            </div>
            <div className="phone-screen">
              {/* If message has been sent, show the sent bubble */}
              {sentMessage ? (
                <div className="sms-bubble">
                  {sentMessage}
                </div>
              ) : (
                <div className="sms-bubble" style={{ opacity: 0.6 }}>
                  {smsText}
                </div>
              )}
            </div>
          </div>

          {/* Delivery diagnostics status flags */}
          {deliveryStatus && (
            <div style={{ marginTop: '16px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {deliveryStatus === 'sending' && (
                <span style={{ color: 'var(--warning)', fontWeight: '600' }}>Dispatches pending transmission...</span>
              )}
              {deliveryStatus === 'sent' && (
                <span style={{ color: 'var(--primary)', fontWeight: '600' }}>✓ Sent • Carrier Network acknowledged</span>
              )}
              {deliveryStatus === 'delivered' && (
                <span style={{ color: 'var(--success)', fontWeight: '600' }}>✓✓ Delivered • Read by patient</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
