"use client"

import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, ScatterChart, Scatter } from 'recharts';
import { Search, Filter, Download, Users, Activity, TrendingUp, AlertTriangle, FileText, Brain, Heart, Dna, ArrowRight, Play } from 'lucide-react';

const ClinicalInsightsPlatform = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCohort, setSelectedCohort] = useState('all');
  const [timeRange, setTimeRange] = useState('12m');

  // Mock clinical data - representative of rare disease patient populations
  const patientCohorts = {
    'duchenne-md': { name: 'Duchenne MD', count: 1247, avgAge: 14.2, newPatients: 89 },
    'sma': { name: 'Spinal Muscular Atrophy', count: 892, avgAge: 22.7, newPatients: 67 },
    'huntingtons': { name: "Huntington's Disease", count: 634, avgAge: 42.1, newPatients: 34 },
    'als': { name: 'ALS', count: 1089, avgAge: 56.8, newPatients: 123 },
    'all': { name: 'All Cohorts', count: 3862, avgAge: 33.95, newPatients: 313 }
  };

  const treatmentOutcomes = [
    { therapy: 'Gene Therapy A', patients: 145, response_rate: 78, adverse_events: 12, cost_per_qaly: 145000 },
    { therapy: 'Antisense Oligo B', patients: 234, response_rate: 65, adverse_events: 8, cost_per_qaly: 89000 },
    { therapy: 'Small Molecule C', patients: 189, response_rate: 52, adverse_events: 15, cost_per_qaly: 76000 },
    { therapy: 'Cell Therapy D', patients: 98, response_rate: 84, adverse_events: 22, cost_per_qaly: 234000 },
    { therapy: 'Standard Care', patients: 892, response_rate: 23, adverse_events: 5, cost_per_qaly: 45000 }
  ];

  const biomarkerTrends = [
    { month: 'Jan', creatinine: 2.1, cpk: 1850, functional_score: 67 },
    { month: 'Feb', creatinine: 2.3, cpk: 1920, functional_score: 65 },
    { month: 'Mar', creatinine: 2.2, cpk: 1780, functional_score: 69 },
    { month: 'Apr', creatinine: 2.4, cpk: 1995, functional_score: 63 },
    { month: 'May', creatinine: 2.6, cpk: 2150, functional_score: 61 },
    { month: 'Jun', creatinine: 2.5, cpk: 2080, functional_score: 64 }
  ];

  const regulatoryInsights = [
    { region: 'FDA', approved_therapies: 8, pending_approvals: 15, expedited_pathways: 12, avg_review_time: 14.2 },
    { region: 'EMA', approved_therapies: 6, pending_approvals: 11, expedited_pathways: 9, avg_review_time: 18.7 },
    { region: 'PMDA', approved_therapies: 4, pending_approvals: 7, expedited_pathways: 5, avg_review_time: 22.1 },
    { region: 'HC Canada', approved_therapies: 5, pending_approvals: 8, expedited_pathways: 6, avg_review_time: 16.8 }
  ];

  const generateClinicalReport = () => {
    const report = {
      cohort: patientCohorts[selectedCohort as keyof typeof patientCohorts],
      dateRange: timeRange,
      keyFindings: [
        'Treatment response rates show 23% improvement with novel gene therapies',
        'Biomarker correlation analysis identifies 3 predictive indicators',
        'Patient-reported outcomes demonstrate quality of life improvements',
        'Real-world evidence supports regulatory approval pathways'
      ],
      recommendations: [
        'Expand gene therapy pilot to additional sites',
        'Implement biomarker monitoring protocol',
        'Develop patient-reported outcome measures',
        'Initiate regulatory pre-submission meetings'
      ]
    };
    
    console.log('Generated Clinical Report:', report);
    alert('Clinical insights report generated! Check console for full details.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-teal-600/5"></div>
        <div className="relative max-w-7xl mx-auto px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-slate-200/60">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-slate-600">AI-Powered Clinical Intelligence</span>
                </div>
                
                <h1 className="text-5xl lg:text-6xl font-light text-slate-900 leading-tight">
                  Clinical Insights Platform
                  <span className="block font-normal bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Redefining Care
                  </span>
                </h1>
                
                <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
                  Harness real-world evidence to transform patient outcomes in rare and complex diseases through intelligent data synthesis.
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <button 
                  onClick={generateClinicalReport}
                  className="group bg-slate-900 text-white px-8 py-4 rounded-2xl hover:bg-slate-800 transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl"
                >
                  <FileText className="h-5 w-5" />
                  Generate Insights
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-40 bg-gradient-to-br from-blue-500/10 to-blue-600/20 backdrop-blur-sm rounded-3xl border border-white/20 p-6 flex items-end">
                    <div>
                      <div className="text-2xl font-semibold text-slate-800">3,862</div>
                      <div className="text-sm text-slate-600">Active Patients</div>
                    </div>
                  </div>
                  <div className="h-32 bg-gradient-to-br from-purple-500/10 to-purple-600/20 backdrop-blur-sm rounded-3xl border border-white/20 p-6 flex items-end">
                    <div>
                      <div className="text-xl font-semibold text-slate-800">78%</div>
                      <div className="text-sm text-slate-600">Response Rate</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="h-32 bg-gradient-to-br from-emerald-500/10 to-emerald-600/20 backdrop-blur-sm rounded-3xl border border-white/20 p-6 flex items-end">
                    <div>
                      <div className="text-xl font-semibold text-slate-800">94.7%</div>
                      <div className="text-sm text-slate-600">Data Quality</div>
                    </div>
                  </div>
                  <div className="h-40 bg-gradient-to-br from-amber-500/10 to-amber-600/20 backdrop-blur-sm rounded-3xl border border-white/20 p-6 flex items-end">
                    <div>
                      <div className="text-2xl font-semibold text-slate-800">12</div>
                      <div className="text-sm text-slate-600">FDA Pathways</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-pink-500/20 to-purple-600/20 backdrop-blur-sm rounded-full border border-white/20"></div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-teal-500/20 to-blue-600/20 backdrop-blur-sm rounded-full border border-white/20"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="bg-white/40 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-lg">
          <div className="flex flex-wrap gap-6 items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-600">Patient Cohort</label>
                <select 
                  value={selectedCohort} 
                  onChange={(e) => setSelectedCohort(e.target.value)}
                  className="bg-white/60 backdrop-blur-sm border border-slate-200/60 rounded-xl px-4 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/30 transition-all"
                >
                  {Object.entries(patientCohorts).map(([key, cohort]) => (
                    <option key={key} value={key}>{cohort.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-600">Time Range</label>
                <select 
                  value={timeRange} 
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="bg-white/60 backdrop-blur-sm border border-slate-200/60 rounded-xl px-4 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/30 transition-all"
                >
                  <option value="3m">3 Months</option>
                  <option value="6m">6 Months</option>
                  <option value="12m">12 Months</option>
                  <option value="24m">24 Months</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="bg-white/60 backdrop-blur-sm border border-slate-200/60 text-slate-700 p-3 rounded-xl hover:bg-white/80 transition-all">
                <Download className="h-4 w-4" />
              </button>
              <button className="bg-white/60 backdrop-blur-sm border border-slate-200/60 text-slate-700 p-3 rounded-xl hover:bg-white/80 transition-all">
                <Filter className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-8 mb-12">
        <div className="bg-white/40 backdrop-blur-lg border border-white/20 rounded-3xl p-2 shadow-lg">
          <div className="flex space-x-1">
            {[
              { id: 'overview', label: 'Overview', icon: Users },
              { id: 'outcomes', label: 'Outcomes', icon: TrendingUp },
              { id: 'biomarkers', label: 'Biomarkers', icon: Dna },
              { id: 'regulatory', label: 'Regulatory', icon: AlertTriangle }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-8 py-4 rounded-2xl transition-all duration-300 text-sm font-medium ${
                    activeTab === tab.id 
                      ? 'bg-white text-slate-900 shadow-lg' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 pb-24">
        {activeTab === 'overview' && (
          <div className="space-y-12">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  label: 'Active Patients', 
                  value: patientCohorts[selectedCohort as keyof typeof patientCohorts].count.toLocaleString(), 
                  change: '+12.3%',
                  trend: 'up',
                  color: 'from-blue-500/10 to-blue-600/20 border-blue-200/30' 
                },
                { 
                  label: 'Average Age', 
                  value: `${patientCohorts[selectedCohort as keyof typeof patientCohorts].avgAge}y`, 
                  change: '+0.8y',
                  trend: 'up',
                  color: 'from-emerald-500/10 to-emerald-600/20 border-emerald-200/30' 
                },
                { 
                  label: 'New Enrollments', 
                  value: patientCohorts[selectedCohort as keyof typeof patientCohorts].newPatients, 
                  change: '+24.1%',
                  trend: 'up',
                  color: 'from-purple-500/10 to-purple-600/20 border-purple-200/30' 
                },
                { 
                  label: 'Data Quality', 
                  value: '94.7%', 
                  change: '+2.1%',
                  trend: 'up',
                  color: 'from-amber-500/10 to-amber-600/20 border-amber-200/30' 
                }
              ].map((metric, idx) => (
                <div key={idx} className={`bg-gradient-to-br ${metric.color} backdrop-blur-sm border rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-600">{metric.label}</span>
                      <span className="text-xs font-semibold text-emerald-600 bg-emerald-100/60 px-2 py-1 rounded-full">
                        {metric.change}
                      </span>
                    </div>
                    <div className="text-3xl font-light text-slate-900">{metric.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/40 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-lg">
                <h3 className="text-xl font-medium text-slate-900 mb-8">Patient Demographics</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { age: '0-15', patients: 234 },
                    { age: '16-30', patients: 456 },
                    { age: '31-45', patients: 389 },
                    { age: '46-60', patients: 267 },
                    { age: '60+', patients: 156 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="age" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255,255,255,0.95)', 
                        border: '1px solid rgba(226,232,240,0.5)',
                        borderRadius: '16px',
                        backdropFilter: 'blur(10px)'
                      }} 
                    />
                    <Bar dataKey="patients" fill="url(#gradient)" radius={[8, 8, 0, 0]} />
                    <defs>
                      <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8"/>
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3"/>
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="bg-white/40 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-lg">
                <h3 className="text-xl font-medium text-slate-900 mb-8">Disease Severity Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Mild', value: 35, color: '#10b981' },
                        { name: 'Moderate', value: 45, color: '#3b82f6' },
                        { name: 'Severe', value: 20, color: '#f59e0b' }
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      dataKey="value"
                    >
                      {[{ color: '#10b981' }, { color: '#3b82f6' }, { color: '#f59e0b' }].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255,255,255,0.95)', 
                        border: '1px solid rgba(226,232,240,0.5)',
                        borderRadius: '16px',
                        backdropFilter: 'blur(10px)'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'outcomes' && (
          <div className="space-y-12">
            <div className="bg-white/40 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-lg">
              <h3 className="text-xl font-medium text-slate-900 mb-8">Treatment Response Analysis</h3>
              <div className="overflow-hidden rounded-2xl">
                <table className="w-full">
                  <thead className="bg-slate-50/50">
                    <tr>
                      <th className="text-left py-4 px-6 text-sm font-medium text-slate-600">Therapy</th>
                      <th className="text-left py-4 px-6 text-sm font-medium text-slate-600">Patients</th>
                      <th className="text-left py-4 px-6 text-sm font-medium text-slate-600">Response Rate</th>
                      <th className="text-left py-4 px-6 text-sm font-medium text-slate-600">Adverse Events</th>
                      <th className="text-left py-4 px-6 text-sm font-medium text-slate-600">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/50">
                    {treatmentOutcomes.map((treatment, idx) => (
                      <tr key={idx} className="hover:bg-white/30 transition-colors">
                        <td className="py-4 px-6 font-medium text-slate-900">{treatment.therapy}</td>
                        <td className="py-4 px-6 text-slate-700">{treatment.patients}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 bg-slate-200/50 rounded-full h-2 max-w-24">
                              <div 
                                className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-2 rounded-full" 
                                style={{width: `${treatment.response_rate}%`}}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-slate-900">{treatment.response_rate}%</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-slate-700">{treatment.adverse_events}%</td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            treatment.response_rate > 70 ? 'bg-emerald-100/60 text-emerald-700' :
                            treatment.response_rate > 50 ? 'bg-amber-100/60 text-amber-700' :
                            'bg-slate-100/60 text-slate-700'
                          }`}>
                            {treatment.response_rate > 70 ? 'Approved' :
                             treatment.response_rate > 50 ? 'Phase III' : 'Phase II'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'biomarkers' && (
          <div className="space-y-12">
            <div className="bg-white/40 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-lg">
              <h3 className="text-xl font-medium text-slate-900 mb-8">Biomarker Progression</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={biomarkerTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                  <YAxis yAxisId="left" stroke="#64748b" fontSize={12} />
                  <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.95)', 
                      border: '1px solid rgba(226,232,240,0.5)',
                      borderRadius: '16px',
                      backdropFilter: 'blur(10px)'
                    }} 
                  />
                  <Line yAxisId="left" type="monotone" dataKey="creatinine" stroke="#3b82f6" strokeWidth={3} dot={{ r: 6 }} />
                  <Line yAxisId="right" type="monotone" dataKey="cpk" stroke="#10b981" strokeWidth={3} dot={{ r: 6 }} />
                  <Line yAxisId="right" type="monotone" dataKey="functional_score" stroke="#f59e0b" strokeWidth={3} dot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'regulatory' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {regulatoryInsights.map((region, idx) => (
                <div key={idx} className="bg-white/40 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-lg">
                  <h4 className="font-medium text-slate-900 mb-6">{region.region}</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Approved</span>
                      <span className="font-medium text-slate-900">{region.approved_therapies}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Pending</span>
                      <span className="font-medium text-slate-900">{region.pending_approvals}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Fast Track</span>
                      <span className="font-medium text-slate-900">{region.expedited_pathways}</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-200/50 pt-4">
                      <span className="text-sm text-slate-600">Avg Review</span>
                      <span className="font-medium text-slate-900">{region.avg_review_time}m</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <div className="border-t border-slate-200/30 bg-white/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-8 py-12 text-center">
          <p className="text-slate-500 text-sm">
            Clinical Insights Platform • Powered by Real-World Evidence • HIPAA Compliant • FDA Ready
          </p>
        </div>
      </div>
    </div>
  );
};

export default ClinicalInsightsPlatform;