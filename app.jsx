import React, { useState } from 'react';
import { LayoutDashboard, Sparkles, Map, CalendarDays, BookOpen, Newspaper, MessageSquare, Phone, Navigation, Shield, Cpu, Cloud, Users, Building2, UtensilsCrossed, AlertTriangle, X, Activity, Calendar, Clock, Search, Plus, ChevronLeft, ChevronRight, Globe, Send, ExternalLink } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const NAV = [
  { id:'dashboard', label:'Dashboard', icon: LayoutDashboard },
  { id:'poliflow', label:'PoliFlow AI', icon: Sparkles },
  { id:'map', label:'Politehnica Map', icon: Map },
  { id:'exams', label:'Exam Sessions', icon: CalendarDays },
  { id:'study', label:'Study Rooms', icon: BookOpen },
  { id:'events', label:'Events & News', icon: Newspaper },
  { id:'assistant', label:'Campus Assistant', icon: MessageSquare },
  { id:'directory', label:'Service Directory', icon: Phone },
];

// ── DASHBOARD ──
function Dashboard({setPage}) {
  return (<div className="page">
    <h1 className="page-title blue-grad">Welcome to Politehnica Connect</h1>
    <p className="page-sub">Your academic journey, simplified and centralized.</p>
    <div className="quick-actions">
      {[{icon:'📋',label:'Exam Schedule',bg:'#1565c0'},{icon:'📖',label:'Find Study Room',bg:'#2e7d32'},{icon:'📍',label:'Campus Map',bg:'#e65100'},{icon:'📞',label:'FILS Help Desk',bg:'#00838f'}].map(a=>(
        <div key={a.label} className="qa-card"><div className="qa-icon" style={{background:a.bg}}>{a.icon}</div><div className="qa-label">{a.label}</div></div>
      ))}
    </div>
    <div className="dash-row">
      <div className="next-exam-card">
        <div className="ne-header"><CalendarDays size={20}/> <span>Next Up: Examination</span></div>
        <h3>Mathematical Analysis II</h3>
        <p className="ne-date">Jan 15, 2025 • 09:00 AM</p>
        <div className="ne-tags"><span className="ne-tag blue">Building A</span><span className="ne-tag blue">Room A-102</span><span className="ne-tag green">Seat: Row 4, 12</span></div>
        <div className="ne-footer"><span>Check all 4 exams for this session</span><span className="link" onClick={()=>setPage('exams')}>Full List →</span></div>
      </div>
      <div className="study-widget">
        <div className="sw-header"><BookOpen size={16}/> Quick Study Space</div>
        {[{r:'R-301',n:4,c:'green'},{r:'EC-11',n:7,c:'green'},{r:'B-Zone',n:2,c:'red'}].map(s=>(
          <div key={s.r} className="sw-row"><span>{s.r}</span><span className={`sw-badge ${s.c}`}>{s.n} left</span></div>
        ))}
        <div className="sw-browse" onClick={()=>setPage('study')}>Browse all spaces</div>
      </div>
    </div>
    <div className="stuck-bar">
      <div><h3>Stuck at Politehnica?</h3><p>Ask our AI Campus Assistant about building abbreviations, professor office hours, or lab rules.</p></div>
      <button className="btn-launch" onClick={()=>setPage('assistant')}>💬 Launch Assistant</button>
    </div>
  </div>);
}

// ── POLIFLOW AI ──
function PoliFlowAI() {
  // Static chart data — fixed values so the graph never changes between renders
  const chartData = [
    {time:'09:00',occupancy:58},{time:'09:30',occupancy:62},{time:'10:00',occupancy:65},
    {time:'10:30',occupancy:61},{time:'11:00',occupancy:67},{time:'11:30',occupancy:64},
    {time:'12:00',occupancy:60},{time:'12:30',occupancy:63},{time:'13:00',occupancy:66},
    {time:'13:30',occupancy:59},{time:'14:00',occupancy:68},{time:'14:30',occupancy:65}
  ];
  return (<div className="page">
    <div className="pf-badges"><span className="badge green">SCSS 2026 Research</span><span className="badge blue">NODE_SYNC_ACTIVE: 0x08A56C</span></div>
    <h1 className="page-title" style={{fontSize:'2.4rem'}}>Poli<span className="blue-grad">Flow</span></h1>
    <p className="page-sub">Spatial Intelligence for Student Density Management @ <span className="blue-text">UNSTPB</span></p>
    <div className="sec-badge"><div className="sb-icon"><Shield size={16}/></div><div><div className="sb-sm">SPATIAL SECURITY</div><div className="sb-main">ENCRYPTED EDGE NODE</div></div></div>
    <div className="arch-panel">
      <div className="arch-node"><div className="node-icon green-bg"><Cpu size={26}/></div><div className="node-label green-text">EDGE: CORP BN</div><div className="node-desc">Local Computer Vision Processing</div></div>
      <div className="flow-conn"><div className="flow-lbl active">⚡ PERSISTENT ACTIVE</div><div className="flow-line"><div className="flow-dot"></div></div><div className="flow-lbl">Encrypted • Count Only</div></div>
      <div className="arch-node"><div className="node-icon blue-bg"><Cloud size={26}/></div><div className="node-label blue-text">CENTRAL RECTORAT CLOUD</div><div className="node-desc">Aggregated Campus Analytics</div></div>
    </div>
    <div className="section-bar"><h2><Search size={18}/> Campus Inspector</h2><div className="filter-tabs"><span className="ftab active">ALL</span><span className="ftab">ACADEMIC</span><span className="ftab">FOOD</span><span className="ftab">SPORTS</span><span className="ftab">PARKING</span></div></div>
    <div className="occ-grid">
      {[{name:'Corp BN - FILS Lobby',sub:'1st-year student hub',pct:65,color:'blue',status:'ACTIVE',proc:'edge',icon:<Building2 size={22}/>},
        {name:'Library - Reading Room 1',sub:'45/50 seats filled',pct:90,color:'red',status:'SILENT',proc:'cloud',icon:<BookOpen size={22}/>},
        {name:'Cantina R3 - Main Line',sub:'Queue wait: 18 mins',pct:85,color:'amber',status:'BUSY',proc:'edge',icon:<UtensilsCrossed size={22}/>}
      ].map(l=>(
        <div key={l.name} className={`occ-card top-${l.color}`}>
          <div className="oc-head"><span className="oc-icon">{l.icon}</span><span className={`proc-badge ${l.proc}`}>{l.proc==='edge'?<><Cpu size={10}/> EDGE ACTIVE</>:<><Cloud size={10}/> CLOUD ONLY</>}</span></div>
          <div className="oc-name">{l.name}</div><div className="oc-sub">{l.sub}</div>
          <div className={`oc-pct ${l.color}`}>{l.pct}%</div>
          <div className="oc-status-row"><span className={`oc-status ${l.color}`}>{l.status}</span></div>
          <div className="oc-bar"><div className={`oc-fill ${l.color}`} style={{width:`${l.pct}%`}}/></div>
        </div>
      ))}
    </div>
    <div className="chart-box">
      <div className="chart-head"><span><Activity size={16}/> Corp BN — Live Density Graph</span><span className="live-badge"><span className="pulse-dot"/>LIVE FEED</span></div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chartData}><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2196f3" stopOpacity={0.3}/><stop offset="100%" stopColor="#2196f3" stopOpacity={0.02}/></linearGradient></defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/><XAxis dataKey="time" tick={{fontSize:10,fill:'#546e7a'}}/><YAxis domain={[0,100]} tick={{fontSize:10,fill:'#546e7a'}} tickFormatter={v=>`${v}%`}/>
          <Area type="monotone" dataKey="occupancy" stroke="#2196f3" strokeWidth={2} fill="url(#g1)"/>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>);
}

// ── MAP ──
function MapPage() {
  const buildings = [{code:'REC',name:'Rectorate Building',status:'Open',c:'green'},{code:'LIB',name:'Central Library',status:'Open',c:'green'},{code:'LAB-A',name:'Automotive Lab',status:'Open',c:'green'},{code:'CAF',name:'Student Cafeteria',status:'Busy',c:'red'},{code:'EC',name:'Building EC',status:'Open',c:'green'}];
  return (<div className="page">
    <div className="map-head"><div><h1 className="page-title blue-grad">Politehnica Campus Map</h1><p className="page-sub">Find your way across departments and faculty buildings.</p></div><div className="search-box"><Search size={16}/><input placeholder="Find faculty or lab..."/></div></div>
    <div className="map-layout">
      <div className="bldg-list">{buildings.map(b=>(<div key={b.code} className="bldg-item"><span className={`bldg-dot ${b.c}`}/><div><div className="bldg-code">{b.code}</div><div className="bldg-name">{b.name}</div></div><span className={`bldg-status ${b.c}`}>{b.status}</span></div>))}<div className="view-large">🌐 View Large Map</div></div>
      <div className="map-img-wrap"><img src="/campus-map.png" className="map-img" alt="Campus"/><div className="nav-overlay"><Navigation size={32} className="nav-icon-big"/><h3>Live Navigation</h3><p>Select a destination to calculate the fastest walking route across campus.</p><button className="btn-directions">📍 Get Directions</button><div className="ar-link">↗ AR Walkthrough</div></div></div>
    </div>
  </div>);
}

// ── EXAMS ──
function ExamSessions() {
  const exams = [
    {subj:'Mathematical Analysis II',date:'Jan 15, 2025',time:'09:00 AM',loc:'Building A (Rectorate)',room:'Room: A-102',seat:'Row 4, Seat 12',seatC:'red',status:'Upcoming',statC:'green'},
    {subj:'Computer Programming',date:'Jan 18, 2025',time:'14:00 PM',loc:'EC Building',room:'Room: Hall 2',seat:'Row 2, Seat 05',seatC:'red',status:'Upcoming',statC:'green'},
    {subj:'Physics I',date:'Jan 22, 2025',time:'11:30 AM',loc:'Building B',room:'Room: B-204',seat:'Row 8, Seat 21',seatC:'red',status:'Confirmed',statC:'yellow'},
    {subj:'Communication Skills',date:'Jan 25, 2025',time:'10:00 AM',loc:'Library Wing',room:'Room: L-301',seat:'Free Seating',seatC:'red',status:'Registration Open',statC:'blue'},
  ];
  return (<div className="page">
    <h1 className="page-title blue-grad">Exam Session Tracker</h1>
    <p className="page-sub">Winter Session 2024/2025 - Personal Schedule</p>
    <div className="exam-stats"><div className="es-card dark"><div className="es-num">4</div><div className="es-lbl">Total Exams</div></div><div className="es-card"><div className="es-num green-text">12 Days</div><div className="es-lbl">To First Exam</div></div></div>
    <div className="exam-table"><div className="et-header"><span>Subject</span><span>Schedule</span><span>Location</span><span>Seat Assignment</span><span>Status</span></div>
      {exams.map(e=>(<div key={e.subj} className="et-row"><span className="et-subj">{e.subj}</span><span className="et-sched"><span>📅 {e.date}</span><span>🕐 {e.time}</span></span><span className="et-loc"><span>📍 {e.loc}</span><span className="et-room">{e.room}</span></span><span className={`et-seat ${e.seatC}`}># {e.seat}</span><span className={`et-status ${e.statC}`}>{e.status}</span></div>))}
    </div>
    <div className="exam-note">⚠️ <strong>Important Note:</strong> Please arrive at least 15 minutes before the exam starts. You must have your University ID card with you at all times. Use of electronic devices is strictly prohibited.</div>
  </div>);
}

// ── STUDY ROOMS ──
function StudyRooms() {
  const rooms = [{name:'R-301',bldg:'Rectorate',seats:12,avail:4},{name:'EC-11',bldg:'EC Building',seats:20,avail:7},{name:'B-Zone',bldg:'Building B',seats:30,avail:2},{name:'LIB-201',bldg:'Central Library',seats:40,avail:15},{name:'BN-Lab3',bldg:'Corp BN',seats:25,avail:0}];
  return (<div className="page">
    <h1 className="page-title blue-grad">Study Rooms</h1>
    <p className="page-sub">Find available study spaces across campus.</p>
    <div className="study-grid">{rooms.map(r=>(<div key={r.name} className="study-card"><div className="sc-header"><BookOpen size={20}/><span className={`sc-avail ${r.avail>3?'green':r.avail>0?'red':'grey'}`}>{r.avail>0?`${r.avail} left`:'Full'}</span></div><h3>{r.name}</h3><p className="sc-bldg">{r.bldg}</p><div className="sc-seats">Total seats: {r.seats}</div><div className="sc-bar"><div className={`sc-fill ${r.avail>3?'green':r.avail>0?'red':'grey'}`} style={{width:`${((r.seats-r.avail)/r.seats)*100}%`}}/></div></div>))}</div>
  </div>);
}

// ── EVENTS ──
function EventsNews() {
  const events = [
    {type:'FESTIVAL',typC:'festival',name:'POLI Fest 2024',desc:'The largest engineering festival in Romania. Concerts, workshops, and high-tech exhibitions.',time:'10:00 AM - 10:00 PM',loc:'UPB Campus Courtyard',mon:'OCT',day:'25'},
    {type:'ACADEMIC',typC:'academic',name:'SpaceFest Politehnica',desc:'Exploring the frontiers of space technology with ESA and ROSA experts.',time:'09:00 AM',loc:'Rectorate Aula Magna',mon:'NOV',day:'12'},
    {type:'CULTURAL',typC:'cultural',name:'Poli International Fest',desc:'Celebrating diversity! Food, music, and traditions from our international student community.',time:'12:00 PM',loc:'Student Plaza',mon:'OCT',day:'28'},
    {type:'ACADEMIC',typC:'academic',name:'LSAC Hackathon 2024',desc:'Build the next big thing in 24 hours. Prize pool for best innovative solutions.',time:'24h Event',loc:'Corp PR (Automatica)',mon:'NOV',day:'05'},
    {type:'ACADEMIC',typC:'academic',name:'Innovation Hackathon (FILS)',desc:'FILS-specific coding challenge focused on green energy and IoT.',time:'10:00 AM',loc:'Corp BN Lobby',mon:'DEC',day:'01'},
    {type:'SOCIAL',typC:'social',name:'UPB Career Fair',desc:'Connect with the biggest tech companies in Romania for internships and jobs.',time:'10:00 AM',loc:'Main Hall',mon:'OCT',day:'30'},
  ];
  return (<div className="page">
    <div className="ev-top"><div><h1 className="page-title blue-grad">Politehnica Festivals & Events</h1><p className="page-sub">The heartbeat of campus life - from SpaceFest to Poli International Fest.</p></div><button className="btn-add"><Plus size={14}/> Add My Event</button></div>
    <div className="ev-controls"><div className="ev-month"><ChevronLeft size={16}/> <span>October/November 2024</span> <ChevronRight size={16}/></div><div className="filter-tabs"><span className="ftab active">All</span><span className="ftab">Academic</span><span className="ftab">Festival</span><span className="ftab">Cultural</span><span className="ftab">Social</span></div></div>
    <div className="ev-grid">{events.map(e=>(<div key={e.name} className="ev-card"><div className="evc-top"><span className={`ev-type ${e.typC}`}>{e.type}</span><div className="ev-date-box"><span className="ev-mon">{e.mon}</span><span className="ev-day">{e.day}</span></div></div><h3 className="evc-name">{e.name}</h3><p className="evc-desc">{e.desc}</p><hr className="evc-hr"/><div className="evc-info"><span>🕐 {e.time}</span><span>📍 {e.loc}</span></div><button className="btn-attend">MARK ATTENDANCE</button></div>))}</div>
  </div>);
}

// ── CAMPUS ASSISTANT ──
function CampusAssistant() {
  return (<div className="page">
    <div className="chat-container">
      <div className="chat-header"><div className="chat-icon">🤖</div><div><h2>AI Campus Assistant</h2><p>Intelligent support for campus queries</p></div></div>
      <div className="chat-body"><div className="chat-msg bot"><div className="chat-avatar">🤖</div><div className="chat-bubble">Hello! I'm your Politehnica Campus Assistant. I can help you with building locations, professor office hours, exam schedules, and more. How can I help you today?</div></div></div>
      <div className="chat-input-area"><input className="chat-input" placeholder="Ask about buildings, hours, services..."/><button className="chat-send"><Send size={18}/></button></div>
      <div className="chat-disclaimer">Our AI assistant can provide general info. For emergencies, contact Campus Security.</div>
    </div>
  </div>);
}

// ── SERVICE DIRECTORY ──
function ServiceDirectory() {
  const services = [
    {icon:'💬',name:'FILS Secretariat',url:'fils.upb.ro/ro/contact',desc:'Administrative support, documents, and student records for all sections (EN, FR, DE).',phone:'+40 21 402 9113',email:'secretariat.fils@upb.ro',hours:'Mon-Thu: 12:00-14:00'},
    {icon:'👥',name:'LSAC (Student League)',url:'lsacbucuresti.ro',desc:'Student representation, organizing events like HackIT and LSAC Hackathon.',phone:'+40 (LSAC) Info',email:'contact@lsacbucuresti.ro',hours:'Mon-Fri: 10:00-18:00'},
    {icon:'💻',name:'FILS IT & Labs',url:'fils.upb.ro',desc:'Support for laboratory accounts, software licenses, and Corp BN networking.',phone:'+40 21 402 9234',email:'admin.it@fils.upb.ro',hours:'Mon-Fri: 09:00-17:00'},
    {icon:'🌐',name:'Erasmus+ FILS Office',url:'fils.upb.ro/ro/erasmus',desc:'International mobility programs, exchange student support, and learning agreements.',phone:'+40 21 402 9284',email:'erasmus@fils.upb.ro',hours:'Tue, Thu: 10:00-12:00'},
    {icon:'📚',name:'UPB Central Library',url:'library.pub.ro',desc:'Access to digital databases, reading rooms, and physical book rentals.',phone:'+40 21 402 9233',email:'biblioteca@upb.ro',hours:'Open Daily 08:30-20:00'},
    {icon:'🛡️',name:'Campus Security',url:'upb.ro',desc:'24/7 security services and emergency intervention in UPB campus.',phone:'+40 21 402 9100',email:'securitate@upb.ro',hours:'24/7 Availability'},
  ];
  return (<div className="page">
    <h1 className="page-title blue-grad">Service Directory</h1>
    <p className="page-sub">Official contact points for the Faculty of Engineering in Foreign Languages.</p>
    <div className="dir-grid">{services.map(s=>(<div key={s.name} className="dir-card"><div className="dc-head"><div className="dc-icon">{s.icon}</div><div><h3>{s.name}</h3><span className="dc-url">{s.url}</span></div></div><p className="dc-desc">{s.desc}</p><div className="dc-info"><div>📞 <strong>{s.phone}</strong></div><div>✉️ {s.email}</div><div>🕐 {s.hours}</div></div><button className="btn-portal">🌐 OFFICIAL PORTAL</button></div>))}</div>
  </div>);
}

// ── MAIN APP ──
export default function App() {
  const [page, setPage] = useState('dashboard');
  const pages = {dashboard:<Dashboard setPage={setPage}/>,poliflow:<PoliFlowAI/>,map:<MapPage/>,exams:<ExamSessions/>,study:<StudyRooms/>,events:<EventsNews/>,assistant:<CampusAssistant/>,directory:<ServiceDirectory/>};
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo"><div className="logo-icon">💬</div><div className="logo-text"><strong>Politehnica</strong><br/>Connect</div></div>
        <div className="nav-label">Campus Navigation</div>
        {NAV.map(n=>{const I=n.icon;return(<div key={n.id} className={`nav-item${page===n.id?' active':''}`} onClick={()=>setPage(n.id)}><I size={16}/><span>{n.label}</span></div>);})}
      </aside>
      <main className="main-content">{pages[page]}</main>
      <footer className="app-footer"><span>© 4 Politehnica University</span></footer>
    </div>
  );
}
