import React, { useState, useMemo } from 'react';
import {
  Search,
  PlusCircle,
  Bell,
  User,
  Calendar,
  Clock,
  X,
  ChevronRight,
  Filter,
  Check,
  Zap,
  Briefcase,
  Store,
  FileText,
  Settings,
  LogOut,
  Sparkles,
  MapPin,
  CircleDollarSign,
  Trophy,
  Copy
} from 'lucide-react';

// --- Constants ---
const REGIONS = ["강남구", "서초구", "송파구", "마포구", "영등포구", "성동구", "분당구"];
const TIME_SLOTS = ["오전 (07-12시)", "오후 (12-18시)", "저녁 (18-22시)"];
const DAYS = ["월", "화", "수", "목", "금", "토", "일"];
const WORK_TYPES = [
  { id: 'sub', label: '대타/급구', color: 'bg-red-500', text: 'text-red-500', bg: 'bg-red-50' },
  { id: 'short', label: '단기', color: 'bg-blue-500', text: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'regular', label: '정규직', color: 'bg-green-600', text: 'text-green-600', bg: 'bg-green-50' }
];

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [view, setView] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, sub, short, regular

  // --- Post Form State ---
  const [postWorkType, setPostWorkType] = useState('sub');
  const [formTitle, setFormTitle] = useState('');
  const [formCenter, setFormCenter] = useState('');
  const [formRegion, setFormRegion] = useState(REGIONS[0]);
  const [formPay, setFormPay] = useState('');

  // User Integrated Data
  const [user, setUser] = useState({
    id: 'user_123',
    name: '이수진',
    phone: '010-1234-5678',
    resume: {
      intro: '5년차 재활 전문 강사입니다. 꼼꼼하게 수업합니다.',
      career: 'A 필라테스 전임 (2021-2023), B 요가 대강 경험 다수',
      preferredTypes: ['sub', 'regular']
    },
    store: {
      name: '수진 필라테스 스튜디오',
      address: '서울시 서초구 서초대로 123'
    },
    settings: {
      notifyRegions: ["강남구", "서초구"],
      notifyTypes: ['sub', 'regular'],
      isPushEnabled: true
    }
  });

  const [jobs, setJobs] = useState([
    {
      id: 1,
      type: 'sub',
      center: '린 필라테스 서초',
      title: '내일(목) 오전 대강 급구',
      days: ['목'],
      timeSlot: '오전 (07-12시)',
      pay: '35,000원',
      location: '서초구',
      applicants: []
    },
    {
      id: 2,
      type: 'regular',
      center: '바디랩스 잠실',
      title: '오후 전임 강사님 모십니다 (경력직)',
      days: ['월', '화', '수', '목', '금'],
      timeSlot: '오후 (12-18시)',
      pay: '비율제 (5:5)',
      location: '송파구',
      experience: '1년 이상',
      applicants: []
    },
    {
      id: 3,
      type: 'short',
      center: '필라테스 퀸 망원',
      title: '2주간 저녁 대강 가능하신 분',
      days: ['월', '수'],
      timeSlot: '저녁 (18-22시)',
      pay: '40,000원',
      location: '마포구',
      applicants: []
    }
  ]);

  const [selectedJob, setSelectedJob] = useState(null);

  // --- Logic ---
  const handleLogin = () => {
    setIsLoggedIn(true);
    setView('home');
  };

  const handleQuickApply = (jobId) => {
    setJobs(prev => prev.map(job => {
      if (job.id === jobId) {
        if (job.applicants.some(a => a.id === user.id)) return job;
        return {
          ...job,
          applicants: [...job.applicants, { ...user, appliedAt: new Date().toLocaleTimeString() }]
        };
      }
      return job;
    }));
    alert('프로필 정보로 즉시 지원되었습니다!');
  };

  const loadMyStoreInfo = () => {
    if (user.store.name) {
      setFormCenter(user.store.name);
      // 주소에서 '구' 단위 추출 시도 (간단한 예시)
      const foundRegion = REGIONS.find(r => user.store.address.includes(r));
      if (foundRegion) setFormRegion(foundRegion);

      // 불러오기 알림 (Custom Toast 느낌)
      const btn = document.getElementById('load-store-btn');
      if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="flex items-center gap-1 text-green-600"><Check size={14}/> 불러오기 완료!</span>';
        setTimeout(() => { btn.innerHTML = originalText; }, 2000);
      }
    } else {
      alert('등록된 내 매장이 없습니다. 프로필 > 내 매장 관리에서 먼저 등록해주세요.');
    }
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchSearch = job.title.includes(searchQuery) || job.center.includes(searchQuery) || job.location.includes(searchQuery);
      const matchFilter = filterType === 'all' || job.type === filterType;
      return matchSearch && matchFilter;
    });
  }, [jobs, searchQuery, filterType]);

  // --- Sub-Views ---
  const renderProfileMenu = () => (
    <div className="space-y-6 animate-in fade-in duration-300">
      <section className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-indigo-100">
          {user.name[0]}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold">{user.name} 회원님</h3>
          <p className="text-sm text-slate-400 font-medium">환영합니다!</p>
        </div>
        <button onClick={() => setIsLoggedIn(false)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
          <LogOut size={20} />
        </button>
      </section>

      <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-100">
        <button onClick={() => setView('resume')} className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center"><FileText size={20} /></div>
            <div className="text-left">
              <p className="font-bold text-slate-800">이력서 및 희망 조건</p>
              <p className="text-xs text-slate-400">경력 사항 및 구직 형태 설정</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </button>
        <button onClick={() => setView('store')} className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center"><Store size={20} /></div>
            <div className="text-left">
              <p className="font-bold text-slate-800">내 매장 관리</p>
              <p className="text-xs text-slate-400">센터 정보 및 공고 등록용</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </button>
        <button onClick={() => setView('settings')} className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-500 rounded-xl flex items-center justify-center"><Settings size={20} /></div>
            <div className="text-left">
              <p className="font-bold text-slate-800">알림 및 설정</p>
              <p className="text-xs text-slate-400">관심 지역 알림 설정</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </button>
      </div>
    </div>
  );

  // --- Main Render ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
        <div className="w-full max-w-md space-y-12 text-center">
          <div className="space-y-4">
            <div className="w-24 h-24 bg-indigo-600 rounded-[32px] mx-auto flex items-center justify-center shadow-2xl shadow-indigo-200 rotate-12">
              <Sparkles className="text-white" size={48} />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter italic uppercase">Pilacon</h1>
            <p className="text-slate-400 font-medium">필라테스 강사 구인구직의 모든 것</p>
          </div>
          <div className="space-y-4">
            <button
              onClick={handleLogin}
              className="w-full py-5 bg-indigo-600 text-white rounded-[24px] font-bold text-lg shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all active:scale-95"
            >
              <Zap size={20} fill="currentColor" /> 간편 로그인하기
            </button>
            <p className="text-xs text-slate-300 leading-relaxed italic">"지금 바로 대강 공고를 확인해보세요!"</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-28 font-sans antialiased">
      {/* Navbar */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-xl mx-auto px-5 h-16 flex items-center justify-between">
          <h1 onClick={() => { setView('home'); setFilterType('all'); }} className="text-xl font-black text-indigo-600 tracking-tighter cursor-pointer">PILACON</h1>
          <button onClick={() => setView('profile')} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
            <Bell size={22} />
          </button>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-5 py-6">
        {view === 'home' && (
          <div className="space-y-6">
            {/* Search and Category Filter */}
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex-1 relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="지역, 센터명 검색"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-transparent border-none outline-none text-sm font-medium"
                  />
                </div>
                <button className="p-3 bg-slate-50 rounded-xl text-slate-400"><Filter size={18} /></button>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                <button
                  onClick={() => setFilterType('all')}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-bold transition-all ${filterType === 'all' ? 'bg-slate-900 text-white shadow-md' : 'bg-white text-slate-400 border border-slate-100'}`}
                >전체</button>
                {WORK_TYPES.map(type => (
                  <button
                    key={type.id}
                    onClick={() => setFilterType(type.id)}
                    className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-bold transition-all ${filterType === type.id ? `${type.color} text-white shadow-md` : 'bg-white text-slate-400 border border-slate-100'}`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* List */}
            <div className="space-y-4">
              <h3 className="font-bold text-lg text-slate-800 px-1">맞춤 공고</h3>
              {filteredJobs.length > 0 ? filteredJobs.map(job => {
                const typeInfo = WORK_TYPES.find(t => t.id === job.type);
                return (
                  <div key={job.id} className="bg-white rounded-[28px] p-5 shadow-sm border border-slate-50 group hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div className="space-y-2">
                        <div className="flex gap-2 items-center">
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded ${typeInfo.bg} ${typeInfo.text}`}>
                            {typeInfo.label}
                          </span>
                          <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded uppercase">{job.location}</span>
                        </div>
                        <h4 className="font-bold text-slate-900 leading-tight">{job.title}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium italic">
                          <Store size={12} /> {job.center}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-black text-indigo-600 block">{job.pay}</span>
                        {job.experience && <span className="text-[10px] text-slate-300 font-bold">{job.experience}</span>}
                      </div>
                    </div>
                    <div className="flex gap-2 mt-5">
                      <button onClick={() => setSelectedJob(job)} className="flex-1 py-3.5 bg-slate-50 text-slate-600 rounded-2xl text-xs font-bold hover:bg-slate-100 transition-colors">상세보기</button>
                      <button onClick={() => handleQuickApply(job.id)} className="flex-2 py-3.5 bg-indigo-600 text-white rounded-2xl text-xs font-bold shadow-lg shadow-indigo-50 flex items-center justify-center gap-1.5 hover:bg-indigo-700 transition-all active:scale-95 px-6">
                        <Zap size={14} fill="currentColor" /> 딸깍 지원
                      </button>
                    </div>
                  </div>
                );
              }) : (
                <div className="text-center py-20">
                  <p className="text-slate-300 font-medium">해당하는 공고가 없습니다.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {view === 'write' && (
          <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black flex items-center gap-3">
                <PlusCircle className="text-indigo-600" size={28} /> 구인글 작성
              </h2>
              {/* Load Store Button */}
              <button
                id="load-store-btn"
                onClick={loadMyStoreInfo}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black hover:bg-indigo-100 transition-all active:scale-95 shadow-sm"
              >
                <Copy size={12} /> 내 매장 불러오기
              </button>
            </div>

            {/* Work Type Selection */}
            <div className="mb-8">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1 block mb-3">근무 형태 선택</label>
              <div className="grid grid-cols-3 gap-2">
                {WORK_TYPES.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setPostWorkType(t.id)}
                    className={`py-3 rounded-2xl text-xs font-bold border-2 transition-all ${postWorkType === t.id ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-50 bg-slate-50 text-slate-400'}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">공고 제목</label>
                <input
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder={postWorkType === 'regular' ? "예: 전임 강사님을 정중히 모십니다" : "예: 화요일 오전 대강 구합니다"}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">센터명</label>
                <input
                  value={formCenter}
                  onChange={(e) => setFormCenter(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="센터 이름을 입력해주세요"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">지역</label>
                  <select
                    value={formRegion}
                    onChange={(e) => setFormRegion(e.target.value)}
                    className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 outline-none appearance-none"
                  >
                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">급여</label>
                  <input
                    value={formPay}
                    onChange={(e) => setFormPay(e.target.value)}
                    className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 outline-none"
                    placeholder={postWorkType === 'regular' ? "비율 또는 월급" : "시급 입력"}
                  />
                </div>
              </div>

              {/* Conditional Fields: Regular Job */}
              {postWorkType === 'regular' ? (
                <div className="space-y-6 pt-2">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">근무 요일</label>
                    <div className="flex gap-2">
                      {['주 3일', '주 4일', '주 5일', '협의'].map(d => (
                        <button key={d} type="button" className="flex-1 py-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 border border-transparent hover:border-indigo-100 transition-all">{d}</button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">경력 조건</label>
                    <select className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 outline-none">
                      <option>경력 무관</option>
                      <option>1년 이상</option>
                      <option>3년 이상</option>
                    </select>
                  </div>
                </div>
              ) : (
                /* Conditional Fields: Sub/Short Term */
                <div className="space-y-6 pt-2">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">시간대</label>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map(t => (
                        <button key={t} type="button" className="py-3 bg-slate-50 rounded-xl text-[10px] font-bold text-slate-500 border border-transparent">{t.split(' ')[0]}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">상세 내용 (메모)</label>
                <textarea className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 resize-none" rows="3" placeholder="추가 전달 사항을 적어주세요." />
              </div>

              <button type="button" onClick={() => setView('home')} className="w-full py-5 bg-indigo-600 text-white rounded-[24px] font-black shadow-xl shadow-indigo-100 active:scale-95 transition-all mt-4">공고 등록하기</button>
            </form>
          </div>
        )}

        {view === 'profile' && renderProfileMenu()}

        {/* Sub-Views for Profile Menu */}
        {view === 'resume' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <button onClick={() => setView('profile')} className="flex items-center gap-2 text-slate-400 font-bold mb-4">
              <ChevronRight size={18} className="rotate-180" /> 프로필 메뉴로
            </button>
            <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 space-y-8">
              <h2 className="text-2xl font-black flex items-center gap-3"><FileText className="text-blue-500" /> 이력서 및 희망 조건</h2>

              <div className="space-y-4">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">희망 근무 형태 (복수 선택)</p>
                <div className="grid grid-cols-3 gap-2">
                  {WORK_TYPES.map(t => (
                    <button
                      key={t.id}
                      onClick={() => {
                        const next = user.resume.preferredTypes.includes(t.id)
                          ? user.resume.preferredTypes.filter(x => x !== t.id)
                          : [...user.resume.preferredTypes, t.id];
                        setUser({ ...user, resume: { ...user.resume, preferredTypes: next } });
                      }}
                      className={`py-3 rounded-2xl text-xs font-bold border-2 transition-all ${user.resume.preferredTypes.includes(t.id) ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-50 bg-slate-50 text-slate-400'}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">경력 및 자격 사항</label>
                  <textarea defaultValue={user.resume.career} className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 outline-none focus:ring-2 focus:ring-blue-500 resize-none" rows="5" />
                </div>
                <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold">저장하기</button>
              </div>
            </section>
          </div>
        )}

        {view === 'store' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <button onClick={() => setView('profile')} className="flex items-center gap-2 text-slate-400 font-bold mb-4">
              <ChevronRight size={18} className="rotate-180" /> 프로필 메뉴로
            </button>
            <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black flex items-center gap-3"><Store className="text-amber-500" /> 내 매장 관리</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">센터 명칭</label>
                  <input defaultValue={user.store.name} onChange={(e) => setUser({ ...user, store: { ...user.store, name: e.target.value } })} className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 outline-none focus:ring-2 focus:ring-amber-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">위치 정보</label>
                  <input defaultValue={user.store.address} onChange={(e) => setUser({ ...user, store: { ...user.store, address: e.target.value } })} className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 outline-none focus:ring-2 focus:ring-amber-500" placeholder="예: 서울시 서초구 서초대로 123" />
                </div>
                <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold">센터 정보 저장</button>
              </div>
            </section>
          </div>
        )}

        {view === 'settings' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <button onClick={() => setView('profile')} className="flex items-center gap-2 text-slate-400 font-bold mb-4">
              <ChevronRight size={18} className="rotate-180" /> 프로필 메뉴로
            </button>
            <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 space-y-8">
              <h2 className="text-2xl font-black flex items-center gap-3"><Bell className="text-indigo-500" /> 맞춤 알림 설정</h2>
              <div className="space-y-6">
                <div className="space-y-3">
                  <p className="text-sm font-bold text-slate-600">알림 받을 지역</p>
                  <div className="flex flex-wrap gap-2">
                    {REGIONS.map(r => (
                      <button key={r} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${user.settings.notifyRegions.includes(r) ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-400'}`}>{r}</button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between p-5 bg-indigo-50 rounded-2xl">
                  <div className="space-y-0.5">
                    <p className="text-sm font-black text-indigo-700">실시간 푸시 알림</p>
                    <p className="text-[10px] text-indigo-400 font-medium">내 조건에 맞는 공고 즉시 알림</p>
                  </div>
                  <div className="w-12 h-6 bg-indigo-600 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Floating Menu */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/90 backdrop-blur-2xl border border-slate-200 h-20 rounded-[40px] flex items-center justify-around shadow-[0_25px_60px_rgba(79,70,229,0.25)] z-50 px-8">
        <button onClick={() => setView('home')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${view === 'home' ? 'text-indigo-600 scale-110' : 'text-slate-300 hover:text-slate-500'}`}>
          <Search size={24} strokeWidth={view === 'home' ? 3 : 2} />
          <span className="text-[10px] font-black uppercase tracking-tighter">탐색</span>
        </button>
        <button
          onClick={() => setView('write')}
          className="w-14 h-14 bg-indigo-600 text-white rounded-3xl flex items-center justify-center shadow-lg shadow-indigo-100 -mt-10 border-4 border-slate-50 active:scale-90 transition-all hover:rotate-90 duration-300"
        >
          <PlusCircle size={28} />
        </button>
        <button onClick={() => setView('profile')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${['profile', 'resume', 'store', 'settings'].includes(view) ? 'text-indigo-600 scale-110' : 'text-slate-300 hover:text-slate-500'}`}>
          <User size={24} strokeWidth={['profile', 'resume', 'store', 'settings'].includes(view) ? 3 : 2} />
          <span className="text-[10px] font-black uppercase tracking-tighter">프로필</span>
        </button>
      </nav>

      {/* Detail Overlay */}
      {selectedJob && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-end justify-center px-4 pb-4 animate-in fade-in">
          <div className="bg-white w-full max-w-md rounded-[40px] p-8 shadow-2xl animate-in slide-in-from-bottom duration-500">
            <div className="flex justify-between mb-4">
              <span className={`text-[10px] font-black px-3 py-1 rounded-lg tracking-widest ${WORK_TYPES.find(t => t.id === selectedJob.type).bg} ${WORK_TYPES.find(t => t.id === selectedJob.type).text}`}>
                {WORK_TYPES.find(t => t.id === selectedJob.type).label}
              </span>
              <button onClick={() => setSelectedJob(null)} className="p-2 bg-slate-100 rounded-full text-slate-400 hover:bg-slate-200 transition-colors"><X size={18} /></button>
            </div>
            <h2 className="text-2xl font-black mb-1 leading-tight">{selectedJob.title}</h2>
            <p className="text-slate-400 font-medium mb-8 italic flex items-center gap-1.5"><Store size={14} /> {selectedJob.center}</p>

            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                <Calendar className="text-indigo-500" size={20} />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-black uppercase">근무 요일</span>
                  <span className="text-sm font-bold text-slate-700">{selectedJob.days.join(', ')}요일</span>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                <CircleDollarSign className="text-green-500" size={20} />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-black uppercase">급여 조건</span>
                  <span className="text-sm font-bold text-slate-700">{selectedJob.pay}</span>
                </div>
              </div>
              {selectedJob.experience && (
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border-2 border-indigo-50">
                  <Trophy className="text-amber-500" size={20} />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 font-black uppercase">필요 경력</span>
                    <span className="text-sm font-bold text-slate-700">{selectedJob.experience}</span>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => { handleQuickApply(selectedJob.id); setSelectedJob(null); }}
              className="w-full py-5 bg-indigo-600 text-white rounded-[28px] font-black flex items-center justify-center gap-2 shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
            >
              <Zap size={20} fill="currentColor" /> {selectedJob.type === 'regular' ? '정규직 즉시 지원' : '딸깍 즉시 지원'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;