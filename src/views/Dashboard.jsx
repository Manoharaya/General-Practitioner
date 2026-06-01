import React, { useState } from 'react';
import { 
  Calendar, 
  Users, 
  Bell, 
  DollarSign, 
  AlertTriangle, 
  Clock, 
  FileText, 
  ShieldAlert,
  ChevronRight,
  TrendingUp,
  Award,
  Zap,
  PhoneCall,
  CheckCircle2,
  X
} from 'lucide-react';

export default function Dashboard({ setActiveTab, setChatContext, alertCounts, setAlertCounts }) {
  const [activeAlertDetail, setActiveAlertDetail] = useState(null);
  const [smsSent, setSmsSent] = useState(false);
  const [telehealthShifted, setTelehealthShifted] = useState(false);
  const [pathologyList, setPathologyList] = useState([
    { id: 1, name: 'Eleanor Vance', test: 'Full Blood Count - Abnormal Hb', status: 'Unread' },
    { id: 2, name: 'Marcus Brody', test: 'HbA1c - 68 mmol/mol (Diabetic range)', status: 'Unread' },
    { id: 3, name: 'Siddharth Patel', test: 'Liver Function Tests - Elevated ALT/AST', status: 'Unread' }
  ]);

  const handleActionAlert = (alertType) => {
    setActiveAlertDetail(alertType);
  };

  const executePathologyAction = (id, patientName) => {
    setPathologyList(prev => prev.filter(item => item.id !== id));
    if (pathologyList.length <= 1) {
      setActiveAlertDetail(null);
      // Reduce the alert count
      setAlertCounts(prev => ({ ...prev, pathology: 0 }));
    }
  };

  const triggerBulkRecallSMS = () => {
    setSmsSent(true);
    setTimeout(() => {
      setSmsSent(false);
      setActiveAlertDetail(null);
      setAlertCounts(prev => ({ ...prev, recall: 0 }));
    }, 2500);
  };

  const shiftToTelehealth = () => {
    setTelehealthShifted(true);
    setTimeout(() => {
      setTelehealthShifted(false);
      setActiveAlertDetail(null);
      setAlertCounts(prev => ({ ...prev, overbooked: 0 }));
    }, 2500);
  };

  return (
    <div className="animate-fade">
      {/* Top Banner introducing AI Clinic Operations */}
      <div className="premium-card" style={{ 
        background: 'linear-gradient(135deg, var(--primary) 0%, #0d9488 100%)',
        color: 'white',
        border: 'none',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ color: 'white', fontSize: '24px', marginBottom: '8px' }}>AI General Practice Intelligence Dashboard</h2>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '15px', maxWidth: '750px' }}>
              Designed to optimize care workflows, eliminate administrative bottlenecks, and protect clinic revenue. Operating in **Active Assistant Mode**.
            </p>
          </div>
          <div className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.4)', padding: '8px 16px', fontSize: '13px' }}>
            <Zap size={14} style={{ marginRight: '6px' }} /> Clinic Health Score: 94%
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid-4" style={{ marginBottom: '24px' }}>
        <div className="premium-card stat-widget">
          <div className="stat-icon-wrapper" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
            <Calendar size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '28px', lineHeight: '1.2' }}>64</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Appointments Today</p>
          </div>
        </div>

        <div className="premium-card stat-widget">
          <div className="stat-icon-wrapper" style={{ background: 'var(--danger-light)', color: 'var(--danger)' }}>
            <Users size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '28px', lineHeight: '1.2' }}>{pathologyList.length > 0 ? pathologyList.length + 9 : 9}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Patients Needing Follow-up</p>
          </div>
        </div>

        <div className="premium-card stat-widget">
          <div className="stat-icon-wrapper" style={{ background: 'var(--warning-light)', color: 'var(--warning)' }}>
            <Bell size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '28px', lineHeight: '1.2' }}>{alertCounts.recall > 0 ? 28 : 0}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Recall Reminders Due</p>
          </div>
        </div>

        <div className="premium-card stat-widget">
          <div className="stat-icon-wrapper" style={{ background: 'var(--success-light)', color: 'var(--success)' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '28px', lineHeight: '1.2' }}>$21.4K</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Projected Daily Billing</p>
          </div>
        </div>
      </div>

      {/* Main Grid: AI Alerts & Performance Monitor */}
      <div className="grid-2" style={{ marginBottom: '24px' }}>
        {/* Left Side: Priority Alerts */}
        <div className="premium-card">
          <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldAlert size={20} style={{ color: 'var(--primary)' }} /> AI Priority Alerts & Diagnostics
          </h3>

          {alertCounts.pathology > 0 && (
            <div className="alert-card alert-high" style={{ cursor: 'pointer' }} onClick={() => handleActionAlert('pathology')}>
              <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>Urgent Pathology Review</strong>
                  <span className="badge badge-danger">High Priority</span>
                </div>
                <p style={{ fontSize: '13px', margin: '4px 0 8px 0' }}>
                  {pathologyList.length} abnormal pathology results require GP review today.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', fontSize: '12px', fontWeight: '600', color: 'var(--danger-text)' }}>
                  AI Recommendation: Click to review results and draft contact notices <ChevronRight size={14} style={{ marginLeft: '4px' }} />
                </div>
              </div>
            </div>
          )}

          {alertCounts.overbooked > 0 && (
            <div className="alert-card alert-medium" style={{ cursor: 'pointer' }} onClick={() => handleActionAlert('overbooking')}>
              <Clock size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>Appointment Overload Detected</strong>
                  <span className="badge badge-warning">Medium Priority</span>
                </div>
                <p style={{ fontSize: '13px', margin: '4px 0 8px 0' }}>
                  Afternoon session (Dr Nguyen) is overbooked by 18%. Administrative fatigue risk is High.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', fontSize: '12px', fontWeight: '600', color: 'var(--warning-text)' }}>
                  AI Recommendation: Switch simple scripts and follow-up reviews to telehealth <ChevronRight size={14} style={{ marginLeft: '4px' }} />
                </div>
              </div>
            </div>
          )}

          <div className="alert-card alert-medium" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('documentation')}>
            <FileText size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>Admin Backlog Risk</strong>
                <span className="badge badge-warning">Medium Priority</span>
              </div>
              <p style={{ fontSize: '13px', margin: '4px 0 8px 0' }}>
                17 clinical notes and 9 referral letters remain incomplete from morning sessions.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', fontSize: '12px', fontWeight: '600', color: 'var(--warning-text)' }}>
                AI Recommendation: Open note & referral drafting assistant <ChevronRight size={14} style={{ marginLeft: '4px' }} />
              </div>
            </div>
          </div>

          {alertCounts.recall > 0 && (
            <div className="alert-card alert-low" style={{ cursor: 'pointer' }} onClick={() => handleActionAlert('recalls')}>
              <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>Preventive Recall Backlog</strong>
                  <span className="badge badge-success">Low Priority</span>
                </div>
                <p style={{ fontSize: '13px', margin: '4px 0 8px 0' }}>
                  28 chronic patients are overdue for routine health assessments, vaccinations, or screening.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', fontSize: '12px', fontWeight: '600', color: 'var(--success-text)' }}>
                  AI Recommendation: Launch bulk recall campaign scheduler <ChevronRight size={14} style={{ marginLeft: '4px' }} />
                </div>
              </div>
            </div>
          )}

          {!(alertCounts.pathology > 0 || alertCounts.overbooked > 0 || alertCounts.recall > 0) && (
            <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
              <CheckCircle2 size={36} style={{ color: 'var(--success)', marginBottom: '8px' }} />
              <p>All clinic priority issues have been handled or scheduled.</p>
            </div>
          )}
        </div>

        {/* Right Side: Visual Metrics Chart */}
        <div className="premium-card">
          <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={20} style={{ color: 'var(--primary)' }} /> Live Practice Performance
          </h3>
          
          <div className="progress-bar-container">
            <div className="progress-bar-label">
              <span>Appointment Utilisation</span>
              <strong>91%</strong>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: '91%', backgroundColor: 'var(--primary)' }}></div>
            </div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar-label">
              <span>Clinical Notes Completion</span>
              <strong>76%</strong>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: '76%', backgroundColor: 'var(--info)' }}></div>
            </div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar-label">
              <span>Recall Campaign Efficiency</span>
              <strong>64%</strong>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: '64%', backgroundColor: 'var(--warning)' }}></div>
            </div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar-label">
              <span>Billing Compliance Score</span>
              <strong>82%</strong>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: '82%', backgroundColor: 'var(--success)' }}></div>
            </div>
          </div>

          {/* Business Insights Mini Box */}
          <div style={{ 
            marginTop: '24px', 
            padding: '14px', 
            borderRadius: 'var(--radius-md)', 
            backgroundColor: 'var(--primary-light)', 
            border: '1px solid var(--primary-glow)',
            fontSize: '13px'
          }}>
            <strong>AI Business Intelligence Insight:</strong> We have found 6 eligible Chronic Disease Management (item 721) patient recalls. Reviewing these could recover <strong>$1,120</strong> in unclaimed clinical revenue this week. 
            <span 
              onClick={() => setActiveTab('billing')} 
              style={{ display: 'block', marginTop: '8px', color: 'var(--primary)', fontWeight: '600', cursor: 'pointer' }}
            >
              Analyze Billing Projections →
            </span>
          </div>
        </div>
      </div>

      {/* AI Alert Action Popups (Simulated Workflows) */}
      {activeAlertDetail === 'pathology' && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 100, backdropFilter: 'blur(4px)'
        }}>
          <div className="premium-card" style={{ width: '90%', maxWidth: '550px', backgroundColor: 'var(--input-bg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--danger-text)' }}>
                <AlertTriangle size={20} /> Abnormal Pathology Worklist
              </h3>
              <button 
                onClick={() => setActiveAlertDetail(null)} 
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>
            
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              AI has indexed the following abnormal results. Clinician review and validation is required before sending SMS recall templates or creating follow-up bookings.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              {pathologyList.map(pat => (
                <div key={pat.id} style={{ 
                  padding: '12px', 
                  borderRadius: 'var(--radius-sm)', 
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-app)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <strong style={{ display: 'block', fontSize: '14px' }}>{pat.name}</strong>
                    <span style={{ fontSize: '12px', color: 'var(--danger-text)' }}>{pat.test}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      onClick={() => executePathologyAction(pat.id, pat.name)} 
                      className="btn btn-primary" 
                      style={{ padding: '6px 12px', fontSize: '12px' }}
                    >
                      Sign Off & Contact
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setActiveAlertDetail(null)} className="btn btn-secondary">Close Worklist</button>
            </div>
          </div>
        </div>
      )}

      {activeAlertDetail === 'overbooking' && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 100, backdropFilter: 'blur(4px)'
        }}>
          <div className="premium-card" style={{ width: '90%', maxWidth: '500px', backgroundColor: 'var(--input-bg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={20} style={{ color: 'var(--warning)' }} /> Afternoon Scheduling Relief
              </h3>
              <button 
                onClick={() => setActiveAlertDetail(null)} 
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Dr Nguyen's afternoon clinic session has **22 scheduled appointments** (18% overbooked).
              AI analyzed the triage reasons and identified **4 patients** who only require routine prescription renewal reviews or mild pathology follow-ups.
            </p>

            <div style={{ 
              backgroundColor: 'var(--warning-light)', 
              padding: '12px', 
              borderRadius: 'var(--radius-sm)', 
              color: 'var(--warning-text)',
              fontSize: '13px',
              marginBottom: '16px',
              borderLeft: '4px solid var(--warning)'
            }}>
              <strong>Proposal:</strong> Send clinical text notifications to these 4 patients offering an instant transition to telehealth reviews. This will reduce physical waiting times and clinic pressure.
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setActiveAlertDetail(null)} className="btn btn-secondary">Cancel</button>
              <button 
                onClick={shiftToTelehealth} 
                className="btn btn-primary"
                disabled={telehealthShifted}
              >
                {telehealthShifted ? 'Notifying Patients...' : 'Approve & Send SMS Triage'}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeAlertDetail === 'recalls' && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 100, backdropFilter: 'blur(4px)'
        }}>
          <div className="premium-card" style={{ width: '90%', maxWidth: '500px', backgroundColor: 'var(--input-bg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PhoneCall size={20} style={{ color: 'var(--success)' }} /> Bulk Recall Dispatch Manager
              </h3>
              <button 
                onClick={() => setActiveAlertDetail(null)} 
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              There are **28 preventive care reminders due** this week.
            </p>

            <table className="premium-table" style={{ fontSize: '12px', marginBottom: '16px' }}>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Overdue Count</th>
                  <th>Eligible Medicare Item</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cervical Screening</td>
                  <td>12 patients</td>
                  <td>Routine Follow-up</td>
                </tr>
                <tr>
                  <td>Chronic Disease Care Plans</td>
                  <td>9 patients</td>
                  <td>GPMP Item 721 ($148.85)</td>
                </tr>
                <tr>
                  <td>Childhood Immunisations</td>
                  <td>7 patients</td>
                  <td>PIP Incentive Eligible</td>
                </tr>
              </tbody>
            </table>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setActiveAlertDetail(null)} className="btn btn-secondary">Cancel</button>
              <button 
                onClick={triggerBulkRecallSMS} 
                className="btn btn-primary"
                disabled={smsSent}
              >
                {smsSent ? 'Dispatching 28 SMS Messages...' : 'Send All 28 Recall SMS'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grid 3: Patient Care / Triage / Admin Help boxes */}
      <div className="grid-3">
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={18} style={{ color: 'var(--primary)' }} /> Patient Care Intelligence
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              <strong>Pathology review:</strong> Abnormally elevated results need immediate medical clearance.
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              <strong>Chronic care plans:</strong> 9 reviews are due for renewal under Medicare rules.
            </p>
          </div>
          <button onClick={() => setActiveTab('communication')} className="btn btn-primary" style={{ padding: '8px 12px', width: '100%', fontSize: '13px', marginTop: '16px' }}>
            Open Recall Hub
          </button>
        </div>

        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={18} style={{ color: 'var(--primary)' }} /> Clinical Documentation
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Draft detailed patient records, SOAP consultation notes, and specialist referral briefs dynamically.
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Integrated support for medical abbreviations and custom templates.
            </p>
          </div>
          <button onClick={() => setActiveTab('documentation')} className="btn btn-primary" style={{ padding: '8px 12px', width: '100%', fontSize: '13px', marginTop: '16px' }}>
            Launch AI Notes Drafter
          </button>
        </div>

        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={18} style={{ color: 'var(--primary)' }} /> Clinic Triage Support
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Monitor doctor loads in real-time, predict appointment overruns, and coordinate walk-in emergencies seamlessly.
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              AI optimizes clinician booking slots based on historical appointment duration patterns.
            </p>
          </div>
          <button onClick={() => setActiveTab('session')} className="btn btn-primary" style={{ padding: '8px 12px', width: '100%', fontSize: '13px', marginTop: '16px' }}>
            Open Session Monitor
          </button>
        </div>
      </div>
    </div>
  );
}
