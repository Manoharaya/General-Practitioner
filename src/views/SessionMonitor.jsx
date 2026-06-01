import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  Activity, 
  Smartphone, 
  AlertCircle, 
  Check, 
  ShieldAlert, 
  CheckCircle2, 
  UserPlus 
} from 'lucide-react';

export default function SessionMonitor({ alertCounts, setAlertCounts }) {
  const [providers, setProviders] = useState([
    { id: 1, name: 'Dr Patel', patients: 18, session: 'Morning', status: 'On Time', badgeClass: 'badge-success', action: 'Continue' },
    { id: 2, name: 'Dr Nguyen', patients: 22, session: 'Afternoon', status: 'Overbooked', badgeClass: 'badge-warning', action: 'Telehealth triage' },
    { id: 3, name: 'Nurse Clinic', patients: 16, session: 'Full Day', status: 'Good', badgeClass: 'badge-success', action: 'Preventive care' },
    { id: 4, name: 'Urgent Care', patients: 8, session: 'Walk-ins', status: 'High Demand', badgeClass: 'badge-danger', action: 'Prioritise triage' }
  ]);

  const [triageQueue, setTriageQueue] = useState([
    { id: 1, name: 'Liam Sterling', age: 52, symptom: 'Crushing chest tightness & diaphoresis', priority: 'Critical', time: '5 mins ago', status: 'Unassigned' },
    { id: 2, name: 'Emily Thorne', age: 3, symptom: 'High fever (39.4C) & lethargy', priority: 'High', time: '12 mins ago', status: 'Unassigned' },
    { id: 3, name: 'James Vance', age: 29, symptom: 'Sprained ankle after football injury', priority: 'Medium', time: '20 mins ago', status: 'Unassigned' },
    { id: 4, name: 'Alice Cooper', age: 67, symptom: 'Prescription renewal request', priority: 'Low', time: '35 mins ago', status: 'Unassigned' }
  ]);

  const [showTriageModal, setShowTriageModal] = useState(false);
  const [showTelehealthModal, setShowTelehealthModal] = useState(false);
  const [successToast, setSuccessToast] = useState('');

  const triggerToast = (msg) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(''), 3000);
  };

  const handleTriageAction = (id, priority) => {
    setTriageQueue(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: 'Assigned to Urgent Care', priority: priority };
      }
      return item;
    }));
    triggerToast(`Patient triage status updated successfully.`);
  };

  const executeTelehealthConversion = () => {
    // Modify Dr Nguyen status
    setProviders(prev => prev.map(p => {
      if (p.id === 2) {
        return { ...p, patients: 18, status: 'Good', badgeClass: 'badge-success' };
      }
      return p;
    }));
    setShowTelehealthModal(false);
    setAlertCounts(prev => ({ ...prev, overbooked: 0 }));
    triggerToast('4 follow-ups migrated to Telehealth. Dr. Nguyen\'s session stabilized.');
  };

  return (
    <div className="animate-fade">
      {successToast && (
        <div style={{
          position: 'fixed', top: '24px', right: '24px', zIndex: 1000,
          background: 'var(--success)', color: 'white', padding: '12px 24px',
          borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '8px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)', fontSize: '14px', animation: 'slideIn 0.2s ease-out'
        }}>
          <Check size={16} /> {successToast}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '22px' }}>Clinic Session Monitor</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Real-time coordination of doctor workload, session statuses, and active triage queues.</p>
        </div>
        <div className="badge badge-info">
          <Clock size={12} style={{ marginRight: '4px' }} /> Live Feed Updated: Just Now
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: '24px' }}>
        {/* Left Side: Providers Table */}
        <div className="premium-card">
          <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={18} style={{ color: 'var(--primary)' }} /> Provider Session Timetables
          </h3>
          <div className="premium-table-wrapper">
            <table className="premium-table">
              <thead>
                <tr>
                  <th>Provider</th>
                  <th>Patients</th>
                  <th>Session</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {providers.map(provider => (
                  <tr key={provider.id}>
                    <td>
                      <strong style={{ color: 'var(--text-primary)' }}>{provider.name}</strong>
                    </td>
                    <td>{provider.patients} patients</td>
                    <td>{provider.session}</td>
                    <td>
                      <span className={`badge ${provider.badgeClass}`}>
                        {provider.status}
                      </span>
                    </td>
                    <td>
                      {provider.status === 'Overbooked' ? (
                        <button 
                          onClick={() => setShowTelehealthModal(true)} 
                          className="btn btn-primary" 
                          style={{ padding: '6px 12px', fontSize: '12px' }}
                        >
                          Triage Telehealth
                        </button>
                      ) : provider.status === 'High Demand' ? (
                        <button 
                          onClick={() => setShowTriageModal(true)} 
                          className="btn btn-primary" 
                          style={{ padding: '6px 12px', fontSize: '12px', backgroundColor: 'var(--danger)' }}
                        >
                          Prioritise Emergency
                        </button>
                      ) : (
                        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                          Monitoring Clinic
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Quick Triage Overview */}
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={18} style={{ color: 'var(--danger)' }} /> Walk-in Emergency Triage Board
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              We have detected <strong>{triageQueue.filter(t => t.priority === 'Critical' || t.priority === 'High').length} high-priority</strong> walk-in cases requiring immediate clinical classification.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {triageQueue.slice(0, 3).map(patient => (
                <div key={patient.id} style={{ 
                  padding: '12px', 
                  borderRadius: 'var(--radius-sm)', 
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-app)',
                  fontSize: '13px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <strong>{patient.name} ({patient.age}yo)</strong>
                    <span className={`badge ${patient.priority === 'Critical' ? 'badge-danger' : patient.priority === 'High' ? 'badge-warning' : 'badge-info'}`} style={{ padding: '2px 6px', fontSize: '10px' }}>
                      {patient.priority}
                    </span>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '12px' }}>
                    Symptom: {patient.symptom}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', fontSize: '11px', color: 'var(--text-muted)' }}>
                    <span>Arrival: {patient.time}</span>
                    <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{patient.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setShowTriageModal(true)} 
            className="btn btn-secondary" 
            style={{ width: '100%', fontSize: '13px', marginTop: '16px' }}
          >
            Manage Triage Console
          </button>
        </div>
      </div>

      {/* Triage Modal */}
      {showTriageModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 100, backdropFilter: 'blur(4px)'
        }}>
          <div className="premium-card" style={{ width: '90%', maxWidth: '650px', backgroundColor: 'var(--input-bg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--danger-text)' }}>
                <ShieldAlert size={20} /> Urgent Care Walk-in Triage Dashboard
              </h3>
              <button 
                onClick={() => setShowTriageModal(false)} 
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                close
              </button>
            </div>

            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Assign arrival priorities and designate clinician suites to manage high-urgency walk-ins immediately.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '350px', overflowY: 'auto', marginBottom: '20px', paddingRight: '4px' }}>
              {triageQueue.map(patient => (
                <div key={patient.id} style={{ 
                  padding: '14px', 
                  borderRadius: 'var(--radius-md)', 
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-app)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}>
                  <div style={{ flex: 1, minWidth: '220px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <strong style={{ fontSize: '14px' }}>{patient.name}</strong>
                      <span className={`badge ${patient.priority === 'Critical' ? 'badge-danger' : patient.priority === 'High' ? 'badge-warning' : 'badge-info'}`} style={{ padding: '2px 8px', fontSize: '10px' }}>
                        {patient.priority}
                      </span>
                    </div>
                    <span style={{ fontSize: '12px', display: 'block', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      <strong>Symptoms:</strong> {patient.symptom}
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Arrived: {patient.time} • Status: {patient.status}</span>
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    {patient.status === 'Unassigned' ? (
                      <>
                        <button 
                          onClick={() => handleTriageAction(patient.id, 'Critical')} 
                          className="btn btn-primary" 
                          style={{ padding: '6px 12px', fontSize: '11px', backgroundColor: 'var(--danger)' }}
                        >
                          Red Flag
                        </button>
                        <button 
                          onClick={() => handleTriageAction(patient.id, 'High')} 
                          className="btn btn-primary" 
                          style={{ padding: '6px 12px', fontSize: '11px', backgroundColor: 'var(--warning)' }}
                        >
                          Amber Flag
                        </button>
                      </>
                    ) : (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--success)' }}>
                        <CheckCircle2 size={14} /> Triage Assigned
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowTriageModal(false)} className="btn btn-secondary">Close Console</button>
            </div>
          </div>
        </div>
      )}

      {/* Telehealth Modal */}
      {showTelehealthModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 100, backdropFilter: 'blur(4px)'
        }}>
          <div className="premium-card" style={{ width: '90%', maxWidth: '500px', backgroundColor: 'var(--input-bg)' }}>
            <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Smartphone size={20} style={{ color: 'var(--primary)' }} /> Telehealth Patient Diversion
            </h3>
            
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Dr Nguyen's afternoon session has **22 scheduled consultations**.
              We have flagged **4 suitable patients** with simple review criteria (e.g. repeat prescription requests, standard cholesterol clearance review) for optional Telehealth transition.
            </p>

            <div style={{ 
              backgroundColor: 'var(--primary-light)', 
              padding: '12px', 
              borderRadius: 'var(--radius-sm)', 
              color: 'var(--text-primary)',
              fontSize: '13px',
              borderLeft: '4px solid var(--primary)',
              marginBottom: '20px'
            }}>
              <strong>Automated message queue:</strong> "Hi [Patient], we notice Dr. Nguyen has minor delay times in the physical clinic today. To bypass wait times, would you like to switch to a Telehealth review at your exact appointment time?"
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setShowTelehealthModal(false)} className="btn btn-secondary">Cancel</button>
              <button onClick={executeTelehealthConversion} className="btn btn-primary">
                Approve & Send Patient Options
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
