import React, { useState, useEffect } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
  LayoutDashboard,
  MessageSquare,
  Filter,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  Bell,
  Search,
  User,
  Plane,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Activity,
  Heart,
  Star,
  Package,
  ThumbsUp,
  Rocket,
  Target
} from 'lucide-react';
import {
  executiveKPIs,
  sentimentData,
  complaintCategories,
  funnelData,
  resolutionIssues,
  positiveStrengths,
  enhancementRoadmap,
  roiMatrix
} from './data';
import './index.css';

const COLORS = ['#F59E0B', '#EF4444', '#8B5CF6', '#3B82F6'];

const KPICard = ({ title, value, change, isPositive, delay }) => (
  <div className={`bento-card animate-fade-in ${delay} flex flex-col justify-center`}>
    <h3 className="text-muted font-size-sm mb-3 uppercase tracking-wider">{title}</h3>
    <div className="flex items-end justify-between">
      <span className="metric-value">{value}</span>
      <span className={`badge ${isPositive ? 'badge-success' : 'badge-error'} flex items-center gap-1 mb-1`}>
        {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        {change}
      </span>
    </div>
  </div>
);

const ExecutiveDashboard = () => (
  <div className="bento-grid">
    <div className="col-span-12 mb-2 animate-fade-in">
      <h2 className="text-gradient-primary" style={{ fontSize: '2.5rem' }}>Platform Pulse</h2>
      <p className="text-muted text-lg mt-1">Real-time telemetry across the Expedia ecosystem.</p>
    </div>
    
    {executiveKPIs.map((kpi, idx) => (
      <div key={idx} className="col-span-12 md:col-span-4 lg:col-span-2" style={{ gridColumn: 'span 2' }}>
        <KPICard title={kpi.label} value={kpi.value} change={kpi.change} isPositive={kpi.isPositive} delay={`delay-${(idx + 1) * 100}`} />
      </div>
    ))}

    <div className="col-span-12 lg:col-span-8 animate-fade-in delay-300">
      <div className="bento-card h-full">
        <h3 className="font-size-lg mb-6 flex items-center gap-3">
          <Activity size={24} className="text-accent" /> Engagement Trajectory
        </h3>
        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer>
            <AreaChart data={sentimentData}>
              <defs>
                <linearGradient id="colorPos" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="#94A3B8" axisLine={false} tickLine={false} dy={10} />
              <YAxis stroke="#94A3B8" axisLine={false} tickLine={false} dx={-10} />
              <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', backdropFilter: 'blur(10px)' }} />
              <Area type="monotone" dataKey="Positive" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorPos)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

    <div className="col-span-12 lg:col-span-4 animate-fade-in delay-400">
      <div className="bento-card h-full">
        <h3 className="font-size-lg mb-6 flex items-center gap-3">
          <AlertTriangle size={24} className="text-warning" /> Friction Points
        </h3>
        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={complaintCategories}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {complaintCategories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px' }} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

const FunnelDashboard = () => (
  <div className="bento-grid">
    <div className="col-span-12 mb-2 animate-fade-in">
      <h2 className="text-gradient-warning" style={{ fontSize: '2.5rem' }}>Conversion Funnel</h2>
      <p className="text-muted text-lg mt-1">Analyzing user flow and critical drop-off zones.</p>
    </div>

    <div className="col-span-12 lg:col-span-8 animate-fade-in delay-100">
      <div className="bento-card">
        <h3 className="font-size-lg mb-6">Funnel Retention Dynamics</h3>
        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <BarChart data={funnelData} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
              <XAxis type="number" stroke="#94A3B8" axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" stroke="#F8FAFC" width={100} axisLine={false} tickLine={false} />
              <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px' }} />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {funnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={`rgba(59, 130, 246, ${1 - index * 0.2})`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
    
    <div className="col-span-12 lg:col-span-4 animate-fade-in delay-200">
      <div className="bento-card h-full flex flex-col justify-center">
        <div className="w-16 h-16 rounded-2xl bg-[rgba(239,68,68,0.1)] flex items-center justify-center mb-6 border border-[rgba(239,68,68,0.3)]">
          <AlertTriangle size={32} className="text-error" />
        </div>
        <h3 className="font-size-xl mb-4 text-white">Critical Drop Detected</h3>
        <p className="text-lg text-muted mb-6">
          A severe <span className="text-error font-weight-bold">61% drop-off</span> occurs between Comparison and Cart/Checkout.
        </p>
        <button className="btn-primary w-full flex items-center justify-center gap-2" onClick={() => window.dispatchEvent(new CustomEvent('changeTab', { detail: 'resolution' }))}>
          Launch Resolution Engine <Sparkles size={16} />
        </button>
      </div>
    </div>
  </div>
);

const ResolutionCenter = () => {
  const [selectedIssue, setSelectedIssue] = useState(resolutionIssues[0]);

  return (
    <div className="bento-grid h-full">
      <div className="col-span-12 mb-2 animate-fade-in">
        <h2 className="text-gradient-primary" style={{ fontSize: '2.5rem' }}>AI Resolution Nexus</h2>
        <p className="text-muted text-lg mt-1">Transforming negative sentiment into deployed solutions.</p>
      </div>

      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 animate-fade-in delay-100">
        {resolutionIssues.map(issue => (
          <div 
            key={issue.id}
            onClick={() => setSelectedIssue(issue)}
            className={`bento-card cursor-pointer p-5 ${selectedIssue.id === issue.id ? 'border-accent shadow-[0_0_30px_rgba(59,130,246,0.15)] bg-[rgba(59,130,246,0.05)]' : ''}`}
            style={{ padding: '20px' }}
          >
            <div className="flex justify-between items-center mb-3">
              <span className={`badge ${issue.severity === 'High' ? 'badge-error' : issue.severity === 'Medium' ? 'badge-warning' : 'badge-info'}`}>
                {issue.severity} Priority
              </span>
              <span className="text-sm font-weight-bold flex items-center gap-1 text-white">
                <TrendingUp size={14} className={issue.severity === 'High' ? 'text-error' : 'text-warning'}/> {issue.trend}
              </span>
            </div>
            <h4 className="text-xl mb-2 text-white">{issue.category}</h4>
            <p className="text-muted text-sm">{issue.volume.toLocaleString()} users affected recently</p>
          </div>
        ))}
      </div>

      <div className="col-span-12 lg:col-span-8 flex flex-col gap-6 animate-fade-in delay-200">
        <div className="bento-card bg-[linear-gradient(145deg,rgba(17,24,39,0.8)_0%,rgba(139,92,246,0.1)_100%)] relative overflow-visible">
          <div className="absolute right-0 top-0 w-64 h-64 bg-accent-purple rounded-full filter blur-[100px] opacity-20 pointer-events-none"></div>
          <h3 className="font-size-sm font-weight-bold text-accent uppercase tracking-widest mb-4 flex items-center gap-2">
            <Lightbulb size={16} /> Recommended Interventions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedIssue.solutions.map((solution) => (
              <div key={solution.id} className="p-4 rounded-2xl bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.15)] transition-all">
                <div className="flex gap-2 mb-3">
                  <span className="badge badge-success text-xs">Impact: {solution.impact}</span>
                  <span className="badge bg-[rgba(255,255,255,0.1)] text-xs">Effort: {solution.effort}</span>
                </div>
                <h4 className="font-weight-bold text-lg mb-2 text-white">{solution.title}</h4>
                <p className="text-sm text-muted mb-4">{solution.desc}</p>
                <button className="text-accent text-sm font-weight-bold flex items-center gap-1 hover:text-white transition-colors" onClick={() => window.dispatchEvent(new CustomEvent('changeTab', { detail: 'enhancement' }))}>
                  Track in Roadmap <ChevronRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bento-card">
          <h3 className="font-size-sm font-weight-bold text-muted uppercase tracking-widest mb-4 flex items-center gap-2">
            <MessageSquare size={16} /> Raw Telemetry: User Feedback
          </h3>
          <div className="space-y-4">
            {selectedIssue.reviews.map(review => (
              <div key={review.id} className="flex gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.02)]">
                <div className="w-10 h-10 rounded-full bg-[rgba(239,68,68,0.2)] flex items-center justify-center flex-shrink-0 border border-[rgba(239,68,68,0.3)]">
                  <AlertTriangle size={18} className="text-error" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-weight-bold text-white">{review.user}</span>
                    <span className="text-xs text-muted">{review.date}</span>
                  </div>
                  <p className="text-sm text-gray-400">"{review.text}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PositiveHighlights = () => {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Star': return <Star size={32} className="text-secondary" />;
      case 'Package': return <Package size={32} className="text-accent" />;
      case 'TrendingDown': return <TrendingDown size={32} className="text-success" />;
      default: return <ThumbsUp size={32} className="text-success" />;
    }
  };

  return (
    <div className="bento-grid h-full relative">
      <div className="col-span-12 mb-4 animate-fade-in">
        <h2 className="text-gradient-success" style={{ fontSize: '2.5rem' }}>Customer Wins</h2>
        <p className="text-muted text-lg mt-1">Validating product strengths and positive revenue drivers.</p>
      </div>

      {positiveStrengths && positiveStrengths.map((strength, index) => (
        <div key={strength.id || index} className={`col-span-12 lg:col-span-6 animate-fade-in delay-${(index + 1) * 100}`}>
          <div className="bento-card h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 filter blur-[2px] transform scale-150 translate-x-4 -translate-y-4 pointer-events-none">
               {getIcon(strength.icon)}
            </div>
            
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="p-4 rounded-2xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]">
                {getIcon(strength.icon)}
              </div>
              <div>
                <h3 className="text-2xl font-weight-bold text-white">{strength.feature}</h3>
                <div className="mt-2 inline-block">
                  <span className="badge badge-success">Top Sentiment Score: {strength.sentimentScore}%</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
              <div className="p-4 rounded-xl bg-[rgba(0,0,0,0.2)]">
                <h4 className="text-xs text-muted uppercase tracking-wider mb-2">Customer Value</h4>
                <p className="text-sm text-gray-300">{strength.customerValue}</p>
              </div>
              <div className="p-4 rounded-xl bg-[rgba(52,211,153,0.1)] border border-[rgba(52,211,153,0.2)]">
                <h4 className="text-xs text-success uppercase tracking-wider mb-2">Business Impact</h4>
                <p className="text-sm font-weight-bold text-white">{strength.businessImpact}</p>
              </div>
            </div>

            <div className="mt-auto relative z-10">
              <h4 className="font-size-sm font-weight-bold text-muted uppercase tracking-wider mb-3">Highlighted Praise</h4>
              <div className="space-y-3">
                {strength.reviews && strength.reviews.map((review, rIdx) => (
                  <div key={rIdx} className="p-3 border-l-2 border-success pl-4">
                    <p className="text-sm italic text-gray-400 mb-1">"{review.text}"</p>
                    <span className="text-xs text-white">— {review.user}</span>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        </div>
      ))}
    </div>
  );
};

const ProductEnhancementAnalysis = () => {
  return (
    <div className="bento-grid h-full relative">
      <div className="col-span-12 mb-4 animate-fade-in">
        <h2 className="text-gradient-primary" style={{ fontSize: '2.5rem', backgroundImage: 'linear-gradient(135deg, #A78BFA 0%, #EC4899 100%)' }}>Enhancement Analysis</h2>
        <p className="text-muted text-lg mt-1">Tracking ROI and deployment status for product solutions.</p>
      </div>

      <div className="col-span-12 lg:col-span-7 animate-fade-in delay-100">
        <div className="bento-card h-full">
          <h3 className="font-size-lg mb-6 flex items-center gap-3">
            <Target size={24} className="text-accent-pink" /> ROI Matrix
          </h3>
          {/* Custom CSS Matrix instead of Recharts for guaranteed visibility & stunning UI */}
          <div className="relative w-full h-[400px] border-l-2 border-b-2 border-gray-600 bg-[rgba(0,0,0,0.2)] rounded-tr-lg rounded-bl-lg p-4">
            {/* Axis Labels */}
            <div className="absolute -left-10 top-1/2 -rotate-90 text-sm text-muted font-bold tracking-widest uppercase">Business Impact ↑</div>
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm text-muted font-bold tracking-widest uppercase">Engineering Effort →</div>
            
            {/* Quadrant Lines */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-[rgba(255,255,255,0.1)] border-dashed border-t"></div>
            <div className="absolute top-0 left-1/2 w-px h-full bg-[rgba(255,255,255,0.1)] border-dashed border-l"></div>
            
            {/* Quadrant Labels */}
            <div className="absolute top-4 left-4 text-[10px] text-success uppercase tracking-widest opacity-50">Quick Wins</div>
            <div className="absolute top-4 right-4 text-[10px] text-accent-purple uppercase tracking-widest opacity-50">Strategic</div>
            <div className="absolute bottom-4 left-4 text-[10px] text-warning uppercase tracking-widest opacity-50">Fill-ins</div>
            <div className="absolute bottom-4 right-4 text-[10px] text-error uppercase tracking-widest opacity-50">Thankless</div>

            {/* Data Points */}
            {roiMatrix.map((item, idx) => {
              // Calculate positions (0 to 100%)
              // effort is X (left to right), impact is Y (bottom to top, so top = 100 - impact)
              const leftPos = `${Math.max(5, Math.min(95, item.effort))}%`;
              const topPos = `${100 - Math.max(5, Math.min(95, item.impact))}%`;
              
              let bgColor = 'bg-accent';
              if (item.impact > 50 && item.effort < 50) bgColor = 'bg-success';
              else if (item.impact > 50 && item.effort >= 50) bgColor = 'bg-accent-purple';
              else if (item.impact <= 50 && item.effort >= 50) bgColor = 'bg-error';

              return (
                <div 
                  key={idx} 
                  className={`absolute w-4 h-4 rounded-full ${bgColor} shadow-[0_0_15px_currentColor] transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group transition-all duration-300 hover:scale-150 hover:z-50`}
                  style={{ left: leftPos, top: topPos }}
                >
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 bg-[rgba(17,24,39,0.95)] border border-[rgba(255,255,255,0.1)] p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center backdrop-blur-md">
                    <p className="text-white text-xs font-weight-bold leading-tight mb-1">{item.name}</p>
                    <p className="text-[10px] text-gray-400">Impact: {item.impact} | Effort: {item.effort}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-5 animate-fade-in delay-200">
        <div className="bento-card h-full">
          <h3 className="font-size-lg mb-6 flex items-center gap-3">
            <Rocket size={24} className="text-secondary" /> Feature Deployment Roadmap
          </h3>
          <div className="space-y-6">
            {enhancementRoadmap.map((item, idx) => (
              <div key={item.id} className="relative">
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <h4 className="font-weight-bold text-white text-lg">{item.feature}</h4>
                    <span className={`text-xs uppercase tracking-wider font-weight-bold ${item.progress === 100 ? 'text-success' : 'text-accent'}`}>{item.status}</span>
                  </div>
                  <div className="text-right">
                    <span className="badge bg-[rgba(255,255,255,0.1)] text-white mb-1">Expected: {item.impact}</span>
                  </div>
                </div>
                <div className="h-3 w-full bg-[rgba(0,0,0,0.4)] rounded-full overflow-hidden border border-[rgba(255,255,255,0.05)]">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 ease-out" 
                    style={{ 
                      width: `${item.progress}%`, 
                      background: item.progress === 100 
                        ? 'linear-gradient(90deg, #10B981, #34D399)' 
                        : 'linear-gradient(90deg, #3B82F6, #8B5CF6)' 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState('executive');

  useEffect(() => {
    const handleTabChange = (e) => setActiveTab(e.detail);
    window.addEventListener('changeTab', handleTabChange);
    return () => window.removeEventListener('changeTab', handleTabChange);
  }, []);

  const tabs = [
    { id: 'executive', label: 'Platform Pulse', icon: LayoutDashboard, type: 'default' },
    { id: 'resolution', label: 'Resolution Nexus', icon: Activity, type: 'primary' },
    { id: 'enhancement', label: 'Enhancement Analysis', icon: Target, type: 'pink' },
    { id: 'funnel', label: 'Funnel Dynamics', icon: Filter, type: 'warning' },
    { id: 'positive', label: 'Customer Wins', icon: Heart, type: 'success' },
  ];

  return (
    <div className="app-wrapper">
      <div className="mesh-background">
        <div className="orb-3"></div>
      </div>

      <aside className="island-sidebar">
        <div className="p-6 flex items-center gap-3 border-b border-[rgba(255,255,255,0.05)]">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-accent to-accent-purple flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.4)]">
            <Plane size={24} className="text-white" />
          </div>
          <h1 className="text-xl text-white tracking-wide">Expedia<span className="font-weight-bold text-accent">CX</span></h1>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            let btnClass = 'island-nav-btn';
            if (isActive) {
              if (tab.type === 'success') btnClass += ' active-success';
              else if (tab.type === 'pink') btnClass += ' active';
              else btnClass += ' active';
            }

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={btnClass}
              >
                <Icon size={20} className={isActive ? 'text-white' : ''} />
                <span className="nav-label">{tab.label}</span>
              </button>
            );
          })}
        </nav>
        
        <div className="p-6 border-t border-[rgba(255,255,255,0.05)]">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.05)]">
            <div className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.1)] flex items-center justify-center">
              <User size={20} className="text-white" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-size-sm font-weight-bold text-white nav-label">CX Lead Admin</span>
              <span className="text-xs text-muted nav-label">System Access</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="header-island">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-secondary" />
            <span className="font-weight-bold text-white tracking-wide">AI Engine Online</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input 
                type="text" 
                placeholder="Query telemetry..." 
                className="bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] text-white rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-accent transition-all w-72 placeholder-gray-500"
              />
            </div>
            <button className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.05)] flex items-center justify-center relative transition-colors">
              <Bell size={18} className="text-white" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
            </button>
          </div>
        </header>

        <div className="flex-1 pb-10">
          {activeTab === 'executive' && <ExecutiveDashboard />}
          {activeTab === 'resolution' && <ResolutionCenter />}
          {activeTab === 'enhancement' && <ProductEnhancementAnalysis />}
          {activeTab === 'funnel' && <FunnelDashboard />}
          {activeTab === 'positive' && <PositiveHighlights />}
        </div>
      </main>
    </div>
  );
};

export default App;
