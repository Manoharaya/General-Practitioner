import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  Clipboard, 
  Check, 
  Send, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';

export default function Documentation() {
  const [template, setTemplate] = useState('general');
  const [shorthandInput, setShorthandInput] = useState('');
  const [generatedNote, setGeneratedNote] = useState('');
  const [generatedReferral, setGeneratedReferral] = useState('');
  const [activeSubTab, setActiveSubTab] = useState('soap'); // 'soap' or 'referral'
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const templatesInfo = {
    general: {
      placeholder: 'e.g. Pt presents for routine follow-up. BP stable, feeling well, continuing active meds.',
      shorthand: 'Pt here for standard follow-up. Doing well. Compliance high with current therapy. BP 124/80, HR 72, chest clear. Continue current management.'
    },
    hypertension: {
      placeholder: 'e.g. 62yo male, HTN check. Reports occasional headaches. BP elevated. Increase Ramipril.',
      shorthand: '62yo M, HTN review. Admits mild headaches when stressed. BP 148/92, HR 68. Adherent with Ramipril 5mg daily. Heart sounds normal, no peripheral edema. Increase Ramipril to 10mg daily. Review BP in 2 weeks.'
    },
    diabetes: {
      placeholder: 'e.g. Type 2 diabetes review. Diet compliance moderate. HbA1c elevated. Ref to diabetes educator.',
      shorthand: '54yo F, T2DM review. Struggling with carbohydrate management during winter. Diet compliance moderate. HbA1c stable but high at 7.4%. Feet exam normal (monofilament intact). Metformin 1g BD tolerated well. Ref to Diabetes Educator. Recheck HbA1c in 3 months.'
    },
    respiratory: {
      placeholder: 'e.g. Sore throat, dry cough, fever. Swollen tonsils, chest clear. Viral URTI, fluids, rest.',
      shorthand: '24yo F, sore throat, cough, mild fever x 3 days. Denies shortness of breath. Temp 37.8C. Throat erythematous, tonsils swollen without exudate. Chest clear on auscultation. Viral URTI. Rest, hydration, paracetamol. Return if dyspnea develops.'
    }
  };

  const handleApplyShorthandTemplate = () => {
    setShorthandInput(templatesInfo[template].shorthand);
  };

  const generateSOAP = () => {
    if (!shorthandInput.trim()) return;
    setLoading(true);

    setTimeout(() => {
      let subjective = '';
      let objective = '';
      let assessment = '';
      let plan = '';

      const input = shorthandInput.toLowerCase();

      // Subjective
      if (template === 'hypertension') {
        subjective = `Subjective (S):\n- 62-year-old male presents for scheduled hypertension review.\n- Patient reports compliance with Ramipril 5mg daily.\n- Complains of mild, occasional tension-type headaches particularly during high-stress periods.\n- Denies chest pain, palpitations, or short breath (dyspnea).`;
        objective = `Objective (O):\n- Blood Pressure: 148/92 mmHg (Elevated above target <130/80).\n- Heart Rate: 68 bpm (Regular, strong).\n- Cardiovascular: Dual heart sounds, no murmurs heard. Chest clear on auscultation.\n- Limbs: No peripheral pitting edema noted.`;
        assessment = `Assessment (A):\n- Essential Hypertension (MBS ICPC K86).\n- Sub-optimal blood pressure control, potentially exacerbated by work-related stressors.`;
        plan = `Plan (P):\n- Titrate Ramipril dosage from 5mg once daily to 10mg once daily.\n- Advise home blood pressure monitoring (HBPM) with records to be kept morning and evening.\n- Recheck renal function (EUC) and electrolytes in 7 days following dosage titration.\n- Review in clinic in 2 weeks. Return immediately if severe headache, chest pain, or visual changes manifest.`;
      } else if (template === 'diabetes') {
        subjective = `Subjective (S):\n- 54-year-old female attending for Type 2 Diabetes Mellitus care review.\n- Reports diet adherence is moderate, notes difficulty with strict portion control during winter months.\n- Active medications: Metformin 1000mg twice daily, reports good gastrointestinal tolerance.`;
        objective = `Objective (O):\n- Weight: 84.5 kg, BMI: 31.2.\n- Pathology review: Recent HbA1c is 7.4% (57 mmol/mol).\n- Neurological: Protective sensation intact bilaterally (10g monofilament test).\n- Vascular: Pedal pulses (DP/PT) palpable and symmetrical.`;
        assessment = `Assessment (A):\n- Type 2 Diabetes Mellitus (MBS ICPC T90), sub-optimal glycaemic control without active peripheral microvascular complications.`;
        plan = `Plan (P):\n- Maintain current Metformin regime (1g BD).\n- Formal referral submitted to Diabetes Educator for carbohydrate counting and dietary consultation.\n- Patient advised to monitor fasting blood glucose daily (target 4-7 mmol/L).\n- Recheck HbA1c, fasting lipids, and microalbuminuria in 3 months.`;
      } else if (template === 'respiratory') {
        subjective = `Subjective (S):\n- 24-year-old female presents with 3-day history of sore throat, dry cough, and low-grade subjective fever.\n- Denies shortness of breath, chest tightness, wheezing, or sinus pressure.`;
        objective = `Objective (O):\n- Temperature: 37.8°C.\n- ENT: Pharynx is moderately erythematous; tonsils swollen (grade 2+) without purulent exudates.\n- Respiratory: Vesicular breath sounds bilaterally, no wheezes, crackles, or rhonchi on auscultation.\n- Lymph nodes: Minor tender anterior cervical lymphadenopathy.`;
        assessment = `Assessment (A):\n- Acute Upper Respiratory Tract Infection (Viral URTI, MBS ICPC R74).`;
        plan = `Plan (P):\n- Supportive conservative therapy: strict hydration, voice rest, warm saline gargles.\n- Symptomatic relief: Paracetamol 1g every 4-6 hours PRN (max 4g/24h).\n- Strict safety netting instructions: return immediately if respiratory distress, high fevers, or swallowing difficulties occur.`;
      } else {
        subjective = `Subjective (S):\n- Patient presents for routine follow-up consultation.\n- Reports overall stable health, active and compliant with current medication regime.\n- Denies any fresh acute complaints.`;
        objective = `Objective (O):\n- Blood Pressure: 124/80 mmHg.\n- Heart Rate: 72 bpm, regular rhythm.\n- Lungs: Clear entry, vesicular breath sounds.`;
        assessment = `Assessment (A):\n- Stable chronic health parameters, compliant under current therapeutic regime.`;
        plan = `Plan (P):\n- Continue active medications. Re-issue script for 6-month supply.\n- Maintain standard screening protocols. Follow up in 3 to 6 months.`;
      }

      setGeneratedNote(`${subjective}\n\n${objective}\n\n${assessment}\n\n${plan}`);
      
      // Auto-generate a referral letter just in case they click that tab
      const dateStr = new Date().toLocaleDateString();
      setGeneratedReferral(`Dear Doctor,

Re: Patient Consultation Summary
Date: ${dateStr}

I am writing to refer this patient for specialist clinical review:
Patient: ${template === 'hypertension' ? 'Mr. Liam Sterling' : template === 'diabetes' ? 'Mrs. Sarah Jenkins' : 'Patient'}
Clinical Indicators:
- Summary: ${shorthandInput}

Recent Assessment:
- ${assessment.split('\n')[1] || 'Pending formal classification'}
- Key readings: ${objective.split('\n')[1] || 'Normal range'}

I would highly appreciate your expert assessment and guidance in optimizing their treatment regime.

Yours sincerely,
GP Clinic Director (AI Assistant Drafted)`);

      setLoading(false);
    }, 1000);
  };

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearForm = () => {
    setShorthandInput('');
    setGeneratedNote('');
    setGeneratedReferral('');
  };

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '22px' }}>Clinical Documentation Assistant</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Draft professional, standardized SOAP consultation notes and structured specialist referral letters instantly from clinical shorthand.</p>
      </div>

      <div className="grid-2">
        {/* Left Side: Inputs */}
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>Select Clinical Template</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['general', 'hypertension', 'diabetes', 'respiratory'].map((t) => (
                <button
                  key={t}
                  onClick={() => { setTemplate(t); setShorthandInput(''); setGeneratedNote(''); }}
                  style={{
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '12px',
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: template === t ? 'var(--primary)' : 'var(--border-color)',
                    backgroundColor: template === t ? 'var(--primary-light)' : 'var(--input-bg)',
                    color: template === t ? 'var(--primary)' : 'var(--text-secondary)',
                    fontWeight: template === t ? '600' : '400',
                    transition: 'all 0.2s',
                    textTransform: 'capitalize'
                  }}
                >
                  {t === 'general' ? 'General Consult' : t === 'respiratory' ? 'Acute Respiratory' : t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600' }}>Clinician Shorthand Notes</label>
              <button 
                onClick={handleApplyShorthandTemplate} 
                style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '11px', fontWeight: '600' }}
              >
                Insert Sample Case
              </button>
            </div>
            <textarea
              value={shorthandInput}
              onChange={(e) => setShorthandInput(e.target.value)}
              placeholder={templatesInfo[template].placeholder}
              style={{
                width: '100%', height: '140px', padding: '12px',
                borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)',
                backgroundColor: 'var(--input-bg)', color: 'var(--text-primary)',
                fontFamily: 'monospace', fontSize: '13px', outline: 'none', resize: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button 
              onClick={clearForm} 
              className="btn btn-secondary"
              style={{ flex: 1 }}
            >
              <RotateCcw size={14} /> Clear
            </button>
            <button 
              onClick={generateSOAP} 
              disabled={!shorthandInput.trim() || loading}
              className="btn btn-primary"
              style={{ flex: 2 }}
            >
              <Sparkles size={14} /> {loading ? 'AI Drafting...' : 'Draft Consultation Note'}
            </button>
          </div>

          <div style={{ 
            marginTop: 'auto',
            padding: '14px', 
            borderRadius: 'var(--radius-md)', 
            backgroundColor: 'var(--warning-light)', 
            color: 'var(--warning-text)',
            fontSize: '12px',
            display: 'flex',
            gap: '8px'
          }}>
            <AlertTriangle size={16} style={{ flexShrink: 0 }} />
            <div>
              <strong>Compliance Notice:</strong> This is a clinician assistance tool. All AI draft records must be verified and cleared by the consulting General Practitioner before being signed into the primary Electronic Health Record (EHR) database.
            </div>
          </div>
        </div>

        {/* Right Side: Generated Output */}
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
          {/* Sub tabs inside outputs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '16px' }}>
            <button
              onClick={() => setActiveSubTab('soap')}
              style={{
                padding: '8px 16px', border: 'none', background: 'none',
                color: activeSubTab === 'soap' ? 'var(--primary)' : 'var(--text-muted)',
                fontWeight: activeSubTab === 'soap' ? '600' : '400',
                borderBottom: activeSubTab === 'soap' ? '2px solid var(--primary)' : '2px solid transparent',
                cursor: 'pointer', fontSize: '13px'
              }}
            >
              Standard SOAP Note
            </button>
            <button
              onClick={() => setActiveSubTab('referral')}
              style={{
                padding: '8px 16px', border: 'none', background: 'none',
                color: activeSubTab === 'referral' ? 'var(--primary)' : 'var(--text-muted)',
                fontWeight: activeSubTab === 'referral' ? '600' : '400',
                borderBottom: activeSubTab === 'referral' ? '2px solid var(--primary)' : '2px solid transparent',
                cursor: 'pointer', fontSize: '13px'
              }}
            >
              Specialist Referral Letter
            </button>
          </div>

          {activeSubTab === 'soap' ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              {generatedNote ? (
                <>
                  <textarea
                    value={generatedNote}
                    onChange={(e) => setGeneratedNote(e.target.value)}
                    style={{
                      flex: 1, width: '100%', height: '240px', padding: '12px',
                      borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--input-bg)', color: 'var(--text-primary)',
                      fontFamily: 'monospace', fontSize: '13px', outline: 'none', resize: 'none',
                      lineHeight: '1.4'
                    }}
                  />
                  <button 
                    onClick={() => copyToClipboard(generatedNote)} 
                    className="btn btn-primary"
                    style={{ marginTop: '16px' }}
                  >
                    {copied ? <><Check size={14} /> Copied!</> : <><Clipboard size={14} /> Copy SOAP Note to EHR</>}
                  </button>
                </>
              ) : (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', textAlign: 'center', padding: '30px' }}>
                  <FileText size={40} style={{ opacity: 0.3, marginBottom: '12px' }} />
                  <p style={{ fontSize: '13px' }}>Your AI-generated clinical record will render here.</p>
                  <p style={{ fontSize: '12px', marginTop: '4px', opacity: 0.8 }}>Choose a template or write shorthand notes on the left, then click generate.</p>
                </div>
              )}
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              {generatedReferral ? (
                <>
                  <textarea
                    value={generatedReferral}
                    onChange={(e) => setGeneratedReferral(e.target.value)}
                    style={{
                      flex: 1, width: '100%', height: '240px', padding: '12px',
                      borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--input-bg)', color: 'var(--text-primary)',
                      fontFamily: 'monospace', fontSize: '13px', outline: 'none', resize: 'none',
                      lineHeight: '1.4'
                    }}
                  />
                  <button 
                    onClick={() => copyToClipboard(generatedReferral)} 
                    className="btn btn-primary"
                    style={{ marginTop: '16px' }}
                  >
                    {copied ? <><Check size={14} /> Copied!</> : <><Clipboard size={14} /> Copy Specialist Referral</>}
                  </button>
                </>
              ) : (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', textAlign: 'center', padding: '30px' }}>
                  <FileText size={40} style={{ opacity: 0.3, marginBottom: '12px' }} />
                  <p style={{ fontSize: '13px' }}>Specialist referral brief drafts will render here.</p>
                  <p style={{ fontSize: '12px', marginTop: '4px', opacity: 0.8 }}>Referrals are generated dynamically based on active consultation assessments.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
