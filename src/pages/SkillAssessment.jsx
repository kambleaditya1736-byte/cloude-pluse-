import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  FiUploadCloud, 
  FiFileText, 
  FiCheckCircle, 
  FiTrash2, 
  FiZap, 
  FiArrowRight, 
  FiShield, 
  FiLayers,
  FiInfo,
  FiRefreshCw
} from 'react-icons/fi';
import { CAREERS, getCareerById } from '../data/careers';
import { useCareer } from '../context/CareerContext';
import './SkillAssessment.css';

export default function SkillAssessment() {
  const [searchParams] = useSearchParams();
  const careerParam = searchParams.get('career');
  const navigate = useNavigate();

  const { selectedCareer, selectCareer, resumeData, setResumeData, uploadResume } = useCareer();

  const [targetCareerId, setTargetCareerId] = useState(
    careerParam ? careerParam : (selectedCareer ? selectedCareer.id : CAREERS[0].id)
  );

  const [uploadedFile, setUploadedFile] = useState({
    name: 'Alex_Chen_Senior_Developer_Resume.pdf',
    size: '1.8 MB',
    progress: 100,
    isComplete: true
  });

  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (careerParam) {
      const found = getCareerById(careerParam);
      if (found) {
        setTargetCareerId(found.id);
        selectCareer(found.id);
      }
    }
  }, [careerParam]);

  const handleCareerChange = (e) => {
    const newId = e.target.value;
    setTargetCareerId(newId);
    selectCareer(newId);
  };

  const handleFileUpload = (file) => {
    if (!file) return;
    // Use context to store resume and generate demo analysis
    uploadResume(file);
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
    setUploadedFile({
      name: file.name,
      size: sizeInMB,
      progress: 100,
      isComplete: true
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
  };

  const handleStartAnalysis = () => {
    // Analysis already performed during upload via uploadResume
    navigate('/analysis');
  };

  const handleTryDemoAnalysis = () => {
    const activeCareer = getCareerById(targetCareerId);
    selectCareer(activeCareer.id);
    navigate('/analysis');
  };

  const activeCareerObj = getCareerById(targetCareerId);

  return (
    <div className="assessment-page">
      <div className="container assessment-container">
        
        {/* HEADER */}
        <div className="assessment-header text-center">
          <div className="badge-pill mb-3">
            <span>✦ AI RESUME PARSER & SKILL BENCHMARK</span>
          </div>
          <h1>
            Let's Understand Your <span className="gradient-text">Career Profile.</span>
          </h1>
          <p className="assessment-subtitle">
            Upload your existing resume to identify high-value strengths, detect critical skill gaps, and receive a customized 5-phase career roadmap.
          </p>
        </div>

        {/* MAIN UPLOAD CARD */}
        <div className="glass-panel upload-main-card">
          
          {/* 1. TARGET CAREER SELECTION */}
          <div className="form-group-section">
            <div className="section-label-group">
              <label htmlFor="target-career-select" className="form-section-title">
                1. What career are you targeting?
              </label>
              <span className="section-help-text">
                The AI will benchmark your skills directly against standard requirements for this role.
              </span>
            </div>

            <div className="career-select-wrapper">
              <select
                id="target-career-select"
                value={targetCareerId}
                onChange={handleCareerChange}
                className="career-dropdown-select"
              >
                {CAREERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.domain}) — {c.salary.median}
                  </option>
                ))}
              </select>
            </div>

            {activeCareerObj && (
              <div className="selected-career-preview-strip">
                <div className="preview-strip-left">
                  <span className="strip-domain-tag">{activeCareerObj.domain}</span>
                  <span className="strip-role-title">{activeCareerObj.name}</span>
                </div>
                <div className="preview-strip-right">
                  <span>Growth: <strong className="text-emerald">{activeCareerObj.salary.growth}</strong></span>
                </div>
              </div>
            )}
          </div>

          {/* 2. RESUME UPLOAD BOX */}
          <div className="form-group-section">
            <div className="section-label-group">
              <label className="form-section-title">
                2. Upload Your Resume (PDF, DOCX, or DOC)
              </label>
              <span className="section-help-text">
                Your data is processed securely in memory and never shared with third parties.
              </span>
            </div>

            {!uploadedFile ? (
              /* Drop Zone */
              <div
                className={`dropzone-container ${isDragging ? 'dropzone-active' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                <div className="dropzone-icon-circle">
                  <FiUploadCloud size={32} />
                </div>
                <h3>Drag & Drop your resume here</h3>
                <p>or click browse to select a file from your computer</p>
                <div className="accepted-formats-pill">
                  <span>Supports: PDF, DOC, DOCX (Max 10MB)</span>
                </div>
                
                <input
                  type="file"
                  id="resume-file-input"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => handleFileUpload(e.target.files[0])}
                  style={{ display: 'none' }}
                />
                <label htmlFor="resume-file-input" className="btn btn-secondary btn-sm mt-3">
                  Browse Files
                </label>
              </div>
            ) : (
              /* Uploaded File Pill & Progress */
              <div className="uploaded-file-card">
                <div className="file-info-row">
                  <div className="file-icon-box">
                    <FiFileText size={24} />
                  </div>
                  <div className="file-text-details">
                    <div className="file-name-title">{uploadedFile.name}</div>
                    <div className="file-size-meta">
                      <span>{uploadedFile.size}</span>
                      <span className="meta-dot">·</span>
                      <span className="text-emerald">Ready for AI Analysis</span>
                    </div>
                  </div>
                  <button 
                    className="remove-file-btn"
                    onClick={handleRemoveFile}
                    title="Remove file"
                    aria-label="Remove uploaded resume"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>

                {/* Upload Progress Bar */}
                <div className="upload-progress-wrap">
                  <div className="upload-progress-bar">
                    <div 
                      className="upload-progress-fill" 
                      style={{ width: `${uploadedFile.progress}%` }} 
                    />
                  </div>
                  <div className="upload-progress-labels">
                    <span>{uploadedFile.isComplete ? 'Upload Complete' : 'Uploading...'}</span>
                    <span>{uploadedFile.progress}%</span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* 3. SUBMIT & DEMO BUTTONS */}
          <div className="assessment-actions-group">
            <button
              className="btn btn-primary btn-lg action-submit-btn"
              onClick={handleStartAnalysis}
              disabled={isAnalyzing || !uploadedFile}
            >
              {isAnalyzing ? (
                <>
                  <FiRefreshCw className="animate-spin" />
                  <span>Analyzing Resume with AI...</span>
                </>
              ) : (
                <>
                  <FiZap />
                  <span>Analyze My Resume →</span>
                </>
              )}
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-lg action-demo-btn"
              onClick={handleTryDemoAnalysis}
            >
              <span>Try Demo Analysis</span>
              <FiArrowRight size={14} />
            </button>
          </div>

          {/* Privacy & Model Info */}
          <div className="assessment-privacy-footer">
            <div className="privacy-item">
              <FiShield className="text-cyan" />
              <span>Private & confidential parsing</span>
            </div>
            <div className="privacy-item">
              <FiCheckCircle className="text-emerald" />
              <span>Tested against 50,000+ tech job requirements</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
