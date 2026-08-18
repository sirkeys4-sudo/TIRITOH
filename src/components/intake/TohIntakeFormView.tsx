import React, { useState } from 'react';
import { 
  StudentRecord, 
  OpportunityInterest, 
  CareerInterest, 
  ScoreDimensions, 
  ReadinessTierCode,
  READINESS_TIERS 
} from '../../types/toh';
import { 
  ClipboardList, 
  CheckCircle2, 
  Send, 
  Sparkles, 
  User, 
  GraduationCap, 
  Compass, 
  Briefcase, 
  FileCheck, 
  CreditCard, 
  Flame, 
  ArrowRight,
  MessageCircle,
  Database,
  Calculator,
  Layers,
  HelpCircle,
  Loader2,
  FileJson,
  Upload
} from 'lucide-react';
import { JsonStudentImporter } from './JsonStudentImporter';

interface TohIntakeFormViewProps {
  onStudentCreated: (newStudent: StudentRecord) => void;
  onBulkStudentsCreated?: (newStudents: StudentRecord[]) => void;
  onNavigateToScoring: (studentId: string) => void;
  onNavigateToCrm: (studentId?: string) => void;
  onNavigateToAnalytics?: () => void;
  onOpenCopilot: (prompt?: string) => void;
}

export const TohIntakeFormView: React.FC<TohIntakeFormViewProps> = ({
  onStudentCreated,
  onBulkStudentsCreated,
  onNavigateToScoring,
  onNavigateToCrm,
  onNavigateToAnalytics,
  onOpenCopilot,
}) => {
  // Mode State: 'form' (Single Candidate) vs 'json' (Bulk Onboarding)
  const [intakeMode, setIntakeMode] = useState<'form' | 'json'>('form');

  // Form State
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Non-Binary' | 'Prefer not to say'>('Male');
  const [ageRange, setAgeRange] = useState<'18-21' | '22-25' | '26-30' | '31+'>('22-25');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('Lagos');
  const [country, setCountry] = useState('Nigeria');

  // Education Data
  const [schoolName, setSchoolName] = useState('');
  const [courseDepartment, setCourseDepartment] = useState('');
  const [currentLevel, setCurrentLevel] = useState<'100L' | '200L' | '300L' | '400L' | '500L' | 'Graduate' | 'Masters' | 'PhD'>('400L');
  const [graduationYear, setGraduationYear] = useState('2026');
  const [cgpaRange, setCgpaRange] = useState('4.50 - 5.0 (First Class)');

  // Interests
  const allOpportunities: OpportunityInterest[] = [
    'Scholarships', 'Internships', 'Remote Jobs', 'Study Abroad',
    'Relocation Opportunities', 'Tech Opportunities', 'Research Opportunities', 'Graduate Programs'
  ];
  const [selectedOpportunities, setSelectedOpportunities] = useState<OpportunityInterest[]>([
    'Scholarships', 'Tech Opportunities'
  ]);

  const allCareers: CareerInterest[] = [
    'Software Engineering', 'Data Analytics', 'Product Design', 'Research',
    'Healthcare', 'Finance', 'Engineering', 'AI / ML', 'Cybersecurity'
  ];
  const [selectedCareers, setSelectedCareers] = useState<CareerInterest[]>([
    'Software Engineering', 'AI / ML'
  ]);

  // Readiness Inputs
  const [hasCv, setHasCv] = useState(true);
  const [cvUrl, setCvUrl] = useState('https://storage.toh.tiri.io/cvs/my-cv-2026.pdf');
  const [linkedInUrl, setLinkedInUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [hasInternshipExperience, setHasInternshipExperience] = useState(true);
  const [hasLeadershipExperience, setHasLeadershipExperience] = useState(false);
  const [hasVolunteerExperience, setHasVolunteerExperience] = useState(true);
  const [communicationConfidence, setCommunicationConfidence] = useState(8);

  // Funding & Monetization
  const [canPayPreparation, setCanPayPreparation] = useState(true);
  const [preferFreeOnly, setPreferFreeOnly] = useState(false);
  const [interestedInFastTrack, setInterestedInFastTrack] = useState(true);

  // Commitment Filter
  const [whyInterested, setWhyInterested] = useState('I am looking to secure a fully-funded international scholarship and gain global research/work experience in machine learning.');
  const [longTermGoals, setLongTermGoals] = useState('Lead applied research teams and deploy AI diagnostic tools for African medical facilities.');
  const [weeklyCommitmentHours, setWeeklyCommitmentHours] = useState(15);

  // Submission Flow state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [automationStep, setAutomationStep] = useState<number>(0);
  const [createdStudent, setCreatedStudent] = useState<StudentRecord | null>(null);

  const toggleOpportunity = (opp: OpportunityInterest) => {
    if (selectedOpportunities.includes(opp)) {
      setSelectedOpportunities(prev => prev.filter(o => o !== opp));
    } else {
      setSelectedOpportunities(prev => [...prev, opp]);
    }
  };

  const toggleCareer = (car: CareerInterest) => {
    if (selectedCareers.includes(car)) {
      setSelectedCareers(prev => prev.filter(c => c !== car));
    } else {
      setSelectedCareers(prev => [...prev, car]);
    }
  };

  const handleAutofillExample = () => {
    setFullName('Kelechi David Okonkwo');
    setGender('Male');
    setAgeRange('22-25');
    setPhoneNumber('+234 813 998 1234');
    setWhatsappNumber('+234 813 998 1234');
    setEmail('kelechi.okonkwo@unn.edu.ng');
    setState('Enugu');
    setCountry('Nigeria');
    setSchoolName('University of Nigeria, Nsukka (UNN)');
    setCourseDepartment('Electronic & Electrical Engineering');
    setCurrentLevel('500L');
    setGraduationYear('2026');
    setCgpaRange('4.72 / 5.0 (First Class)');
    setSelectedOpportunities(['Scholarships', 'Tech Opportunities', 'Graduate Programs', 'Remote Jobs']);
    setSelectedCareers(['Software Engineering', 'AI / ML', 'Engineering']);
    setHasCv(true);
    setCvUrl('https://storage.toh.tiri.io/cvs/kelechi-okonkwo.pdf');
    setLinkedInUrl('https://linkedin.com/in/kelechi-okonkwo-eng');
    setPortfolioUrl('https://github.com/kelechi-eng');
    setHasInternshipExperience(true);
    setHasLeadershipExperience(true);
    setHasVolunteerExperience(true);
    setCommunicationConfidence(9);
    setCanPayPreparation(true);
    setPreferFreeOnly(false);
    setInterestedInFastTrack(true);
    setWhyInterested('Targeting fully-funded MSc in Embedded Systems & AI in Europe/North America to design resilient IoT hardware.');
    setLongTermGoals('Pioneer microgrid automation hardware for developing sub-Saharan power infrastructure.');
    setWeeklyCommitmentHours(18);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
      alert('Please fill in required identity fields.');
      return;
    }

    setIsSubmitting(true);
    setAutomationStep(1); // Triggering automation

    const studentId = `TOH-2026-${Math.floor(100 + Math.random() * 900)}`;

    // Algorithmic initial score calculation (can be further refined by AI or manual scoring)
    const initialScores: ScoreDimensions = {
      cvQuality: hasCv ? (cgpaRange.includes('First Class') ? 9 : 7) : 2,
      communication: communicationConfidence,
      linkedInPresence: linkedInUrl.length > 5 ? 8 : 4,
      experience: (hasInternshipExperience ? 4 : 0) + (hasLeadershipExperience ? 3 : 0) + (hasVolunteerExperience ? 2 : 0) + 1,
      portfolio: portfolioUrl.length > 5 ? 8 : 3,
      professionalism: (whyInterested.length > 50 ? 5 : 2) + (weeklyCommitmentHours >= 12 ? 4 : 2),
      responsiveness: 9,
    };

    const totalScore = Object.values(initialScores).reduce((a, b) => a + b, 0);

    let assignedTier: ReadinessTierCode = 'T1';
    let assignedTrack: 'Foundation' | 'Intermediate' | 'Advanced' = 'Foundation';

    if (totalScore >= 61) {
      assignedTier = 'T5';
      assignedTrack = 'Advanced';
    } else if (totalScore >= 51) {
      assignedTier = 'T4';
      assignedTrack = 'Intermediate';
    } else if (totalScore >= 36) {
      assignedTier = 'T3';
      assignedTrack = 'Intermediate';
    } else if (totalScore >= 21) {
      assignedTier = 'T2';
      assignedTrack = 'Foundation';
    }

    const newRecord: StudentRecord = {
      id: studentId,
      fullName,
      gender,
      ageRange,
      phoneNumber: phoneNumber || '+234 800 000 0000',
      whatsappNumber: whatsappNumber || phoneNumber || '+234 800 000 0000',
      email,
      state,
      country,
      schoolName: schoolName || 'University Faculty',
      courseDepartment: courseDepartment || 'Science & Technology',
      currentLevel,
      graduationYear,
      cgpaRange,
      opportunityInterests: selectedOpportunities,
      careerInterests: selectedCareers,
      hasCv,
      cvUrl,
      linkedInUrl,
      portfolioUrl,
      hasInternshipExperience,
      hasLeadershipExperience,
      hasVolunteerExperience,
      communicationConfidence,
      canPayPreparation,
      preferFreeOnly,
      interestedInFastTrack,
      whyInterested,
      longTermGoals,
      weeklyCommitmentHours,
      status: 'Under Review',
      scores: initialScores,
      totalScore,
      tier: assignedTier,
      assignedStaff: totalScore >= 51 ? 'Dr. Adeyemi (Chief Strategist)' : 'Sarah Jenkins (Career Lead)',
      assignedTrack,
      servicesUsed: canPayPreparation && interestedInFastTrack ? ['Fast-Track Diagnostic'] : ['Core Intake'],
      activeServices: [],
      opportunitiesApplied: [],
      operationalNotes: `Fresh intake received via TOH Form. Preliminary scoring: ${totalScore}/70 points (${assignedTier}).`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}&backgroundColor=0284c7`,
      keySkills: selectedCareers.slice(0, 4),
      sopExcerpt: whyInterested
    };

    // Sequential simulation of 5 automation triggers
    setTimeout(() => setAutomationStep(2), 600);
    setTimeout(() => setAutomationStep(3), 1200);
    setTimeout(() => setAutomationStep(4), 1800);
    setTimeout(() => {
      setAutomationStep(5);
      setCreatedStudent(newRecord);
      onStudentCreated(newRecord);
      setIsSubmitting(false);
    }, 2400);
  };

  return (
    <div id="toh-intake-view" className="flex-1 overflow-y-auto bg-slate-50 p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-l from-sky-500/10 to-transparent pointer-events-none"></div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-sky-500 text-[10px] font-extrabold tracking-wider uppercase text-white">
                  SYSTEM 01
                </span>
                <span className="text-xs font-semibold text-slate-400">The Front Door</span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                TOH Intake Form
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                <strong className="text-sky-400">Infrastructure-Level Intelligence Gathering</strong> — capturing leads, qualifying them, segmenting students, identifying monetization potential, assessing readiness, and determining opportunity fit.
              </p>
            </div>

            <button
              type="button"
              id="btn-autofill-example"
              onClick={handleAutofillExample}
              className="self-start sm:self-center px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 hover:text-sky-200 border border-slate-700 text-xs font-bold transition-all shrink-0 flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Autofill Sample Lead</span>
            </button>
          </div>
        </div>

        {/* Intake Channel Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2">
          <button
            type="button"
            id="btn-tab-interactive-intake"
            onClick={() => setIntakeMode('form')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              intakeMode === 'form'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <ClipboardList className="w-4 h-4 text-sky-400" />
            <span>Interactive Intake Form</span>
          </button>

          <button
            type="button"
            id="btn-tab-json-import"
            onClick={() => setIntakeMode('json')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              intakeMode === 'json'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <FileJson className="w-4 h-4 text-indigo-400" />
            <span>Import Student Records (Bulk JSON)</span>
            <span className="px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-800 text-[10px] font-black">
              JSON Batch
            </span>
          </button>
        </div>

        {intakeMode === 'json' ? (
          <JsonStudentImporter
            onImportSuccess={(importedStudents) => {
              if (onBulkStudentsCreated) {
                onBulkStudentsCreated(importedStudents);
              } else {
                importedStudents.forEach(s => onStudentCreated(s));
              }
            }}
            onNavigateToCrm={() => onNavigateToCrm()}
            onNavigateToAnalytics={onNavigateToAnalytics}
          />
        ) : (
          /* The Intake Form */
          <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* SECTION 1: Basic Identity */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="w-6 h-6 rounded-md bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs">
                1
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Basic Identity <span className="text-[11px] font-normal text-slate-400 lowercase">(foundation)</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chioma Nkechi Eze"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
                <select
                  value={gender}
                  onChange={(e: any) => setGender(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Non-Binary">Non-Binary</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Age Range</label>
                <select
                  value={ageRange}
                  onChange={(e: any) => setAgeRange(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  <option value="18-21">18 - 21</option>
                  <option value="22-25">22 - 25</option>
                  <option value="26-30">26 - 30</option>
                  <option value="31+">31+</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="+234 803 000 0000"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp Number *</label>
                <input
                  type="tel"
                  placeholder="+234 803 000 0000"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="student@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">State / Province</label>
                <input
                  type="text"
                  placeholder="e.g. Lagos"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Country</label>
                <input
                  type="text"
                  placeholder="e.g. Nigeria"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: Education Data */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="w-6 h-6 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                2
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Education Data <span className="text-[11px] font-normal text-slate-400 lowercase">(segmentation)</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">School / Institution Name *</label>
                <input
                  type="text"
                  placeholder="e.g. University of Lagos (UNILAG)"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Current Level</label>
                <select
                  value={currentLevel}
                  onChange={(e: any) => setCurrentLevel(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  <option value="100L">100 Level</option>
                  <option value="200L">200 Level</option>
                  <option value="300L">300 Level</option>
                  <option value="400L">400 Level</option>
                  <option value="500L">500 Level</option>
                  <option value="Graduate">Recent Graduate</option>
                  <option value="Masters">Masters / Postgraduate</option>
                  <option value="PhD">PhD Scholar</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Course / Department *</label>
                <input
                  type="text"
                  placeholder="e.g. Computer Engineering"
                  value={courseDepartment}
                  onChange={(e) => setCourseDepartment(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Graduation Year</label>
                <input
                  type="text"
                  placeholder="e.g. 2026"
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-slate-700 mb-1">CGPA Range (Optional / Academic Standing)</label>
                <input
                  type="text"
                  placeholder="e.g. 4.85 / 5.0 (First Class Honours)"
                  value={cgpaRange}
                  onChange={(e) => setCgpaRange(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: Opportunity Interest */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="w-6 h-6 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                3
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Opportunity Interest <span className="text-[11px] font-normal text-slate-400 lowercase">(matching)</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {allOpportunities.map((opp) => {
                const selected = selectedOpportunities.includes(opp);
                return (
                  <button
                    type="button"
                    key={opp}
                    onClick={() => toggleOpportunity(opp)}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                      selected
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{opp}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SECTION 4: Career Interests */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="w-6 h-6 rounded-md bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs">
                4
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Career Interests <span className="text-[11px] font-normal text-slate-400 lowercase">(future segmentation)</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {allCareers.map((career) => {
                const selected = selectedCareers.includes(career);
                return (
                  <button
                    type="button"
                    key={career}
                    onClick={() => toggleCareer(career)}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                      selected
                        ? 'bg-amber-50 border-amber-500 text-amber-900 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{career}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 text-amber-600" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SECTION 5: Readiness Assessment (CRITICAL SECTION) */}
          <div className="bg-white rounded-2xl p-6 border-2 border-sky-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-md bg-sky-600 text-white flex items-center justify-center font-bold text-xs">
                  5
                </div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Readiness Assessment <span className="text-[11px] font-normal text-slate-400 lowercase">(critical section)</span>
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-800 text-[10px] font-bold">
                70-Pt Scoring Inputs
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700">Do you have a CV? (Upload / Link)</label>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 text-xs text-slate-700 font-medium cursor-pointer">
                    <input
                      type="radio"
                      checked={hasCv}
                      onChange={() => setHasCv(true)}
                      className="text-sky-600"
                    />
                    Yes
                  </label>
                  <label className="flex items-center gap-1.5 text-xs text-slate-700 font-medium cursor-pointer">
                    <input
                      type="radio"
                      checked={!hasCv}
                      onChange={() => setHasCv(false)}
                      className="text-sky-600"
                    />
                    No
                  </label>
                </div>
                {hasCv && (
                  <input
                    type="url"
                    placeholder="https://storage.link-to-cv.pdf"
                    value={cvUrl}
                    onChange={(e) => setCvUrl(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">LinkedIn Profile URL</label>
                <input
                  type="url"
                  placeholder="https://linkedin.com/in/username"
                  value={linkedInUrl}
                  onChange={(e) => setLinkedInUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Portfolio / Projects Repository / Live Work URL</label>
                <input
                  type="url"
                  placeholder="https://github.com/username or https://myportfolio.dev"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {/* Experience Toggles */}
              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800">Internship Experience?</span>
                  <input
                    type="checkbox"
                    checked={hasInternshipExperience}
                    onChange={(e) => setHasInternshipExperience(e.target.checked)}
                    className="w-4 h-4 text-sky-600 rounded"
                  />
                </div>

                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800">Leadership Experience?</span>
                  <input
                    type="checkbox"
                    checked={hasLeadershipExperience}
                    onChange={(e) => setHasLeadershipExperience(e.target.checked)}
                    className="w-4 h-4 text-sky-600 rounded"
                  />
                </div>

                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800">Volunteer Experience?</span>
                  <input
                    type="checkbox"
                    checked={hasVolunteerExperience}
                    onChange={(e) => setHasVolunteerExperience(e.target.checked)}
                    className="w-4 h-4 text-sky-600 rounded"
                  />
                </div>
              </div>

              {/* Communication Slider */}
              <div className="sm:col-span-2 space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-800">
                    Communication Confidence (Self-Rating 1–10)
                  </label>
                  <span className="px-2 py-0.5 rounded bg-sky-500 text-white font-mono text-xs font-bold">
                    {communicationConfidence} / 10
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={communicationConfidence}
                  onChange={(e) => setCommunicationConfidence(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>1 (Hesitant / Unsure)</span>
                  <span>5 (Moderate)</span>
                  <span>10 (Elite / Native Fluency)</span>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 6: Funding Capacity (Monetization Intelligence) */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="w-6 h-6 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                6
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Funding Capacity <span className="text-[11px] font-normal text-slate-400 lowercase">(monetization intelligence)</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                onClick={() => setCanPayPreparation(!canPayPreparation)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                  canPayPreparation
                    ? 'bg-purple-50 border-purple-400 text-purple-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold">Can pay for prep services?</span>
                  <input
                    type="checkbox"
                    checked={canPayPreparation}
                    readOnly
                    className="text-purple-600 rounded"
                  />
                </div>
                <p className="text-[11px] text-slate-500">Able to invest in targeted CV, SOP, and coaching upgrades.</p>
              </div>

              <div
                onClick={() => setPreferFreeOnly(!preferFreeOnly)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                  preferFreeOnly
                    ? 'bg-purple-50 border-purple-400 text-purple-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold">Prefer free-only opportunities?</span>
                  <input
                    type="checkbox"
                    checked={preferFreeOnly}
                    readOnly
                    className="text-purple-600 rounded"
                  />
                </div>
                <p className="text-[11px] text-slate-500">Targeting sponsored grants and subsidized pathways.</p>
              </div>

              <div
                onClick={() => setInterestedInFastTrack(!interestedInFastTrack)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                  interestedInFastTrack
                    ? 'bg-purple-50 border-purple-400 text-purple-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold">Interested in premium fast-track?</span>
                  <input
                    type="checkbox"
                    checked={interestedInFastTrack}
                    readOnly
                    className="text-purple-600 rounded"
                  />
                </div>
                <p className="text-[11px] text-slate-500">Priority direct routing and full application management.</p>
              </div>
            </div>

            {/* Standard Service Investment Rates */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span>Standard TIRI Preparation Rates:</span>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Value-Transparent
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div className="p-2 rounded-lg bg-white border border-slate-200">
                  <span className="text-slate-500 block text-[10px]">CV Optimization:</span>
                  <span className="font-black text-slate-900">₦12,000</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200">
                  <span className="text-slate-500 block text-[10px]">SOP Master Narrative:</span>
                  <span className="font-black text-slate-900">₦25,000</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200">
                  <span className="text-slate-500 block text-[10px]">Mock Interview Prep:</span>
                  <span className="font-black text-slate-900">₦20,000</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200">
                  <span className="text-slate-500 block text-[10px]">Full Dossier Bundle:</span>
                  <span className="font-black text-emerald-700">₦55,000</span>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 7: Commitment Filter (Seriousness Check) */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="w-6 h-6 rounded-md bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs">
                7
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Commitment Filter <span className="text-[11px] font-normal text-slate-400 lowercase">(seriousness check)</span>
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Why are you interested in TOH? *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Explain your motivation and immediate career / academic target..."
                  value={whyInterested}
                  onChange={(e) => setWhyInterested(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Long-term Career & Research Goals *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Where do you want to be in 3 to 5 years?"
                  value={longTermGoals}
                  onChange={(e) => setLongTermGoals(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-800">
                    Willing to commit weekly study & preparation time? (Hours / Week)
                  </label>
                  <span className="px-2 py-0.5 rounded bg-rose-500 text-white font-mono text-xs font-bold">
                    {weeklyCommitmentHours} Hours / wk
                  </span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="30"
                  value={weeklyCommitmentHours}
                  onChange={(e) => setWeeklyCommitmentHours(Number(e.target.value))}
                  className="w-full accent-rose-600"
                />
              </div>
            </div>
          </div>

          {/* Submit Action */}
          <div className="flex items-center justify-between pt-2">
            <p className="text-xs text-slate-500">
              Trigger automations: Thank-you email → WhatsApp onboarding → CRM database → Scoring tier.
            </p>

            <button
              type="submit"
              id="btn-submit-toh-intake"
              disabled={isSubmitting}
              className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-md shadow-sky-500/25 flex items-center gap-2 transition-all active:scale-98 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Infrastructure Triggers...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Strategic Intake</span>
                </>
              )}
            </button>
          </div>
        </form>
        )}

        {/* Automation Triggers Modal */}
        {(automationStep > 0 || createdStudent) && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-sky-500 text-white flex items-center justify-center font-black text-sm">
                    T
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">TOH Infrastructure Automation</h3>
                    <p className="text-[11px] text-slate-500">Triggering 5 backend execution sequences</p>
                  </div>
                </div>

                {automationStep === 5 && (
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    Completed
                  </span>
                )}
              </div>

              {/* Automated Sequence Tracker */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    automationStep >= 1 ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {automationStep >= 1 ? '✓' : '1'}
                  </div>
                  <div className="flex-1">
                    <span className="font-semibold text-slate-900">1. Thank-you message sent</span>
                    <p className="text-[10px] text-slate-500">Automated confirmation email dispatched via Gmail API</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    automationStep >= 2 ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {automationStep >= 2 ? '✓' : '2'}
                  </div>
                  <div className="flex-1">
                    <span className="font-semibold text-slate-900">2. WhatsApp onboarding triggered</span>
                    <p className="text-[10px] text-slate-500">Welcome cohort link & community guidelines sent to {whatsappNumber || 'contact'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    automationStep >= 3 ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {automationStep >= 3 ? '✓' : '3'}
                  </div>
                  <div className="flex-1">
                    <span className="font-semibold text-slate-900">3. Database entry created</span>
                    <p className="text-[10px] text-slate-500">Record provisioned in Student CRM ({createdStudent?.id || 'TOH-2026-...' })</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    automationStep >= 4 ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {automationStep >= 4 ? '✓' : '4'}
                  </div>
                  <div className="flex-1">
                    <span className="font-semibold text-slate-900">4. Internal 70-pt scoring initiated</span>
                    <p className="text-[10px] text-slate-500">Assessed across 7 dimensions (Score: {createdStudent?.totalScore || '--'}/70)</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    automationStep >= 5 ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {automationStep >= 5 ? '✓' : '5'}
                  </div>
                  <div className="flex-1">
                    <span className="font-semibold text-slate-900">5. Student categorized by tier</span>
                    <p className="text-[10px] text-slate-500">
                      Assigned to <strong className="text-sky-600">Tier {createdStudent?.tier} ({createdStudent?.tier ? READINESS_TIERS[createdStudent.tier].name : '...'})</strong> → {createdStudent?.assignedTrack} Track
                    </p>
                  </div>
                </div>
              </div>

              {/* Ready Actions */}
              {createdStudent && automationStep === 5 && (
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                  <button
                    id="btn-goto-scoring"
                    onClick={() => onNavigateToScoring(createdStudent.id)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    <span>Open 70-Pt Scoring Engine</span>
                  </button>

                  <button
                    id="btn-goto-crm"
                    onClick={() => onNavigateToCrm(createdStudent.id)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <Database className="w-3.5 h-3.5" />
                    <span>View in Student CRM</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
