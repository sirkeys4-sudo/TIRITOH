import { GoogleGenAI } from '@google/genai';
import { ScoreDimensions, ReadinessTierCode, PreparationTrack } from '../types/toh';

// Initialize GoogleGenAI SDK with required headers
function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Resilient helper to execute generation with automatic retry and model fallback
async function generateContentWithRetryAndFallback(
  ai: GoogleGenAI,
  params: {
    contents: any;
    config?: any;
    primaryModel?: string;
    fallbackModel?: string;
  }
): Promise<string> {
  const primaryModel = params.primaryModel || 'gemini-3.7-flash';
  const fallbackModel = params.fallbackModel || 'gemini-3.1-flash-lite';

  // Helper for single attempt with delay
  const attemptCall = async (model: string): Promise<string> => {
    const response = await ai.models.generateContent({
      model,
      contents: params.contents,
      config: params.config,
    });
    return response.text || '';
  };

  // Try primary model first
  try {
    return await attemptCall(primaryModel);
  } catch (primaryErr: any) {
    console.warn(`Primary Gemini model (${primaryModel}) encountered an issue: ${primaryErr?.message || primaryErr}. Attempting fallback to ${fallbackModel}...`);
    
    // Quick delay before fallback to let transient demand spike ease
    await new Promise(resolve => setTimeout(resolve, 600));

    try {
      return await attemptCall(fallbackModel);
    } catch (fallbackErr: any) {
      console.warn(`Fallback Gemini model (${fallbackModel}) also encountered an issue: ${fallbackErr?.message || fallbackErr}.`);
      throw fallbackErr;
    }
  }
}

export interface ReadinessEvaluationResult {
  scores: ScoreDimensions;
  totalScore: number;
  tier: ReadinessTierCode;
  tierName: string;
  recommendedTrack: PreparationTrack;
  strengths: string[];
  weaknesses: string[];
  operationalAssessment: string;
  recommendedServices: string[];
  opportunityFitRecommendation: string;
}

export async function handleEvaluateReadiness(studentData: any): Promise<ReadinessEvaluationResult> {
  const ai = getGenAIClient();

  // Baseline algorithmic evaluation calculation
  const baseScores: ScoreDimensions = {
    cvQuality: studentData.hasCv ? (studentData.cgpaRange?.includes('First Class') || studentData.cgpaRange?.includes('4.') ? 8 : 6) : 2,
    communication: Math.min(10, Math.max(1, studentData.communicationConfidence || 6)),
    linkedInPresence: studentData.linkedInUrl && studentData.linkedInUrl.length > 10 ? 7 : 3,
    experience: (studentData.hasInternshipExperience ? 4 : 0) + (studentData.hasLeadershipExperience ? 3 : 0) + (studentData.hasVolunteerExperience ? 2 : 0) + 1,
    portfolio: studentData.portfolioUrl && studentData.portfolioUrl.length > 5 ? 8 : 3,
    professionalism: (studentData.whyInterested?.length > 50 ? 4 : 2) + (studentData.weeklyCommitmentHours >= 12 ? 4 : 2),
    responsiveness: 8,
  };

  const calculateTotal = (s: ScoreDimensions) => 
    s.cvQuality + s.communication + s.linkedInPresence + s.experience + s.portfolio + s.professionalism + s.responsiveness;

  const getTier = (total: number): { tier: ReadinessTierCode; name: string; track: PreparationTrack } => {
    if (total >= 61) return { tier: 'T5', name: 'Elite Candidate', track: 'Advanced' };
    if (total >= 51) return { tier: 'T4', name: 'Competitive', track: 'Intermediate' };
    if (total >= 36) return { tier: 'T3', name: 'Application-Ready', track: 'Intermediate' };
    if (total >= 21) return { tier: 'T2', name: 'Developing', track: 'Foundation' };
    return { tier: 'T1', name: 'Unprepared', track: 'Foundation' };
  };

  if (!ai) {
    const total = calculateTotal(baseScores);
    const tierInfo = getTier(total);
    return {
      scores: baseScores,
      totalScore: total,
      tier: tierInfo.tier,
      tierName: tierInfo.name,
      recommendedTrack: tierInfo.track,
      strengths: ['Clear long-term vision', 'High commitment hours', 'Solid academic standing'],
      weaknesses: ['Requires ATS CV realignment', 'LinkedIn narrative needs quantitative proof', 'Portfolio lacks case study impact metrics'],
      operationalAssessment: `Candidate scored ${total}/70 placed in Tier ${tierInfo.tier} (${tierInfo.name}). Recommended for internal upgrade via ${tierInfo.track} Track.`,
      recommendedServices: ['CV Optimisation & ATS Alignment', 'LinkedIn Brand & Headline Engineering', 'Statement of Purpose Master Drafting'],
      opportunityFitRecommendation: 'Prioritize internal preparation before submitting to top-tier global partners.'
    };
  }

  try {
    const prompt = `You are the Lead Qualification Director at TIRI Opportunity Hub (TOH).
Evaluate this student candidate across the 7 TOH Readiness Dimensions (Max 10 points each, Total /70):
1. CV Quality (/10)
2. Communication (/10)
3. LinkedIn Presence (/10)
4. Experience (/10)
5. Portfolio (/10)
6. Professionalism (/10)
7. Responsiveness (/10)

Tiers:
- T1 (0-20): Unprepared
- T2 (21-35): Developing
- T3 (36-50): Application-Ready
- T4 (51-60): Competitive
- T5 (61-70): Elite Candidate

Tracks: Foundation (T1-T2), Intermediate (T3-T4), Advanced (T5)

Student Intake Data:
${JSON.stringify(studentData, null, 2)}

Respond with STRICT JSON format matching:
{
  "scores": {
    "cvQuality": number (1-10),
    "communication": number (1-10),
    "linkedInPresence": number (1-10),
    "experience": number (1-10),
    "portfolio": number (1-10),
    "professionalism": number (1-10),
    "responsiveness": number (1-10)
  },
  "strengths": ["string", "string", "string"],
  "weaknesses": ["string", "string", "string"],
  "operationalAssessment": "Executive summary of readiness and strategic positioning",
  "recommendedServices": ["string", "string", "string"],
  "opportunityFitRecommendation": "Specific match guidance for scholarships, internships, or remote programs"
}`;

    const textOutput = await generateContentWithRetryAndFallback(ai, {
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.2,
      },
    });

    const parsed = JSON.parse(textOutput || '{}');
    const scores: ScoreDimensions = {
      cvQuality: Math.min(10, Math.max(1, Number(parsed.scores?.cvQuality) || baseScores.cvQuality)),
      communication: Math.min(10, Math.max(1, Number(parsed.scores?.communication) || baseScores.communication)),
      linkedInPresence: Math.min(10, Math.max(1, Number(parsed.scores?.linkedInPresence) || baseScores.linkedInPresence)),
      experience: Math.min(10, Math.max(1, Number(parsed.scores?.experience) || baseScores.experience)),
      portfolio: Math.min(10, Math.max(1, Number(parsed.scores?.portfolio) || baseScores.portfolio)),
      professionalism: Math.min(10, Math.max(1, Number(parsed.scores?.professionalism) || baseScores.professionalism)),
      responsiveness: Math.min(10, Math.max(1, Number(parsed.scores?.responsiveness) || baseScores.responsiveness)),
    };

    const totalScore = calculateTotal(scores);
    const tierInfo = getTier(totalScore);

    return {
      scores,
      totalScore,
      tier: tierInfo.tier,
      tierName: tierInfo.name,
      recommendedTrack: tierInfo.track,
      strengths: parsed.strengths || ['Clear intent', 'Solid academic velocity'],
      weaknesses: parsed.weaknesses || ['Needs portfolio documentation', 'ATS optimization required'],
      operationalAssessment: parsed.operationalAssessment || `Evaluated at ${totalScore}/70 points. Assigned to ${tierInfo.tier}.`,
      recommendedServices: parsed.recommendedServices || ['CV Optimisation', 'LinkedIn Optimisation'],
      opportunityFitRecommendation: parsed.opportunityFitRecommendation || 'Prepare candidate for targeted partner matching.'
    };
  } catch (error) {
    console.error('Gemini Readiness Evaluation Error:', error);
    const total = calculateTotal(baseScores);
    const tierInfo = getTier(total);
    return {
      scores: baseScores,
      totalScore: total,
      tier: tierInfo.tier,
      tierName: tierInfo.name,
      recommendedTrack: tierInfo.track,
      strengths: ['Identified academic focus', 'Verified commitment'],
      weaknesses: ['Formal portfolio audit pending', 'Resume ATS restructuring needed'],
      operationalAssessment: `Automated assessment calculated: ${total}/70 (${tierInfo.name}).`,
      recommendedServices: ['CV Optimisation & ATS Alignment', 'Portfolio & Project Proof'],
      opportunityFitRecommendation: 'Deliver internal preparation workflow.'
    };
  }
}

export async function handleGeneratePartnerPacket(student: any, opportunity: any): Promise<any> {
  const ai = getGenAIClient();

  if (!ai) {
    return {
      profileSummary: `${student.fullName} is an exceptionally prepared ${student.currentLevel} student from ${student.schoolName} majoring in ${student.courseDepartment}. Demonstrated readiness score of ${student.totalScore}/70 (Tier ${student.tier}).`,
      opportunityFitReasoning: `Candidate's academic background and demonstrable projects directly match the criteria for ${opportunity.partnerName}.`,
      sopText: `To the Selection Committee at ${opportunity.partnerName},\n\nI am writing to formally submit my candidacy for the ${opportunity.roleOrProgram}. Through rigorous technical foundations in ${student.courseDepartment} and hands-on project implementations, I have consistently pursued academic rigor and tangible social impact...\n\nSincerely,\n${student.fullName}`,
      relevantSkills: student.keySkills || ['Problem Solving', 'Data Analysis', 'Technical Communication', 'Project Execution'],
      scoreBreakdownNotes: `Scored ${student.totalScore}/70. High evaluation in technical portfolio, communication clarity, and academic consistency.`
    };
  }

  try {
    const prompt = `Generate a structured, high-leverage Partner Submission Packet for:
Student: ${JSON.stringify(student, null, 2)}
Target Opportunity: ${JSON.stringify(opportunity, null, 2)}

Requirements:
1. Executive Profile Summary (2-3 concise, high-impact sentences highlighting metrics, GPA, readiness score, and unique strengths).
2. Opportunity Fit Reasoning (Clear strategic explanation of why this specific student will excel in this exact program).
3. Formal Statement of Purpose / Cover Essay (250-350 words following TIRI 5-pillar structure: Hook, Academic Rigor, Practical Proof, Target Program Alignment, Long-Term Vision).
4. List of 5-6 core validated skills.
5. Score breakdown notes.

Output strictly JSON:
{
  "profileSummary": "string",
  "opportunityFitReasoning": "string",
  "sopText": "string",
  "relevantSkills": ["string"],
  "scoreBreakdownNotes": "string"
}`;

    const textOutput = await generateContentWithRetryAndFallback(ai, {
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.4,
      },
    });

    return JSON.parse(textOutput || '{}');
  } catch (error) {
    console.error('Partner Packet Generation Error:', error);
    return {
      profileSummary: `${student.fullName} (${student.schoolName}, ${student.courseDepartment}) — Readiness Tier ${student.tier} (${student.totalScore}/70).`,
      opportunityFitReasoning: `Proven technical alignment with ${opportunity.partnerName}.`,
      sopText: `Statement of Purpose for ${student.fullName} targeting ${opportunity.roleOrProgram}.`,
      relevantSkills: ['Technical Execution', 'Research Methodology', 'Analytical Problem Solving'],
      scoreBreakdownNotes: `Certified Tier ${student.tier} by TIRI Opportunity Hub.`
    };
  }
}

export async function handleChatMessage(message: string, history: Array<{ sender?: string; role?: string; text?: string; parts?: any[] }>, context?: string): Promise<string> {
  const ai = getGenAIClient();
  
  const systemInstruction = `You are the Strategic Operations AI & Academic Advisor for TIRI Opportunity Hub (TOH) — Student Advancement Infrastructure System (Version 1-2026).
Core Philosophy: "Build the engine before the vehicle body. Data matters. Workflows matter. Scoring matters. Systems matter. Tracking matters. Proof matters. This is what creates defensibility and scale."

You have expert mastery of the 6 TOH Systems:
1. System 01: TOH Intake Form (Front door intelligence gathering)
2. System 02: 70-Point Readiness Scoring System (7 dimensions: CV, Communication, LinkedIn, Experience, Portfolio, Professionalism, Responsiveness; 5 Tiers: T1 Unprepared to T5 Elite)
3. System 03: Internal Preparation Workflow (Foundation, Intermediate, Advanced)
4. System 04: Student CRM (Lifecycle tracking from New Lead to Alumni)
5. System 05: Partner Submission Workflow (Structured candidate packets to build partner leverage)
6. System 06: Success Documentation System (Compounding growth loop & proof asset vault)

Answer questions crisply, strategically, and with authoritative operational intelligence. Help users navigate the systems, optimize student profiles, evaluate readiness scores, and draft high-conversion partner submissions.
${context ? `Active Context: ${context}` : ''}`;

  if (!ai) {
    return getOfflineTohResponse(message);
  }

  try {
    const formattedHistory = (history || []).map(h => {
      const role = h.sender === 'user' || h.role === 'user' ? 'Operator/Student' : 'TOH Strategist';
      const text = h.text || (Array.isArray(h.parts) ? h.parts.map(p => p.text).join('') : '');
      return `${role}: ${text}`;
    }).filter(line => line.length > 0).join('\n');

    const prompt = formattedHistory 
      ? `${formattedHistory}\nOperator/Student: ${message}\nTOH Strategist:`
      : `Operator/Student: ${message}\nTOH Strategist:`;

    const textOutput = await generateContentWithRetryAndFallback(ai, {
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.6,
      },
    });

    return textOutput || 'TIRI Opportunity Hub operational systems are fully active. How can I assist your pipeline today?';
  } catch (error) {
    console.error('Gemini Chat Error:', error);
    return getOfflineTohResponse(message);
  }
}

function getOfflineTohResponse(query: string): string {
  const q = query.toLowerCase();
  if (q.includes('scoring') || q.includes('70') || q.includes('tier') || q.includes('point')) {
    return `**TIRI 70-Point Readiness Scoring System Overview**:
The system scores candidates across 7 distinct dimensions (Max 10 each):
1. **CV Quality** (/10): Presence, structure, professionalism, ATS metrics
2. **Communication** (/10): Written clarity, articulation, language confidence
3. **LinkedIn Presence** (/10): Completeness, headline proof, recommendations
4. **Experience** (/10): Internships, leadership, research, and extracurriculars
5. **Portfolio** (/10): Demonstrable projects, code repos, case studies
6. **Professionalism** (/10): Presentation quality, seriousness, punctuality
7. **Responsiveness** (/10): Response latency and active engagement

**5 Readiness Tiers**:
- **T1 (0–20)**: *Unprepared* → Routed to Foundation Track
- **T2 (21–35)**: *Developing* → Core CV & LinkedIn optimization
- **T3 (36–50)**: *Application-Ready* → Regional & standard opportunity matching
- **T4 (51–60)**: *Competitive* → Global internships & competitive grants
- **T5 (61–70)**: *Elite Candidate* → Direct tier-1 partner packets (Rhodes, Oxford, Erasmus, Techstars)`;
  }

  if (q.includes('crm') || q.includes('status') || q.includes('lifecycle')) {
    return `**Student CRM Lifecycle Pipeline (8 Stages)**:
1. **New Lead**: Intake received, awaiting assessment
2. **Under Review**: Diagnostic scoring in progress
3. **Needs Preparation**: Below threshold (T1/T2), needs core boot-camp
4. **In Preparation**: Actively undergoing Foundation/Intermediate/Advanced coaching
5. **Qualified**: Profile upgraded to T3+, ready for target opportunities
6. **Submitted**: Structured candidate packet dispatched to partner
7. **Successful**: Offer extended or scholarship granted
8. **Alumni**: Completed; documented in Success Proof Database`;
  }

  return `Welcome to **TIRI Opportunity Hub (TOH)** — Student Advancement Infrastructure System.
"Build the engine before the vehicle body."

How can I help you today?
- **Assess an Intake Candidate** across the 70-point readiness diagnostic
- **Route a Student** into Foundation, Intermediate, or Advanced preparation
- **Generate a Zero-Chaos Partner Submission Packet**
- **Document a Success Asset** for the Compounding Growth Loop`;
}

