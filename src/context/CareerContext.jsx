import { createContext, useContext, useState, useEffect } from 'react';
import { CAREERS, getCareerById } from '../data/careers';

const CareerContext = createContext();

export function CareerProvider({ children }) {
  // Default target career
  const [selectedCareer, setSelectedCareer] = useState(() => {
    const saved = localStorage.getItem('careerpath_target_career');
    return saved ? JSON.parse(saved) : CAREERS[0];
  });

  // Resume assessment state
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('careerpath_resume_data');
    return saved ? JSON.parse(saved) : {
      isAnalyzed: true,
      fileName: 'Alex_Chen_Software_Engineer_Resume.pdf',
      fileSize: '1.8 MB',
      uploadDate: 'Just now',
      jobReadiness: 74,
      skillsMatchedCount: 14,
      skillsMissingCount: 6,
      atsScore: 86,
      formattingQuality: 92,
      impactScore: 78,
      strengths: [
        'Strong production experience with modern JavaScript, React 19, and full-stack API architecture.',
        'Proven track record of building performant SQL database schemas and REST endpoints.',
        'Clean Git version control workflows, PR discipline, and automated test coverage.'
      ],
      areasToImprove: [
        'Containerization & orchestration experience with Docker and Kubernetes needs practical expansion.',
        'Cloud deployment architectures (AWS ECS / Terraform) should be highlighted with live project demos.',
        'Add quantitative metrics (e.g., % latency reduction, $ cost saved) to work experience bullets.'
      ],
      skillBreakdown: [
        { name: 'JavaScript / TypeScript', yourLevel: 'Advanced', requiredLevel: 'Advanced', status: 'Matched', importance: 'Critical', percent: 92 },
        { name: 'React / Next.js', yourLevel: 'Advanced', requiredLevel: 'Advanced', status: 'Matched', importance: 'Critical', percent: 90 },
        { name: 'Node.js / Express', yourLevel: 'Intermediate', requiredLevel: 'Intermediate', status: 'Matched', importance: 'High', percent: 80 },
        { name: 'PostgreSQL / SQL', yourLevel: 'Intermediate', requiredLevel: 'Intermediate', status: 'Matched', importance: 'High', percent: 75 },
        { name: 'Git & GitHub', yourLevel: 'Advanced', requiredLevel: 'Advanced', status: 'Matched', importance: 'Critical', percent: 95 },
        { name: 'REST & GraphQL APIs', yourLevel: 'Intermediate', requiredLevel: 'Intermediate', status: 'Matched', importance: 'High', percent: 78 },
        { name: 'Docker', yourLevel: 'Beginner', requiredLevel: 'Intermediate', status: 'Missing', importance: 'High', percent: 42 },
        { name: 'AWS / Cloud Basics', yourLevel: 'Beginner', requiredLevel: 'Intermediate', status: 'Missing', importance: 'Medium', percent: 35 }
      ]
    };
  });

  // Completed roadmap milestones tracker
  const [completedMilestones, setCompletedMilestones] = useState(() => {
    const saved = localStorage.getItem('careerpath_completed_milestones');
    return saved ? JSON.parse(saved) : {
      'JavaScript ES6+': true,
      'Data Structures': true,
      'Git & GitHub': true,
      'CSS Flexbox & Grid': true,
      'React 19': true,
      'TypeScript': true
    };
  });

  // Saved / Applied jobs tracker
  const [appliedJobs, setAppliedJobs] = useState(() => {
    const saved = localStorage.getItem('careerpath_applied_jobs');
    return saved ? JSON.parse(saved) : ['job-1'];
  });

  useEffect(() => {
    localStorage.setItem('careerpath_target_career', JSON.stringify(selectedCareer));
  }, [selectedCareer]);

  useEffect(() => {
    localStorage.setItem('careerpath_resume_data', JSON.stringify(resumeData));
  }, [resumeData]);

  useEffect(() => {
    localStorage.setItem('careerpath_completed_milestones', JSON.stringify(completedMilestones));
  }, [completedMilestones]);

  useEffect(() => {
    localStorage.setItem('careerpath_applied_jobs', JSON.stringify(appliedJobs));
  }, [appliedJobs]);

  const selectCareer = (careerIdOrSlug) => {
    const career = getCareerById(careerIdOrSlug);
    setSelectedCareer(career);

    // Regenerate demo assessment tailored to the career
    if (career) {
      const skills = career.technicalSkills.map((s, idx) => {
        const isMatched = idx < Math.ceil(career.technicalSkills.length * 0.65);
        return {
          name: s.name,
          yourLevel: isMatched ? s.level : (s.level === 'Advanced' ? 'Intermediate' : 'Beginner'),
          requiredLevel: s.level,
          status: isMatched ? 'Matched' : (idx % 2 === 0 ? 'Improve' : 'Missing'),
          importance: s.importance,
          percent: isMatched ? Math.floor(75 + Math.random() * 20) : Math.floor(30 + Math.random() * 30)
        };
      });

      setResumeData(prev => ({
        ...prev,
        jobReadiness: Math.floor(68 + Math.random() * 15),
        skillsMatchedCount: Math.ceil(career.technicalSkills.length * 0.65),
        skillsMissingCount: Math.floor(career.technicalSkills.length * 0.35),
        skillBreakdown: skills
      }));
    }
  };

  const toggleMilestone = (skillKey) => {
    setCompletedMilestones(prev => ({
      ...prev,
      [skillKey]: !prev[skillKey]
    }));
  };

  const toggleApplyJob = (jobId) => {
    setAppliedJobs(prev =>
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

// Function to handle resume upload and generate demo analysis
const uploadResume = (file) => {
  const demoAnalysis = {
    isAnalyzed: true,
    fileName: file.name,
    fileSize: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
    uploadDate: new Date().toLocaleDateString(),
    jobReadiness: Math.floor(60 + Math.random() * 30),
    skillsMatchedCount: 0,
    skillsMissingCount: 0,
    atsScore: Math.floor(70 + Math.random() * 20),
    formattingQuality: Math.floor(80 + Math.random() * 15),
    impactScore: Math.floor(70 + Math.random() * 20),
    strengths: ['Strong fundamentals in core programming concepts.', 'Good communication and teamwork experience.'],
    areasToImprove: ['Cloud infrastructure familiarity', 'Advanced testing methodologies'],
    skillBreakdown: []
  };

  if (selectedCareer && selectedCareer.technicalSkills) {
    const skills = selectedCareer.technicalSkills.map((s, idx) => {
      const isMatched = idx < Math.ceil(selectedCareer.technicalSkills.length * 0.65);
      return {
        name: s.name,
        yourLevel: isMatched ? s.level : (s.level === 'Advanced' ? 'Intermediate' : 'Beginner'),
        requiredLevel: s.level,
        status: isMatched ? 'Matched' : (idx % 2 === 0 ? 'Improve' : 'Missing'),
        importance: s.importance,
        percent: isMatched ? Math.floor(75 + Math.random() * 20) : Math.floor(30 + Math.random() * 30)
      };
    });
    demoAnalysis.skillBreakdown = skills;
    demoAnalysis.skillsMatchedCount = skills.filter(sk => sk.status === 'Matched').length;
    demoAnalysis.skillsMissingCount = skills.filter(sk => sk.status === 'Missing').length;
  }

  setResumeData(demoAnalysis);
};

  return (
    <CareerContext.Provider value={{
      selectedCareer,
      selectCareer,
      resumeData,
      setResumeData,
      uploadResume,
      completedMilestones,
      toggleMilestone,
      appliedJobs,
      toggleApplyJob
    }}>
      {children}
    </CareerContext.Provider>
  );
}

export function useCareer() {
  const context = useContext(CareerContext);
  if (!context) {
    throw new Error('useCareer must be used within a CareerProvider');
  }
  return context;
}
