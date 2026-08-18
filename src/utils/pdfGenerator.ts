import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { StudentRecord, READINESS_TIERS } from '../types/toh';

export function generateStudentIntakePdf(student: StudentRecord) {
  const doc = new jsPDF();
  const tierInfo = READINESS_TIERS[student.tier];

  // Header Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, 210, 32, 'F');

  // Brand Name & Subtitle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('THE INTERNATIONAL READINESS INITIATIVE (TIRI)', 14, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text('Official Candidate Intake & 70-Point Diagnostic Evaluation Dossier', 14, 23);

  // Status & Date on top right
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(56, 189, 248); // sky-400
  doc.text(`CANDIDATE DOSSIER • ${student.id}`, 200, 14, { align: 'right' });
  
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(203, 213, 225);
  doc.text(`Generated: ${new Date().toISOString().split('T')[0]}`, 200, 22, { align: 'right' });

  let currentY = 40;

  // Candidate Overview Card Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, currentY, 182, 18, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text(student.fullName, 18, currentY + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(`${student.schoolName} | ${student.courseDepartment} (${student.currentLevel})`, 18, currentY + 13);

  // Tier Badge Right
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(2, 132, 199);
  doc.text(`Tier ${student.tier}: ${student.totalScore}/70 PTS`, 190, currentY + 8, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`Status: ${student.status} | Lead: ${student.assignedStaff.split('(')[0]}`, 190, currentY + 13, { align: 'right' });

  currentY += 25;

  // 1. Identity & Academic Standing Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('1. Candidate Identity & Academic Standing', 14, currentY);

  autoTable(doc, {
    startY: currentY + 3,
    theme: 'grid',
    headStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42], fontStyle: 'bold', fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5, textColor: [51, 65, 85], cellPadding: 2.2 },
    body: [
      [
        { content: 'Full Name:', styles: { fontStyle: 'bold' } }, student.fullName,
        { content: 'Candidate ID:', styles: { fontStyle: 'bold' } }, student.id
      ],
      [
        { content: 'Email Address:', styles: { fontStyle: 'bold' } }, student.email,
        { content: 'Phone / WhatsApp:', styles: { fontStyle: 'bold' } }, `${student.phoneNumber} / ${student.whatsappNumber}`
      ],
      [
        { content: 'Institution:', styles: { fontStyle: 'bold' } }, student.schoolName,
        { content: 'Course / Dept:', styles: { fontStyle: 'bold' } }, student.courseDepartment
      ],
      [
        { content: 'Academic Level:', styles: { fontStyle: 'bold' } }, `${student.currentLevel} (Class of ${student.graduationYear})`,
        { content: 'CGPA Bracket:', styles: { fontStyle: 'bold' } }, student.cgpaRange || 'Undisclosed / In Progress'
      ],
      [
        { content: 'Location:', styles: { fontStyle: 'bold' } }, `${student.state}, ${student.country}`,
        { content: 'Weekly Commitment:', styles: { fontStyle: 'bold' } }, `${student.weeklyCommitmentHours} Hours/Week`
      ]
    ],
    margin: { left: 14, right: 14 }
  });

  // 2. 70-Point Readiness Diagnostic Breakdown
  // @ts-ignore
  currentY = (doc as any).lastAutoTable.finalY + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('2. 70-Point Diagnostic Competency Matrix', 14, currentY);

  const scoreRows = [
    ['CV & Resume Quality', `${student.scores.cvQuality} / 10`, student.scores.cvQuality >= 8 ? 'Strong (ATS Aligned)' : student.scores.cvQuality >= 5 ? 'Moderate (Needs Polish)' : 'Critical Deficit'],
    ['Communication & Articulation', `${student.scores.communication} / 10`, student.scores.communication >= 8 ? 'High Verbal/Written Precision' : student.scores.communication >= 5 ? 'Functional' : 'Requires Intervention'],
    ['LinkedIn & Digital Footprint', `${student.scores.linkedInPresence} / 10`, student.scores.linkedInPresence >= 8 ? 'Executive & Optimized' : student.scores.linkedInPresence >= 5 ? 'Basic Profile' : 'Unoptimized / Missing'],
    ['Technical & Internship Experience', `${student.scores.experience} / 10`, student.scores.experience >= 8 ? 'Industry/Research Proven' : student.scores.experience >= 5 ? 'Foundational Projects' : 'Entry Level'],
    ['Portfolio / Work Proof', `${student.scores.portfolio} / 10`, student.scores.portfolio >= 8 ? 'Verified Repos & Case Studies' : student.scores.portfolio >= 5 ? 'Partial Assets' : 'Needs Development'],
    ['Professionalism & Demeanor', `${student.scores.professionalism} / 10`, student.scores.professionalism >= 8 ? 'Global Partner Ready' : 'Standard'],
    ['Punctuality & Responsiveness', `${student.scores.responsiveness} / 10`, student.scores.responsiveness >= 8 ? 'Immediate (< 4 hrs)' : 'Standard']
  ];

  autoTable(doc, {
    startY: currentY + 3,
    head: [['Competency Dimension', 'Score', 'Performance Benchmark']],
    theme: 'striped',
    headStyles: { fillColor: [2, 132, 199], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5, textColor: [30, 41, 59], cellPadding: 2 },
    body: scoreRows,
    foot: [['TOTAL EVALUATION', `${student.totalScore} / 70`, `Classification: Tier ${student.tier} (${tierInfo.name})`]],
    footStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 9 },
    margin: { left: 14, right: 14 }
  });

  // 3. Strategic Track Allocation & Opportunities
  // @ts-ignore
  currentY = (doc as any).lastAutoTable.finalY + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('3. Strategic Transformation & Alignment', 14, currentY);

  autoTable(doc, {
    startY: currentY + 3,
    theme: 'grid',
    headStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42], fontStyle: 'bold', fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5, textColor: [51, 65, 85], cellPadding: 2.2 },
    body: [
      [
        { content: 'Assigned Track:', styles: { fontStyle: 'bold' } }, `${student.assignedTrack} Track`,
        { content: 'Payment Profile:', styles: { fontStyle: 'bold' } }, student.canPayPreparation ? 'Paid Pathway Approved' : 'Free / Scholarship Pathway'
      ],
      [
        { content: 'Opportunity Interests:', styles: { fontStyle: 'bold' } }, student.opportunityInterests.join(', ') || 'General Hub Opportunities',
        { content: 'Career Disciplines:', styles: { fontStyle: 'bold' } }, student.careerInterests.join(', ') || 'Technology & Engineering'
      ],
      [
        { content: 'Key Verified Skills:', styles: { fontStyle: 'bold' } }, student.keySkills.join(', ') || 'N/A',
        { content: 'Fast-Track Intent:', styles: { fontStyle: 'bold' } }, student.interestedInFastTrack ? 'Yes (Priority Routing)' : 'Standard Pace'
      ],
      [
        { content: 'Operational Coach Notes:', styles: { fontStyle: 'bold' } }, 
        { content: student.operationalNotes || 'Standard intake completed with automated triage.', colSpan: 3 }
      ]
    ],
    margin: { left: 14, right: 14 }
  });

  // Footer Disclaimer & Authenticity Watermark
  // @ts-ignore
  currentY = (doc as any).lastAutoTable.finalY + 12;
  if (currentY > 265) {
    doc.addPage();
    currentY = 20;
  }

  doc.setDrawColor(203, 213, 225);
  doc.line(14, currentY, 196, currentY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text(
    'CONFIDENTIAL REPORT: This document contains proprietary assessment metrics generated by the TIRI Opportunity Hub. Unauthorized duplication or redistribution is strictly prohibited.',
    14,
    currentY + 5,
    { maxWidth: 182 }
  );

  doc.text(
    'Verified by TIRI Admissions Council • https://toh.tiri.io • Direct verification: verify@tiri.io',
    14,
    currentY + 11
  );

  // Save the PDF
  const filename = `TIRI_Candidate_Dossier_${student.id}_${student.fullName.replace(/\s+/g, '_')}.pdf`;
  doc.save(filename);
}
