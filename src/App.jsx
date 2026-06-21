import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  ExternalLink, 
  Briefcase, 
  Sparkles, 
  RefreshCw, 
  Mail, 
  Github, 
  Globe, 
  ShieldAlert, 
  ChevronRight,
  TrendingUp,
  LayoutGrid,
  User
} from 'lucide-react';

export default function App() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [skillFilter, setSkillFilter] = useState('all'); // 'all' | 'matched' | 'missing'
  
  const fileInputRef = useRef(null);
  const resultsRef = useRef(null);

  // Drag handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf') {
        setFile(droppedFile);
        setError(null);
      } else {
        setError('Only PDF resumes are supported.');
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
        setError(null);
      } else {
        setError('Only PDF resumes are supported.');
      }
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current.click();
  };

  const handleReset = () => {
    setFile(null);
    setJobDescription('');
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please upload your resume PDF first.');
      return;
    }
    if (!jobDescription.trim()) {
      setError('Please paste a job description.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDescription', jobDescription);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Server returned an error');
      }

      setResult(data);
      
      // Smooth scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);

    } catch (err) {
      console.error(err);
      setError(err.message || 'An error occurred during analysis. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Radial Gauge Calculations
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const score = result?.analysis?.score || 0;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Determine score color class
  const getScoreColor = (value) => {
    if (value >= 75) return 'var(--color-primary)';
    if (value >= 50) return 'var(--color-warning)';
    return 'var(--color-accent)';
  };

  const getScoreLabel = (value) => {
    if (value >= 75) return 'Excellent Match';
    if (value >= 50) return 'Moderate Match';
    return 'Low Compatibility';
  };

  // Filter skills
  const getFilteredSkills = () => {
    if (!result) return [];
    const matched = result.analysis.matchedSkills || [];
    const missing = result.analysis.missingSkills || [];
    
    if (skillFilter === 'matched') return matched.map(s => ({ name: s, type: 'matched' }));
    if (skillFilter === 'missing') return missing.map(s => ({ name: s, type: 'missing' }));
    
    return [
      ...matched.map(s => ({ name: s, type: 'matched' })),
      ...missing.map(s => ({ name: s, type: 'missing' }))
    ];
  };

  return (
    <div>
      {/* Background Decorative Glows */}
      <div className="glow-glow glow-teal"></div>
      <div className="glow-glow glow-purple"></div>

      {/* Header / Navigation Bar */}
      <header style={{ borderBottom: '1px solid var(--border-color)', background: 'hsla(225, 25%, 8%, 0.7)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', padding: '0.5rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileText size={22} color="hsl(225, 28%, 9%)" />
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
              ATS <span className="text-gradient">Score Checker</span>
            </span>
          </div>

          <a 
            href="https://digitalheroesco.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-digital-heroes"
            id="btn-digital-heroes"
          >
            Built for Digital Heroes
            <ExternalLink size={14} />
          </a>
        </div>
      </header>

      {/* Main Body */}
      <main className="container" style={{ marginTop: '2.5rem' }}>
        
        {/* Project Intro / Hero */}
        <section style={{ textAlign: 'center', marginBottom: '3.5rem' }} className="animate-fade-in">
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.15 }}>
            Unlock Your Resume's <span className="text-gradient">ATS Potential</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '680px', margin: '0 auto 1.5rem auto' }}>
            This tool helps job seekers evaluate resume compatibility with job descriptions using ATS-style keyword matching.
          </p>

          {/* Core Author Info */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', background: 'hsla(225, 20%, 15%, 0.6)', border: '1px solid var(--border-color)', padding: '0.5rem 1rem', borderRadius: '50px', fontSize: '0.875rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Created by:</span>
            <strong style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              Mohammad Arman
            </strong>
            <span style={{ color: 'hsla(225, 10%, 40%, 0.5)' }}>|</span>
            <a href="mailto:mohdarman7043@gmail.com" style={{ color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none' }}>
              <Mail size={14} />
              mohdarman7043@gmail.com
            </a>
          </div>
        </section>

        {/* Input Work Space */}
        <section className="grid-cols-2" style={{ marginBottom: '3.5rem' }}>
          
          {/* Card 1: Resume Upload and Job Description Input */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Briefcase size={20} className="text-gradient" />
              Analyze Document
            </h2>

            <form onSubmit={handleAnalyze} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              {/* File Dropzone */}
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  Resume (PDF Only)
                </label>
                
                {!file ? (
                  <div 
                    className={`dropzone ${dragActive ? 'active' : ''}`}
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    onClick={triggerFileSelect}
                    id="resume-dropzone"
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      accept=".pdf" 
                      style={{ display: 'none' }}
                      id="resume-file-input"
                    />
                    <UploadCloud size={40} className="dropzone-icon" />
                    <p style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>
                      Drag and drop your PDF resume here
                    </p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      or click to browse from computer (Max 5MB)
                    </p>
                  </div>
                ) : (
                  <div style={{ background: 'hsla(225, 25%, 8%, 0.5)', border: '1.5px solid var(--color-primary)', borderRadius: '12px', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
                      <FileText size={24} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                      <div style={{ overflow: 'hidden' }}>
                        <p style={{ fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                          {file.name}
                        </p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {(file.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => setFile(null)} 
                      style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', padding: '0.25rem', borderRadius: '4px' }}
                      id="remove-file-button"
                    >
                      <XCircle size={18} />
                    </button>
                  </div>
                )}
              </div>

              {/* Job Description Textarea */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <label htmlFor="job-description-input" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Job Description
                  </label>
                  {jobDescription && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {jobDescription.split(/\s+/).filter(Boolean).length} words
                    </span>
                  )}
                </div>
                <textarea 
                  id="job-description-input"
                  className="input-field"
                  placeholder="Paste the job description or required skills outline here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={8}
                  style={{ resize: 'vertical' }}
                  required
                />
              </div>

              {/* Error Box */}
              {error && (
                <div style={{ display: 'flex', gap: '0.75rem', background: 'hsla(355, 85%, 55%, 0.12)', border: '1px solid var(--color-danger)', borderRadius: '12px', padding: '1rem', color: 'hsl(355, 100%, 75%)', fontSize: '0.9rem' }} id="error-message">
                  <ShieldAlert size={20} style={{ flexShrink: 0, color: 'var(--color-danger)' }} />
                  <p>{error}</p>
                </div>
              )}

              {/* Submit Buttons */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button 
                  type="submit" 
                  className="btn-primary" 
                  style={{ flex: 1 }}
                  disabled={loading || !file || !jobDescription.trim()}
                  id="analyze-submit-button"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="animate-spin" size={18} style={{ animation: 'spin 1.5s linear infinite' }} />
                      Analyzing Resume...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      Calculate Compatibility
                    </>
                  )}
                </button>

                {(file || jobDescription) && !loading && (
                  <button 
                    type="button" 
                    onClick={handleReset}
                    style={{ background: 'hsla(225, 20%, 15%, 0.6)', border: '1px solid var(--border-color)', color: 'var(--text-main)', borderRadius: '12px', padding: '0 1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    title="Reset fields"
                    id="reset-form-button"
                  >
                    <RefreshCw size={18} />
                  </button>
                )}
              </div>

            </form>
          </div>

          {/* Card 2: Informative Panel / Features Checklist */}
          <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TrendingUp size={20} className="text-gradient" />
                How ATS Scoring Works
              </h3>
              
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                Applicant Tracking Systems (ATS) scan resumes for specific context-relevant keywords and structured info matching the job post. This score checker models that scanning logic offline.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { title: 'Keyword Parsing', desc: 'Identifies technical and domain-specific hard/soft skills in the description.' },
                  { title: 'Profile Analysis', desc: 'Validates structure, looking for Experience, Education, and Skills tags.' },
                  { title: 'Action Suggestion', desc: 'Generates detailed tips to tailor your resume formatting and content.' }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ background: 'hsla(182, 100%, 46%, 0.1)', color: 'var(--color-primary)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 700, fontSize: '0.85rem' }}>
                      {idx + 1}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>{item.title}</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '2rem', padding: '1rem', background: 'hsla(265, 89%, 66%, 0.05)', border: '1px solid hsla(265, 89%, 66%, 0.2)', borderRadius: '12px' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.25rem' }}>
                <LayoutGrid size={15} />
                Strict Privacy Safeguard
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Your uploads are processed in memory and analyzed instantly. We never store your resume files, user details, or job post texts in any database.
              </p>
            </div>
          </div>
        </section>

        {/* Dashboard Results (Displays dynamically after submission) */}
        {result && (
          <section 
            ref={resultsRef} 
            className="glass-panel animate-fade-in" 
            style={{ padding: '2.5rem', marginBottom: '4rem', scrollMarginTop: '100px' }}
            id="results-dashboard"
          >
            {/* Top Row: Score Metric and Section Checks */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border-color)' }}>
              
              <div className="results-score-flex">
                
                {/* Radial Gauge Container */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem' }}>
                  <div className="radial-gauge">
                    <svg width="120" height="120" viewBox="0 0 120 120">
                      {/* Background circle */}
                      <circle 
                        className="bg-circle" 
                        cx="60" 
                        cy="60" 
                        r={radius} 
                      />
                      {/* Foreground Progress */}
                      <circle 
                        className="progress-circle" 
                        cx="60" 
                        cy="60" 
                        r={radius}
                        stroke={getScoreColor(score)}
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                      />
                    </svg>
                    <div className="score-text">
                      <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}>{score}%</span>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>ATS Score</span>
                    </div>
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{getScoreLabel(score)}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      Matched {result.analysis.matchedSkills.length} of {result.analysis.extractedKeywordsCount} detected keywords.
                    </p>
                  </div>
                </div>

              </div>

              {/* Section Checkmarks */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                  ATS Parsing Compatibility
                </h4>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
                  {Object.entries(result.analysis.sections).map(([secName, present]) => (
                    <div 
                      key={secName}
                      style={{ 
                        background: 'hsla(225, 20%, 12%, 0.5)', 
                        border: '1px solid var(--border-color)', 
                        borderRadius: '8px', 
                        padding: '0.75rem 1rem', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem' 
                      }}
                    >
                      {present ? (
                        <CheckCircle size={18} color="var(--color-success)" style={{ flexShrink: 0 }} />
                      ) : (
                        <XCircle size={18} color="var(--color-danger)" style={{ flexShrink: 0 }} />
                      )}
                      <div>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: present ? 'var(--text-main)' : 'var(--text-muted)' }}>
                          {secName}
                        </span>
                        <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          {present ? 'Detected' : 'Not Found'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Middle Row: Matched vs Missing Skills */}
            <div style={{ marginTop: '2.5rem', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem' }}>Keyword Comparison</h3>
                
                {/* Filter Toggles */}
                <div style={{ display: 'flex', background: 'hsla(225, 25%, 8%, 0.8)', padding: '0.25rem', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                  {[
                    { key: 'all', label: `All (${result.analysis.extractedKeywordsCount})` },
                    { key: 'matched', label: `Matched (${result.analysis.matchedSkills.length})` },
                    { key: 'missing', label: `Missing (${result.analysis.missingSkills.length})` }
                  ].map(tab => (
                    <button
                      key={tab.key}
                      onClick={() => setSkillFilter(tab.key)}
                      style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: '6px',
                        border: 'none',
                        cursor: 'pointer',
                        fontWeight: 600,
                        transition: 'var(--transition-fast)',
                        background: skillFilter === tab.key ? 'var(--color-primary)' : 'transparent',
                        color: skillFilter === tab.key ? 'var(--bg-main)' : 'var(--text-muted)'
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {getFilteredSkills().length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {getFilteredSkills().map((skill, index) => (
                    <span 
                      key={index}
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        padding: '0.35rem 0.85rem',
                        borderRadius: '20px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        border: '1px solid',
                        background: skill.type === 'matched' 
                          ? 'hsla(145, 80%, 45%, 0.08)' 
                          : 'hsla(355, 85%, 55%, 0.08)',
                        borderColor: skill.type === 'matched'
                          ? 'hsla(145, 80%, 45%, 0.3)'
                          : 'hsla(355, 85%, 55%, 0.3)',
                        color: skill.type === 'matched'
                          ? 'hsl(145, 100%, 75%)'
                          : 'hsl(355, 100%, 75%)'
                      }}
                    >
                      <span style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: skill.type === 'matched' ? 'var(--color-success)' : 'var(--color-danger)'
                      }}></span>
                      {skill.name}
                    </span>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem', border: '1px dashed var(--border-color)', borderRadius: '12px', color: 'var(--text-muted)' }}>
                  No skills in this category.
                </div>
              )}
            </div>

            {/* Bottom Row: Improvement Suggestions */}
            <div style={{ background: 'hsla(225, 20%, 8%, 0.4)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={18} className="text-gradient" />
                Actionable Optimization Tips
              </h3>

              {result.analysis.suggestions.length > 0 ? (
                <div className="suggestions-grid">
                  {result.analysis.suggestions.map((sug, idx) => (
                    <div 
                      key={idx}
                      style={{ 
                        background: 'hsla(225, 25%, 12%, 0.5)', 
                        borderLeft: `3px solid ${sug.category === 'Keyword Matching' ? 'var(--color-secondary)' : 'var(--color-primary)'}`,
                        borderRadius: '0 8px 8px 0',
                        padding: '1rem' 
                      }}
                    >
                      <span style={{ 
                        display: 'inline-block',
                        fontSize: '0.75rem', 
                        fontWeight: 700, 
                        textTransform: 'uppercase', 
                        color: sug.category === 'Keyword Matching' ? 'var(--color-secondary)' : 'var(--color-primary)', 
                        marginBottom: '0.25rem' 
                      }}>
                        {sug.category}
                      </span>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', margin: 0 }}>
                        {sug.message}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                  <CheckCircle size={16} />
                  Your resume is highly optimized! No significant issues were found.
                </div>
              )}
            </div>

          </section>
        )}

      </main>

      {/* Footer */}
      <footer style={{ marginTop: '5rem', borderTop: '1px solid var(--border-color)', background: 'hsla(225, 25%, 5%, 0.9)', padding: '3rem 0 2rem 0' }}>
        <div className="container">
          
          <div className="footer-content-flex">
            {/* Info Col */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <div style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', width: '24px', height: '24px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={14} color="hsl(225, 28%, 9%)" />
                </div>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem' }}>
                  ATS <span className="text-gradient">Score Checker</span>
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '350px' }}>
                This tool helps job seekers evaluate resume compatibility with job descriptions using ATS-style keyword matching.
              </p>
            </div>

            {/* Links and Personal Contact Info */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              
              {/* Creator details */}
              <div>
                <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-main)', marginBottom: '0.75rem' }}>
                  Developer Info
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <User size={12} />
                    Mohammad Arman
                  </li>
                  <li>
                    <a href="mailto:mohdarman7043@gmail.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', textDecoration: 'none' }}>
                      <Mail size={12} />
                      mohdarman7043@gmail.com
                    </a>
                  </li>
                </ul>
              </div>

              {/* Developer Links */}
              <div>
                <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-main)', marginBottom: '0.75rem' }}>
                  Projects & Socials
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
                  <li>
                    <a 
                      href="https://github.com/Arman-12338" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                      id="github-profile-link"
                    >
                      <Github size={12} />
                      GitHub Profile
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://arman-12338.github.io/portfolio/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                      id="portfolio-link"
                    >
                      <Globe size={12} />
                      Portfolio Website
                    </a>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          <hr className="divider" style={{ margin: '2rem 0 1.5rem 0' }} />

          {/* Bottom attribution */}
          <div className="footer-bottom-flex">
            <p>© {new Date().getFullYear()} ATS Resume Score Checker. All rights reserved.</p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent)', textDecoration: 'none', fontWeight: 600 }}>
                Digital Heroes Partner
              </a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
