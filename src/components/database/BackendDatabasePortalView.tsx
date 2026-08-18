import React, { useState } from 'react';
import { 
  StudentRecord, 
  PartnerOpportunity, 
  CandidateSubmissionPacket, 
  SuccessProofRecord, 
  InternalOpportunityUpload,
  MonetizationServiceItem,
  READINESS_TIERS
} from '../../types/toh';
import { 
  Database, 
  Download, 
  Upload, 
  Code, 
  Globe2, 
  Server, 
  Layers, 
  Search, 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  Terminal, 
  FileSpreadsheet, 
  FileCode, 
  RefreshCw, 
  Send, 
  ShieldCheck,
  Zap,
  Key,
  Sparkles,
  ChevronRight,
  Eye,
  Sliders,
  DollarSign
} from 'lucide-react';

interface BackendDatabasePortalViewProps {
  students: StudentRecord[];
  partners: PartnerOpportunity[];
  opportunities: InternalOpportunityUpload[];
  packets: CandidateSubmissionPacket[];
  proofs: SuccessProofRecord[];
  monetizationCatalog: MonetizationServiceItem[];
  onImportStudents?: (students: StudentRecord[]) => void;
  onOpenCopilot: (prompt?: string) => void;
}

export const BackendDatabasePortalView: React.FC<BackendDatabasePortalViewProps> = ({
  students,
  partners,
  opportunities,
  packets,
  proofs,
  monetizationCatalog,
  onImportStudents,
  onOpenCopilot,
}) => {
  const [activeTab, setActiveTab] = useState<'tables' | 'api-portal' | 'monetization' | 'embed-widgets'>('tables');
  const [selectedTable, setSelectedTable] = useState<'students' | 'partners' | 'opportunities' | 'packets' | 'proofs' | 'pricing'>('students');
  const [tableSearch, setTableSearch] = useState('');
  const [selectedRecordJson, setSelectedRecordJson] = useState<any>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [testWebhookPayload, setTestWebhookPayload] = useState<string>('{\n  "event": "candidate.dispatched",\n  "studentId": "TOH-2026-001",\n  "tier": "T5",\n  "partner": "University of Oxford"\n}');
  const [webhookSentSuccess, setWebhookSentSuccess] = useState(false);

  // Copy helper
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Export full JSON Database snapshot
  const handleExportFullJson = () => {
    const fullDatabaseDump = {
      schemaVersion: '2026.1.0',
      exportedAt: new Date().toISOString(),
      institution: 'TIRI Opportunity Hub (TOH)',
      tables: {
        students,
        partnerOpportunities: partners,
        internalOpportunities: opportunities,
        candidateSubmissionPackets: packets,
        successProofRecords: proofs,
        monetizationCatalog
      }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullDatabaseDump, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `toh-database-snapshot-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Export CSV of currently active table or dedicated Student List
  const handleExportStudentsCsv = () => {
    const headers = [
      'Student ID',
      'Full Name',
      'Gender',
      'Age Range',
      'Email',
      'Phone Number',
      'WhatsApp Number',
      'State',
      'Country',
      'School / University',
      'Course / Department',
      'Current Level',
      'Graduation Year',
      'CGPA Range',
      'Readiness Tier',
      'Total Score (out of 70)',
      'CV Quality Score (/10)',
      'Communication Score (/10)',
      'LinkedIn Score (/10)',
      'Experience Score (/10)',
      'Portfolio Score (/10)',
      'Professionalism Score (/10)',
      'Responsiveness Score (/10)',
      'Lifecycle Status',
      'Assigned Track',
      'Assigned Staff Lead',
      'Payment Capability',
      'Fast-Track Interested',
      'Opportunity Interests',
      'Career Interests',
      'Active Services Count',
      'Created Date'
    ];

    const rows = students.map(s => [
      s.id,
      `"${(s.fullName || '').replace(/"/g, '""')}"`,
      s.gender || 'N/A',
      s.ageRange || 'N/A',
      s.email || '',
      `"${s.phoneNumber || ''}"`,
      `"${s.whatsappNumber || ''}"`,
      `"${s.state || ''}"`,
      `"${s.country || ''}"`,
      `"${(s.schoolName || '').replace(/"/g, '""')}"`,
      `"${(s.courseDepartment || '').replace(/"/g, '""')}"`,
      s.currentLevel || '',
      s.graduationYear || '',
      `"${s.cgpaRange || ''}"`,
      s.tier,
      s.totalScore.toString(),
      (s.scores?.cvQuality || 0).toString(),
      (s.scores?.communication || 0).toString(),
      (s.scores?.linkedInPresence || 0).toString(),
      (s.scores?.experience || 0).toString(),
      (s.scores?.portfolio || 0).toString(),
      (s.scores?.professionalism || 0).toString(),
      (s.scores?.responsiveness || 0).toString(),
      s.status,
      s.assignedTrack,
      `"${(s.assignedStaff || '').replace(/"/g, '""')}"`,
      s.canPayPreparation ? 'Paid' : 'Free Pathway',
      s.interestedInFastTrack ? 'Yes' : 'No',
      `"${(s.opportunityInterests || []).join('; ')}"`,
      `"${(s.careerInterests || []).join('; ')}"`,
      (s.servicesUsed || []).length.toString(),
      s.createdAt || new Date().toISOString().split('T')[0]
    ]);

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + [headers.join(','), ...rows.map(e => e.join(','))].join('\r\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `TOH_Student_Registry_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // Export CSV of Partner Dataset
  const handleExportPartnersCsv = () => {
    const headers = [
      'Partner ID',
      'Partner Name',
      'Category',
      'Role / Program',
      'Location',
      'Minimum Tier Required',
      'Available Slots',
      'Active Candidates Count',
      'Deadline',
      'Packet Format',
      'Requirements'
    ];

    const rows = partners.map(p => [
      p.id,
      `"${(p.partnerName || '').replace(/"/g, '""')}"`,
      p.category,
      `"${(p.roleOrProgram || '').replace(/"/g, '""')}"`,
      `"${(p.location || '').replace(/"/g, '""')}"`,
      p.minTierRequired,
      p.slotsAvailable.toString(),
      p.activeCandidatesCount.toString(),
      p.deadline,
      `"${(p.packetFormat || '').replace(/"/g, '""')}"`,
      `"${(p.requirements || []).join('; ').replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + [headers.join(','), ...rows.map(e => e.join(','))].join('\r\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `TOH_Partner_Datasets_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // Export CSV of currently active table
  const handleExportTableCsv = () => {
    if (selectedTable === 'students') {
      handleExportStudentsCsv();
      return;
    }
    if (selectedTable === 'partners') {
      handleExportPartnersCsv();
      return;
    }

    let headers: string[] = [];
    let rows: string[][] = [];

    if (selectedTable === 'opportunities') {
      headers = ['ID', 'Title', 'Partner', 'Category', 'Min Tier', 'Reward', 'Deadline', 'Slots'];
      rows = opportunities.map(o => [
        o.id,
        `"${(o.title || '').replace(/"/g, '""')}"`,
        `"${(o.partnerName || '').replace(/"/g, '""')}"`,
        o.category,
        o.minTierRequired,
        `"${o.rewardValue}"`,
        o.deadline,
        o.slotsAvailable.toString()
      ]);
    } else if (selectedTable === 'pricing') {
      headers = ['ID', 'Service Name', 'Price NGN', 'Formatted Price', 'Track', 'Recommended For'];
      rows = monetizationCatalog.map(m => [
        m.id,
        `"${(m.name || '').replace(/"/g, '""')}"`,
        m.priceNgn.toString(),
        `"${m.priceFormatted}"`,
        m.track,
        `"${m.recommendedFor}"`
      ]);
    } else if (selectedTable === 'packets') {
      headers = ['ID', 'Student Name', 'Opportunity Name', 'Partner Name', 'Readiness Tier', 'Score', 'Status', 'Submission Date'];
      rows = packets.map(p => [
        p.id,
        `"${(p.studentName || '').replace(/"/g, '""')}"`,
        `"${(p.opportunityName || '').replace(/"/g, '""')}"`,
        `"${(p.partnerName || '').replace(/"/g, '""')}"`,
        p.readinessTier,
        p.readinessScore.toString(),
        p.status,
        p.submissionDate
      ]);
    } else {
      headers = ['ID', 'Student Name', 'Opportunity Won', 'Organization', 'Initial Tier', 'Final Tier', 'Verification Date'];
      rows = proofs.map(pr => [
        pr.id,
        `"${(pr.studentName || '').replace(/"/g, '""')}"`,
        `"${(pr.opportunityWon || '').replace(/"/g, '""')}"`,
        `"${(pr.organization || '').replace(/"/g, '""')}"`,
        pr.initialTier,
        pr.finalTier,
        pr.verificationDate
      ]);
    }

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + [headers.join(','), ...rows.map(e => e.join(','))].join('\r\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `TOH_${selectedTable}_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleTestWebhook = () => {
    setWebhookSentSuccess(true);
    setTimeout(() => setWebhookSentSuccess(false), 3000);
  };

  // Embed Widget HTML Code
  const embedIframeCode = `<div id="tiri-opportunity-hub-widget">\n  <iframe \n    src="https://tiri.io/portal/embed/toh-intake?partnerId=UNILAG-2026"\n    width="100%" \n    height="650px" \n    frameborder="0"\n    title="TIRI Opportunity Hub Student Advancement"\n  ></iframe>\n</div>`;

  const embedScriptCode = `<script \n  src="https://cdn.tiri.io/v1/toh-portal-displacement.js"\n  data-partner-key="TIRI_LIVE_KEY_8921f09"\n  data-container="#student-advancement-portal"\n></script>`;

  return (
    <div id="toh-database-portal-view" className="flex-1 overflow-y-auto bg-slate-50 p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 lg:p-8 border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-sky-500/15 to-transparent pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-indigo-500 text-white text-[10px] font-extrabold tracking-wider uppercase">
                  BACKEND & PORTAL DISPLACEMENT
                </span>
                <span className="text-xs text-slate-400 font-semibold">Structured Database Engine & Integration Hub</span>
              </div>
              <h2 className="text-2xl font-black text-white tracking-tight">
                Backend Database & Portal Displacement Integration Center
              </h2>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                Direct access to the underlying TOH data store, REST APIs, and portal displacement widgets. Deploy TIRI&apos;s student advancement engine directly into university portals, scholarship dashboards, and partner management systems.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                id="btn-export-student-list-csv"
                onClick={handleExportStudentsCsv}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/25 flex items-center gap-2 transition-all active:scale-98"
                title="Download full current student list as CSV"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-200" />
                <span>Export Student List (CSV)</span>
              </button>

              <button
                id="btn-export-partners-list-csv"
                onClick={handleExportPartnersCsv}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/25 flex items-center gap-2 transition-all active:scale-98"
                title="Download full partner dataset as formatted CSV"
              >
                <FileSpreadsheet className="w-4 h-4 text-indigo-200" />
                <span>Export Partners (CSV)</span>
              </button>

              <button
                id="btn-export-full-db-json"
                onClick={handleExportFullJson}
                className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow-md shadow-sky-500/25 flex items-center gap-2 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Export Full DB (JSON)</span>
              </button>

              <button
                id="btn-export-active-table-csv"
                onClick={handleExportTableCsv}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-2 transition-all"
              >
                <Download className="w-4 h-4 text-slate-400" />
                <span>Export {selectedTable} (CSV)</span>
              </button>
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('tables')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'tables' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Database Tables Explorer ({students.length + opportunities.length + packets.length + proofs.length} Records)</span>
          </button>

          <button
            onClick={() => setActiveTab('monetization')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'monetization' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            <span>Monetization & Service Pricing (12k CV + Services)</span>
          </button>

          <button
            onClick={() => setActiveTab('embed-widgets')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'embed-widgets' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5 text-sky-400" />
            <span>Portal Displacement Widgets (Embed in University Portals)</span>
          </button>

          <button
            onClick={() => setActiveTab('api-portal')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'api-portal' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-indigo-400" />
            <span>REST API & Webhook Endpoints</span>
          </button>
        </div>

        {/* TAB 1: DATABASE TABLES EXPLORER */}
        {activeTab === 'tables' && (
          <div className="space-y-6">
            
            {/* Table Selection Pills */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { setSelectedTable('students'); setSelectedRecordJson(null); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedTable === 'students' ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Students Table ({students.length})
                </button>

                <button
                  onClick={() => { setSelectedTable('partners'); setSelectedRecordJson(null); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedTable === 'partners' ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Partner Datasets ({partners.length})
                </button>

                <button
                  onClick={() => { setSelectedTable('opportunities'); setSelectedRecordJson(null); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedTable === 'opportunities' ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Internal Opportunities ({opportunities.length})
                </button>

                <button
                  onClick={() => { setSelectedTable('packets'); setSelectedRecordJson(null); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedTable === 'packets' ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Submission Dossiers ({packets.length})
                </button>

                <button
                  onClick={() => { setSelectedTable('proofs'); setSelectedRecordJson(null); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedTable === 'proofs' ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Success Proofs ({proofs.length})
                </button>
              </div>

              {/* Table Search */}
              <div className="relative w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder={`Search ${selectedTable}...`}
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            {/* Table View & Record Inspector Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Data Table */}
              <div className={`${selectedRecordJson ? 'lg:col-span-7' : 'lg:col-span-12'} bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden`}>
                <div className="overflow-x-auto max-h-[550px]">
                  {selectedTable === 'students' && (
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200 sticky top-0">
                        <tr>
                          <th className="p-3">ID</th>
                          <th className="p-3">Student Name</th>
                          <th className="p-3">Readiness Tier</th>
                          <th className="p-3">Score</th>
                          <th className="p-3">Institution & Dept</th>
                          <th className="p-3">Lifecycle Status</th>
                          <th className="p-3 text-right">Raw JSON</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                        {students
                          .filter(s => s.fullName.toLowerCase().includes(tableSearch.toLowerCase()) || s.id.toLowerCase().includes(tableSearch.toLowerCase()))
                          .map(student => (
                            <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                              <td className="p-3 font-mono font-bold text-slate-500">{student.id}</td>
                              <td className="p-3 font-bold text-slate-900">{student.fullName}</td>
                              <td className="p-3">
                                <span className={`px-2 py-0.5 rounded font-black text-[10px] ${READINESS_TIERS[student.tier].badgeColor}`}>
                                  {student.tier}
                                </span>
                              </td>
                              <td className="p-3 font-mono font-bold">{student.totalScore}/70</td>
                              <td className="p-3 text-slate-500">
                                {student.schoolName} ({student.courseDepartment})
                              </td>
                              <td className="p-3">
                                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                                  {student.status}
                                </span>
                              </td>
                              <td className="p-3 text-right">
                                <button
                                  onClick={() => setSelectedRecordJson(student)}
                                  className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-[11px]"
                                >
                                  View JSON
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  )}

                  {selectedTable === 'partners' && (
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200 sticky top-0">
                        <tr>
                          <th className="p-3">ID</th>
                          <th className="p-3">Partner Org</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Role / Program</th>
                          <th className="p-3">Min Tier</th>
                          <th className="p-3">Slots</th>
                          <th className="p-3">Deadline</th>
                          <th className="p-3 text-right">Raw JSON</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                        {partners
                          .filter(p => p.partnerName.toLowerCase().includes(tableSearch.toLowerCase()) || p.roleOrProgram.toLowerCase().includes(tableSearch.toLowerCase()) || p.id.toLowerCase().includes(tableSearch.toLowerCase()))
                          .map(partner => (
                            <tr key={partner.id} className="hover:bg-slate-50/80 transition-colors">
                              <td className="p-3 font-mono font-bold text-slate-500">{partner.id}</td>
                              <td className="p-3 font-bold text-slate-900">{partner.partnerName}</td>
                              <td className="p-3 text-slate-600">{partner.category}</td>
                              <td className="p-3 font-semibold text-sky-700">{partner.roleOrProgram}</td>
                              <td className="p-3">
                                <span className={`px-2 py-0.5 rounded font-black text-[10px] ${READINESS_TIERS[partner.minTierRequired]?.badgeColor || 'bg-slate-200 text-slate-800'}`}>
                                  Tier {partner.minTierRequired}
                                </span>
                              </td>
                              <td className="p-3 font-mono font-bold">{partner.slotsAvailable} slots</td>
                              <td className="p-3 font-mono text-slate-500">{partner.deadline}</td>
                              <td className="p-3 text-right">
                                <button
                                  onClick={() => setSelectedRecordJson(partner)}
                                  className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-[11px]"
                                >
                                  View JSON
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  )}

                  {selectedTable === 'opportunities' && (
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200 sticky top-0">
                        <tr>
                          <th className="p-3">ID</th>
                          <th className="p-3">Opportunity Title</th>
                          <th className="p-3">Partner Org</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Min Tier</th>
                          <th className="p-3">Reward / Value</th>
                          <th className="p-3">Deadline</th>
                          <th className="p-3 text-right">Raw JSON</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                        {opportunities
                          .filter(o => o.title.toLowerCase().includes(tableSearch.toLowerCase()) || o.partnerName.toLowerCase().includes(tableSearch.toLowerCase()))
                          .map(opp => (
                            <tr key={opp.id} className="hover:bg-slate-50/80 transition-colors">
                              <td className="p-3 font-mono font-bold text-slate-500">{opp.id}</td>
                              <td className="p-3 font-bold text-slate-900">{opp.title}</td>
                              <td className="p-3 text-sky-600 font-semibold">{opp.partnerName}</td>
                              <td className="p-3">{opp.category}</td>
                              <td className="p-3 font-bold">{opp.minTierRequired}</td>
                              <td className="p-3 text-emerald-700 font-semibold">{opp.rewardValue}</td>
                              <td className="p-3 font-mono">{opp.deadline}</td>
                              <td className="p-3 text-right">
                                <button
                                  onClick={() => setSelectedRecordJson(opp)}
                                  className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-[11px]"
                                >
                                  View JSON
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  )}

                  {selectedTable === 'packets' && (
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200 sticky top-0">
                        <tr>
                          <th className="p-3">Packet ID</th>
                          <th className="p-3">Candidate</th>
                          <th className="p-3">Target Opportunity</th>
                          <th className="p-3">Partner</th>
                          <th className="p-3">Readiness</th>
                          <th className="p-3">Submission Status</th>
                          <th className="p-3 text-right">Raw JSON</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                        {packets.map(pkt => (
                          <tr key={pkt.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3 font-mono font-bold text-slate-500">{pkt.id}</td>
                            <td className="p-3 font-bold text-slate-900">{pkt.studentName}</td>
                            <td className="p-3 text-slate-700">{pkt.opportunityName}</td>
                            <td className="p-3 text-sky-600 font-semibold">{pkt.partnerName}</td>
                            <td className="p-3 font-mono font-bold">Tier {pkt.readinessTier} ({pkt.readinessScore}/70)</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-bold">
                                {pkt.status}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => setSelectedRecordJson(pkt)}
                                className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-[11px]"
                              >
                                View JSON
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {selectedTable === 'proofs' && (
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200 sticky top-0">
                        <tr>
                          <th className="p-3">Proof ID</th>
                          <th className="p-3">Student Scholar</th>
                          <th className="p-3">Won Opportunity</th>
                          <th className="p-3">Organization</th>
                          <th className="p-3">Award / Comp</th>
                          <th className="p-3">Score Growth</th>
                          <th className="p-3 text-right">Raw JSON</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                        {proofs.map(proof => (
                          <tr key={proof.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3 font-mono font-bold text-slate-500">{proof.id}</td>
                            <td className="p-3 font-bold text-slate-900">{proof.studentName}</td>
                            <td className="p-3 text-sky-600 font-semibold">{proof.opportunityWon}</td>
                            <td className="p-3 text-slate-600">{proof.organization}</td>
                            <td className="p-3 font-black text-emerald-700">{proof.awardValueOrComp}</td>
                            <td className="p-3 font-mono text-slate-600">{proof.initialScore} → {proof.finalScore}/70</td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => setSelectedRecordJson(proof)}
                                className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-[11px]"
                              >
                                View JSON
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* JSON Live Record Inspector Panel */}
              {selectedRecordJson && (
                <div className="lg:col-span-5 bg-slate-900 text-slate-200 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <Code className="w-4 h-4 text-sky-400" />
                      <span className="text-xs font-bold text-white font-mono">Record Schema Inspector</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(JSON.stringify(selectedRecordJson, null, 2), 'record')}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-bold text-sky-300 flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedCode === 'record' ? 'Copied!' : 'Copy JSON'}</span>
                      </button>
                      <button
                        onClick={() => setSelectedRecordJson(null)}
                        className="text-slate-400 hover:text-white text-xs font-bold p-1"
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  <pre className="text-[11px] font-mono leading-relaxed bg-black/40 p-3 rounded-xl overflow-x-auto max-h-[460px] text-sky-200">
                    {JSON.stringify(selectedRecordJson, null, 2)}
                  </pre>
                </div>
              )}

            </div>

          </div>
        )}

        {/* TAB 2: MONETIZATION & PRICING CATALOG (12K CV) */}
        {activeTab === 'monetization' && (
          <div className="space-y-6">
            
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                      MONETIZATION ENGINE
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">TIRI Standard Preparation Rates</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    Official Preparation & Dossier Pricing Architecture
                  </h3>
                  <p className="text-xs text-slate-500">
                    Transparent, value-aligned service pricing starting at <strong>₦12,000 for CV Optimization</strong> up to <strong>₦95,000 for Elite Fast-Track</strong>.
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-sm font-black text-slate-900 block">Currency: NGN (₦)</span>
                  <span className="text-[11px] text-slate-400">Integrated into Student CRM & Intake</span>
                </div>
              </div>

              {/* Pricing Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
                {monetizationCatalog.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl p-5 border flex flex-col justify-between space-y-4 transition-all ${
                      item.popular 
                        ? 'bg-white border-emerald-400 shadow-md ring-2 ring-emerald-500/10'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {item.track} Track
                        </span>
                        {item.popular && (
                          <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500 text-white uppercase tracking-wider">
                            Popular
                          </span>
                        )}
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">{item.recommendedFor}</p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-2xl font-black text-slate-900">{item.priceFormatted}</span>
                        <span className="text-xs text-slate-400 block -mt-0.5">One-time student investment</span>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Included Deliverables:</span>
                        <ul className="space-y-1 text-xs text-slate-600">
                          {item.deliverables.map((deliv, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-emerald-500 font-bold">✓</span>
                              <span>{deliv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-mono text-[10px] text-slate-400">{item.id}</span>
                      <button
                        onClick={() => onOpenCopilot(`Generate a student preparation proposal for ${item.name} (${item.priceFormatted})`)}
                        className="font-bold text-sky-600 hover:underline"
                      >
                        Generate Pitch & Invoice →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: PORTAL DISPLACEMENT EMBED WIDGETS */}
        {activeTab === 'embed-widgets' && (
          <div className="space-y-6">
            
            {/* Explainer Banner */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Displace Competitor & Legacy Systems in Partner Portals
                  </h3>
                  <p className="text-xs text-slate-500">
                    Replace manual forms and fragmented spreadsheets inside universities and scholarship portals with TIRI&apos;s verified readiness widget.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">
                  Zero-Friction Embed
                </span>
              </div>

              {/* 2 Embed Methods */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Method A: Drop-in iframe */}
                <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <FileCode className="w-4 h-4 text-sky-600" />
                      <span>Option A: Clean iFrame Embed</span>
                    </span>
                    <button
                      onClick={() => handleCopy(embedIframeCode, 'iframe')}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold flex items-center gap-1 hover:bg-slate-800"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedCode === 'iframe' ? 'Copied Code!' : 'Copy Snippet'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Paste this snippet directly into any partner university CMS, WordPress portal, or student union dashboard.
                  </p>

                  <pre className="p-3 bg-slate-900 text-sky-300 font-mono text-[11px] rounded-xl overflow-x-auto leading-relaxed">
                    {embedIframeCode}
                  </pre>
                </div>

                {/* Method B: JS SDK Script */}
                <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Code className="w-4 h-4 text-indigo-600" />
                      <span>Option B: TIRI JavaScript SDK</span>
                    </span>
                    <button
                      onClick={() => handleCopy(embedScriptCode, 'sdk')}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold flex items-center gap-1 hover:bg-slate-800"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedCode === 'sdk' ? 'Copied Code!' : 'Copy Script'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Lightweight async script injecting the full interactive 70-point readiness test with host page styling inheritance.
                  </p>

                  <pre className="p-3 bg-slate-900 text-sky-300 font-mono text-[11px] rounded-xl overflow-x-auto leading-relaxed">
                    {embedScriptCode}
                  </pre>
                </div>

              </div>
            </div>

            {/* Direct Portal Links Reference */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Direct Portal Deep-Links & URLs</h4>
                  <p className="text-xs text-slate-500">Official URLs and routing hash parameters for instant portal switching and sharing.</p>
                </div>
                <span className="text-xs font-bold text-sky-600">Dynamic Hash Sync</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span className="flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-amber-500" />
                      <span>Admin Operations Portal URL</span>
                    </span>
                    <button
                      onClick={() => handleCopy(`${window.location.origin}${window.location.pathname}#portal=admin`, 'admin_link')}
                      className="text-sky-600 hover:text-sky-700 font-semibold text-[11px]"
                    >
                      {copiedCode === 'admin_link' ? 'Copied!' : 'Copy Link'}
                    </button>
                  </div>
                  <code className="block p-2 rounded bg-white border border-slate-200 font-mono text-[11px] text-slate-700 truncate">
                    {window.location.origin}{window.location.pathname}#portal=admin
                  </code>
                  <p className="text-[11px] text-slate-500">Direct access to the internal 6-system Operations & CRM workspace.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span className="flex items-center gap-1.5">
                      <Globe2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Public Student Portal URL</span>
                    </span>
                    <button
                      onClick={() => handleCopy(`${window.location.origin}${window.location.pathname}#portal=student`, 'student_link')}
                      className="text-sky-600 hover:text-sky-700 font-semibold text-[11px]"
                    >
                      {copiedCode === 'student_link' ? 'Copied!' : 'Copy Link'}
                    </button>
                  </div>
                  <code className="block p-2 rounded bg-white border border-slate-200 font-mono text-[11px] text-slate-700 truncate">
                    {window.location.origin}{window.location.pathname}#portal=student
                  </code>
                  <p className="text-[11px] text-slate-500">Direct link for students exploring opportunities and taking the 70-point diagnostic.</p>
                </div>
              </div>
            </div>

            {/* Live Interactive Embed Preview Mockup */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Live Host Portal Simulation</span>
                  <h4 className="text-sm font-bold text-slate-900">Partner University Student Dashboard (Host Site View)</h4>
                </div>
                <span className="text-xs font-mono text-slate-400">portal.university.edu/student/careers</span>
              </div>

              {/* Mock Browser Container */}
              <div className="border border-slate-300 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-slate-100 p-2.5 border-b border-slate-200 flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                  </div>
                  <div className="bg-white px-3 py-1 rounded-md text-[11px] font-mono text-slate-600 flex-1 text-center border border-slate-200">
                    https://unilag.edu.ng/student-portal/scholarships-and-advancement
                  </div>
                </div>

                <div className="p-6 bg-slate-50 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <div>
                      <h5 className="text-sm font-bold text-slate-900">Faculty of Engineering & Sciences</h5>
                      <p className="text-xs text-slate-500">Official Student Advancement & Global Placements Portal</p>
                    </div>
                    <div className="px-2.5 py-1 rounded bg-sky-500 text-white text-[10px] font-extrabold">
                      POWERED BY TIRI TOH
                    </div>
                  </div>

                  {/* Embedded TIRI Card */}
                  <div className="bg-white p-5 rounded-xl border border-sky-200 shadow-sm flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-sky-700 uppercase">Step 1: Check Global Readiness</span>
                      <h6 className="text-sm font-bold text-slate-900">Take Your 70-Point Opportunity Readiness Diagnostic</h6>
                      <p className="text-xs text-slate-500 max-w-xl">
                        Unlock access to fully-funded Oxford, Commonwealth, and international engineering roles with verified TIRI scoring.
                      </p>
                    </div>

                    <button 
                      onClick={() => onOpenCopilot('How does embedding TOH in partner universities increase student volume?')}
                      className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shrink-0 shadow-md shadow-sky-500/20"
                    >
                      Launch Diagnostic
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: REST API & WEBHOOK ENDPOINTS */}
        {activeTab === 'api-portal' && (
          <div className="space-y-6">
            
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Production REST API Specification</h3>
                  <p className="text-xs text-slate-500">Programmatic access for university registrars, LMS platforms, and partner applicant tracking systems.</p>
                </div>
                <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-slate-900 text-white">v1.2-2026</span>
              </div>

              {/* Endpoint Cards */}
              <div className="space-y-4">
                
                {/* Endpoint 1 */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-mono font-bold text-xs">POST</span>
                      <span className="font-mono text-xs font-bold text-slate-900">/api/v1/toh/intake</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold">Displaces external student signup forms</span>
                  </div>
                  <p className="text-xs text-slate-600">Submits 7-section student intake payload, initializes 70-pt scorecard, and queues automated onboarding triggers.</p>
                </div>

                {/* Endpoint 2 */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-sky-600 text-white font-mono font-bold text-xs">GET</span>
                      <span className="font-mono text-xs font-bold text-slate-900">/api/v1/toh/students/aligned?tier=T4&discipline=Computer+Engineering</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold">Live Partner Query Endpoint</span>
                  </div>
                  <p className="text-xs text-slate-600">Fetches verified candidate dossiers ready for partner opportunity matching.</p>
                </div>

                {/* Endpoint 3 */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-mono font-bold text-xs">POST</span>
                      <span className="font-mono text-xs font-bold text-slate-900">/api/v1/toh/packets/dispatch</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold">Zero-Chaos Dossier Submission</span>
                  </div>
                  <p className="text-xs text-slate-600">Creates structured candidate packet, compiles score breakdown, and alerts partner selection committee.</p>
                </div>

              </div>
            </div>

            {/* Webhook Dispatch & Simulator */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Webhook Dispatch Simulator</h4>
                  <p className="text-xs text-slate-500">Test real-time event dispatches to partner endpoints (e.g. Workday, Lever, Slack, CRM).</p>
                </div>
                <button
                  onClick={handleTestWebhook}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Test Webhook Event</span>
                </button>
              </div>

              {webhookSentSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in duration-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Webhook event 200 OK — Candidate dispatch event delivered to partner portal.</span>
                </div>
              )}

              <textarea
                rows={5}
                value={testWebhookPayload}
                onChange={(e) => setTestWebhookPayload(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-900 text-sky-300 font-mono text-xs leading-relaxed border border-slate-800 focus:outline-none"
              />
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
