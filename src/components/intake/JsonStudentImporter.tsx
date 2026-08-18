import React, { useState } from 'react';
import { StudentRecord, ScoreDimensions, ReadinessTierCode, READINESS_TIERS, PreparationTrack } from '../../types/toh';
import { 
  FileJson, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Code, 
  Layers, 
  ArrowRight, 
  Trash2, 
  Download,
  Copy,
  Check
} from 'lucide-react';

interface JsonStudentImporterProps {
  onImportSuccess: (importedStudents: StudentRecord[]) => void;
  onNavigateToCrm?: () => void;
  onNavigateToAnalytics?: () => void;
}

const SAMPLE_JSON_BATCH = [
  {
    "fullName": "Chidinma Ifeanyi Okafor",
    "gender": "Female",
    "ageRange": "22-25",
    "phoneNumber": "+234 803 124 9988",
    "whatsappNumber": "+234 803 124 9988",
    "email": "c.okafor@unilag.edu.ng",
    "state": "Lagos",
    "country": "Nigeria",
    "schoolName": "University of Lagos (UNILAG)",
    "courseDepartment": "Biomedical Engineering",
    "currentLevel": "400L",
    "graduationYear": "2026",
    "cgpaRange": "4.81 / 5.0 (First Class)",
    "opportunityInterests": ["Scholarships", "Study Abroad", "Research Opportunities"],
    "careerInterests": ["Healthcare", "AI / ML", "Research"],
    "hasCv": true,
    "cvUrl": "https://storage.toh.tiri.io/cvs/chidinma-okafor-bioeng.pdf",
    "linkedInUrl": "https://linkedin.com/in/chidinma-okafor-bio",
    "portfolioUrl": "https://github.com/chidinma-biomed",
    "hasInternshipExperience": true,
    "hasLeadershipExperience": true,
    "hasVolunteerExperience": true,
    "communicationConfidence": 9,
    "canPayPreparation": true,
    "preferFreeOnly": false,
    "interestedInFastTrack": true,
    "whyInterested": "Targeting fully-funded Rhodes / Gates Cambridge scholarship for Computational Biology & Genomic Diagnostics.",
    "longTermGoals": "Build affordable AI-powered pathology imaging platforms for West African clinics.",
    "weeklyCommitmentHours": 18,
    "status": "Qualified",
    "scores": {
      "cvQuality": 9,
      "communication": 9,
      "linkedInPresence": 8,
      "experience": 9,
      "portfolio": 8,
      "professionalism": 9,
      "responsiveness": 10
    }
  },
  {
    "fullName": "Tariq Abubakar Bello",
    "gender": "Male",
    "ageRange": "22-25",
    "phoneNumber": "+234 814 555 7712",
    "whatsappNumber": "+234 814 555 7712",
    "email": "tariq.bello@abu.edu.ng",
    "state": "Kaduna",
    "country": "Nigeria",
    "schoolName": "Ahmadu Bello University (ABU), Zaria",
    "courseDepartment": "Computer Science & Artificial Intelligence",
    "currentLevel": "Graduate",
    "graduationYear": "2025",
    "cgpaRange": "4.65 / 5.0 (First Class)",
    "opportunityInterests": ["Remote Jobs", "Tech Opportunities", "Scholarships"],
    "careerInterests": ["Software Engineering", "AI / ML", "Cybersecurity"],
    "hasCv": true,
    "cvUrl": "https://storage.toh.tiri.io/cvs/tariq-bello-ml.pdf",
    "linkedInUrl": "https://linkedin.com/in/tariq-bello-ai",
    "portfolioUrl": "https://github.com/tariq-ai-systems",
    "hasInternshipExperience": true,
    "hasLeadershipExperience": true,
    "hasVolunteerExperience": false,
    "communicationConfidence": 8,
    "canPayPreparation": true,
    "preferFreeOnly": false,
    "interestedInFastTrack": true,
    "whyInterested": "Seeking international remote distributed systems roles or Fulbright fellowship in Large Language Model optimization.",
    "longTermGoals": "Lead edge-computing and multilingual NLP research for low-resource African languages.",
    "weeklyCommitmentHours": 20,
    "status": "In Preparation",
    "scores": {
      "cvQuality": 8,
      "communication": 8,
      "linkedInPresence": 8,
      "experience": 8,
      "portfolio": 9,
      "professionalism": 8,
      "responsiveness": 9
    }
  },
  {
    "fullName": "Blessing Amarachi Nnamdi",
    "gender": "Female",
    "ageRange": "18-21",
    "phoneNumber": "+234 802 889 4411",
    "whatsappNumber": "+234 802 889 4411",
    "email": "blessing.nnamdi@futo.edu.ng",
    "state": "Imo",
    "country": "Nigeria",
    "schoolName": "Federal University of Technology, Owerri (FUTO)",
    "courseDepartment": "Materials & Metallurgical Engineering",
    "currentLevel": "300L",
    "graduationYear": "2027",
    "cgpaRange": "4.45 / 5.0 (Second Class Upper)",
    "opportunityInterests": ["Internships", "Scholarships", "Research Opportunities"],
    "careerInterests": ["Engineering", "Research", "Product Design"],
    "hasCv": true,
    "cvUrl": "https://storage.toh.tiri.io/cvs/blessing-nnamdi.pdf",
    "linkedInUrl": "https://linkedin.com/in/blessing-nnamdi-eng",
    "portfolioUrl": "",
    "hasInternshipExperience": false,
    "hasLeadershipExperience": true,
    "hasVolunteerExperience": true,
    "communicationConfidence": 7,
    "canPayPreparation": false,
    "preferFreeOnly": true,
    "interestedInFastTrack": false,
    "whyInterested": "Seeking industrial research attachments with renewable energy materials labs.",
    "longTermGoals": "Develop sustainable solar cell composites from localized silica and mineral deposits.",
    "weeklyCommitmentHours": 10,
    "status": "Needs Preparation",
    "scores": {
      "cvQuality": 6,
      "communication": 7,
      "linkedInPresence": 5,
      "experience": 4,
      "portfolio": 3,
      "professionalism": 7,
      "responsiveness": 8
    }
  }
];

export const JsonStudentImporter: React.FC<JsonStudentImporterProps> = ({
  onImportSuccess,
  onNavigateToCrm,
  onNavigateToAnalytics
}) => {
  const [rawJson, setRawJson] = useState<string>('');
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsedStudents, setParsedStudents] = useState<StudentRecord[]>([]);
  const [importedCount, setImportedCount] = useState<number | null>(null);
  const [copiedTemplate, setCopiedTemplate] = useState<boolean>(false);

  // Helper to normalize and compute missing attributes
  const normalizeStudent = (item: any, index: number): StudentRecord => {
    const fallbackId = `TOH-IMP-${Date.now().toString().slice(-4)}${index + 1}`;
    const id = item.id || fallbackId;
    const fullName = item.fullName || item.name || `Imported Candidate ${index + 1}`;
    
    // Scores
    const scores: ScoreDimensions = {
      cvQuality: item.scores?.cvQuality ?? (item.hasCv ? 7 : 3),
      communication: item.scores?.communication ?? item.communicationConfidence ?? 7,
      linkedInPresence: item.scores?.linkedInPresence ?? (item.linkedInUrl ? 7 : 4),
      experience: item.scores?.experience ?? (item.hasInternshipExperience ? 7 : 4),
      portfolio: item.scores?.portfolio ?? (item.portfolioUrl ? 7 : 3),
      professionalism: item.scores?.professionalism ?? 7,
      responsiveness: item.scores?.responsiveness ?? 8
    };

    const totalScore = item.totalScore ?? Object.values(scores).reduce((a, b) => a + b, 0);

    let tier: ReadinessTierCode = 'T1';
    let assignedTrack: PreparationTrack = 'Foundation';

    if (totalScore >= 61) {
      tier = 'T5';
      assignedTrack = 'Advanced';
    } else if (totalScore >= 51) {
      tier = 'T4';
      assignedTrack = 'Intermediate';
    } else if (totalScore >= 36) {
      tier = 'T3';
      assignedTrack = 'Intermediate';
    } else if (totalScore >= 21) {
      tier = 'T2';
      assignedTrack = 'Foundation';
    }

    const assignedStaff = item.assignedStaff || (
      tier === 'T5' || tier === 'T4' 
        ? 'Adepegba Oyindamola (Executive Director)' 
        : 'Sarah Jenkins (Transformation Lead)'
    );

    return {
      id,
      fullName,
      gender: item.gender || 'Prefer not to say',
      ageRange: item.ageRange || '22-25',
      phoneNumber: item.phoneNumber || '+234 800 000 0000',
      whatsappNumber: item.whatsappNumber || item.phoneNumber || '+234 800 000 0000',
      email: item.email || `candidate_${index + 1}@opportunity.tiri.io`,
      state: item.state || 'Lagos',
      country: item.country || 'Nigeria',
      schoolName: item.schoolName || item.university || 'Federal University',
      courseDepartment: item.courseDepartment || item.major || 'Computer Science / Engineering',
      currentLevel: item.currentLevel || '400L',
      graduationYear: item.graduationYear || '2026',
      cgpaRange: item.cgpaRange || '4.50 - 5.0 (First Class)',
      opportunityInterests: item.opportunityInterests || ['Scholarships', 'Tech Opportunities'],
      careerInterests: item.careerInterests || ['Software Engineering', 'AI / ML'],
      hasCv: item.hasCv ?? true,
      cvUrl: item.cvUrl || '',
      linkedInUrl: item.linkedInUrl || '',
      portfolioUrl: item.portfolioUrl || '',
      hasInternshipExperience: item.hasInternshipExperience ?? true,
      hasLeadershipExperience: item.hasLeadershipExperience ?? false,
      hasVolunteerExperience: item.hasVolunteerExperience ?? true,
      communicationConfidence: item.communicationConfidence ?? 8,
      canPayPreparation: item.canPayPreparation ?? true,
      preferFreeOnly: item.preferFreeOnly ?? false,
      interestedInFastTrack: item.interestedInFastTrack ?? true,
      whyInterested: item.whyInterested || 'Applied for international scholarship and technical advancement through TIRI.',
      longTermGoals: item.longTermGoals || 'Lead technology and engineering transformation across Africa.',
      weeklyCommitmentHours: item.weeklyCommitmentHours || 15,
      status: item.status || 'New Lead',
      scores,
      totalScore,
      tier: item.tier || tier,
      assignedStaff,
      assignedTrack: item.assignedTrack || assignedTrack,
      servicesUsed: item.servicesUsed || ['Bulk System Onboarding'],
      activeServices: item.activeServices || [],
      opportunitiesApplied: item.opportunitiesApplied || [],
      operationalNotes: item.operationalNotes || `Batch imported via JSON Onboarding on ${new Date().toISOString().split('T')[0]}. Diagnostic Score: ${totalScore}/70 (${tier}).`,
      createdAt: item.createdAt || new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      avatarUrl: item.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}&backgroundColor=0284c7`,
      keySkills: item.keySkills || (item.careerInterests || ['Engineering']).slice(0, 3),
      sopExcerpt: item.sopExcerpt || item.whyInterested || 'Aspiring global scholar and technical leader.'
    };
  };

  const handleParseJson = (text: string) => {
    setRawJson(text);
    setImportedCount(null);

    if (!text.trim()) {
      setParsedStudents([]);
      setParseError(null);
      return;
    }

    try {
      const parsed = JSON.parse(text);
      const studentArray = Array.isArray(parsed) ? parsed : [parsed];

      if (studentArray.length === 0) {
        setParseError('JSON array contains 0 student objects.');
        setParsedStudents([]);
        return;
      }

      // Check if items have at least minimal identity
      const normalized = studentArray.map((item, idx) => normalizeStudent(item, idx));
      setParsedStudents(normalized);
      setParseError(null);
    } catch (err: any) {
      setParseError(`JSON Syntax Error: ${err.message}`);
      setParsedStudents([]);
    }
  };

  const handleLoadSample = () => {
    const sampleStr = JSON.stringify(SAMPLE_JSON_BATCH, null, 2);
    handleParseJson(sampleStr);
  };

  const handleCopySchema = () => {
    const sampleStr = JSON.stringify(SAMPLE_JSON_BATCH, null, 2);
    navigator.clipboard.writeText(sampleStr);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 2500);
  };

  const handleExecuteImport = () => {
    if (parsedStudents.length === 0) return;
    onImportSuccess(parsedStudents);
    setImportedCount(parsedStudents.length);
    setParsedStudents([]);
    setRawJson('');
  };

  return (
    <div id="toh-json-student-importer" className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:p-8 space-y-6">
      
      {/* Title & Context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-indigo-500 text-white text-[10px] font-black uppercase tracking-wider">
              BATCH ONBOARDING
            </span>
            <h3 className="text-lg font-bold text-slate-900">
              Bulk Student Intake via JSON
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Paste structured student records from university portal exports, scholarship databases, or cohort spreadsheets to onboard records in one click.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopySchema}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5"
            title="Copy schema JSON template"
          >
            {copiedTemplate ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copiedTemplate ? 'Copied Template!' : 'Copy Schema'}</span>
          </button>

          <button
            type="button"
            id="btn-load-sample-json"
            onClick={handleLoadSample}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Load 3-Candidate Batch</span>
          </button>
        </div>
      </div>

      {/* JSON Input Area */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
          <label htmlFor="json-import-textarea" className="flex items-center gap-1.5">
            <Code className="w-4 h-4 text-slate-500" />
            <span>Raw JSON Input (Object or Array of Objects)</span>
          </label>
          {rawJson && (
            <button
              onClick={() => handleParseJson('')}
              className="text-slate-400 hover:text-rose-600 flex items-center gap-1 font-medium transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        <div className="relative">
          <textarea
            id="json-import-textarea"
            rows={8}
            value={rawJson}
            onChange={(e) => handleParseJson(e.target.value)}
            placeholder={`Paste JSON here...\n[\n  {\n    "fullName": "Candidate Name",\n    "email": "student@university.edu.ng",\n    "schoolName": "University of Lagos",\n    "courseDepartment": "Computer Science",\n    "totalScore": 62,\n    "tier": "T5"\n  }\n]`}
            className="w-full p-4 rounded-xl border border-slate-200 bg-slate-950 text-sky-300 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 leading-relaxed custom-scrollbar"
          />
        </div>
      </div>

      {/* Syntax Error Alert */}
      {parseError && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <strong className="block font-bold">Invalid JSON Payload</strong>
            <span className="font-mono text-[11px]">{parseError}</span>
          </div>
        </div>
      )}

      {/* Successfully Imported Banner */}
      {importedCount !== null && (
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <h4 className="font-extrabold text-sm">
              Batch Onboarding Complete: {importedCount} Student Records Added!
            </h4>
          </div>
          <p className="text-xs text-emerald-800">
            All records have been registered with automated 70-point diagnostic evaluations, readiness tiers (T1–T5), and operational track allocations.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {onNavigateToCrm && (
              <button
                onClick={onNavigateToCrm}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
              >
                <span>Open Student CRM</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {onNavigateToAnalytics && (
              <button
                onClick={onNavigateToAnalytics}
                className="px-3.5 py-1.5 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-900 text-xs font-bold transition-all"
              >
                <span>View Analytics Impact</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Parsed Students Live Preview */}
      {parsedStudents.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <h4 className="font-bold text-xs text-slate-800">
                Ready to Import: {parsedStudents.length} Validated Candidate{parsedStudents.length > 1 ? 's' : ''}
              </h4>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">Diagnostic scores computed automatically</span>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto max-h-60">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100/80 text-slate-700 font-bold border-b border-slate-200 sticky top-0">
                  <tr>
                    <th className="py-2.5 px-3">Candidate</th>
                    <th className="py-2.5 px-3">Institution & Dept</th>
                    <th className="py-2.5 px-3">Readiness & Score</th>
                    <th className="py-2.5 px-3">Lifecycle Status</th>
                    <th className="py-2.5 px-3">Track</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {parsedStudents.map((s, idx) => {
                    const tierInfo = READINESS_TIERS[s.tier];
                    return (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-semibold text-slate-900">
                          <div>{s.fullName}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{s.email}</div>
                        </td>
                        <td className="py-2.5 px-3 text-slate-600">
                          <div>{s.schoolName}</div>
                          <div className="text-[10px] text-slate-400">{s.courseDepartment}</div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-1.5">
                            <span className={`px-1.5 py-0.2 rounded font-black text-[10px] ${tierInfo.badgeColor}`}>
                              {s.tier}
                            </span>
                            <span className="font-mono font-bold text-slate-900">{s.totalScore}/70</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                            {s.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 font-medium">
                          {s.assignedTrack}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Execute Button */}
          <div className="pt-3 flex justify-end">
            <button
              type="button"
              id="btn-confirm-json-import"
              onClick={handleExecuteImport}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs shadow-md shadow-sky-600/25 flex items-center gap-2 transition-all active:scale-98"
            >
              <Upload className="w-4 h-4" />
              <span>Confirm & Onboard {parsedStudents.length} Students to CRM</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
