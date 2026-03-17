import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Sparkles,
  Loader2,
  Award,
  Zap,
  ArrowRight,
  Brain,
  ClipboardCheck,
  Home,
  BookOpen,
  Settings,
  User,
  Bell,
  Search,
  RefreshCw,
  Play,
  Lock,
  Users,
  Code,
  Database,
  Briefcase,
  GraduationCap,
  ArrowLeftRight,
  LineChart,
  Compass,
  Trophy,
  Clock,
  Star,
  X,
  Mail,
  Send,
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
  PenLine,
  Eye,
  Download,
  BarChart3,
  Layers,
  LogOut,
  Lightbulb,
  Rocket,
  Activity,
  ChevronDown,
  ExternalLink,
  Filter,
  Calendar,
  Shield
} from 'lucide-react';

// ============================================
// CONSTANTS
// ============================================

const VIEWS = {
  LANDING: 'landing',
  LOGIN: 'login',
  SIGNUP: 'signup',
  ONBOARDING: 'onboarding',
  CALIBRATING: 'calibrating',
  DASHBOARD: 'dashboard',
  SIMULATIONS: 'simulations',
  MY_PATH: 'my_path',
  SKILLS: 'skills',
  PORTFOLIO: 'portfolio',
  SETTINGS: 'settings',
  SIM_FEATURE_PRD: 'sim_feature_prd',
  SIM_STAKEHOLDER_EMAIL: 'sim_stakeholder_email',
  SIM_PRD_DRAFT: 'sim_prd_draft'
};

const ONBOARDING_STEPS = {
  ROLE: 0,
  PAIN_POINT: 1,
  TOOLS: 2,
  EXPERIENCE: 3,
  GOALS: 4
};

// ============================================
// LANDING PAGE
// ============================================

const LandingPage = ({ onGetStarted, onLogin }) => {
  const [animate, setAnimate] = useState(false);
  const howItWorksRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  const scrollToHowItWorks = () => {
    howItWorksRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Mentorship',
      description: 'Get real-time, contextual feedback on your PM work from an AI mentor that evaluates your thinking like a senior PM would.'
    },
    {
      icon: PenLine,
      title: 'Practice Real Scenarios',
      description: 'Write acceptance criteria, draft stakeholder emails, and tackle the actual work PMs do every day.'
    },
    {
      icon: Compass,
      title: 'Personalized Learning Path',
      description: 'A diagnostic calibrates your experience level and builds a custom curriculum targeting your specific skill gaps.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-teal-50/30">
      {/* Nav */}
      <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
            <Zap className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Aptos</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onLogin}
            className="px-5 py-2.5 text-slate-600 text-sm font-semibold hover:text-slate-900 transition-colors duration-200"
          >
            Log In
          </button>
          <button
            onClick={onGetStarted}
            className="px-5 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-slate-800 transition-colors duration-200"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className={`max-w-3xl mx-auto text-center transform transition-all duration-700 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-50 border border-teal-200 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span className="text-sm font-medium text-teal-700">AI-Powered PM Training</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Stop Watching.
            <br />
            <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
              Start Doing.
            </span>
          </h1>

          <p className="text-lg text-slate-500 max-w-xl mx-auto mb-10 leading-relaxed">
            Interactive AI mentorship for product managers. Practice writing real deliverables, get instant expert feedback, and build the skills that actually matter.
          </p>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="px-8 py-3.5 bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-teal-500 hover:to-emerald-500 shadow-lg shadow-teal-500/20 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={scrollToHowItWorks} className="px-8 py-3.5 border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all duration-200 flex items-center gap-2">
              <Eye className="w-4 h-4" />
              See How It Works
            </button>
          </div>
        </div>
      </section>

      {/* Social proof bar */}
      <section className="border-y border-slate-100 bg-teal-50/30 py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div className={`transform transition-all duration-500 delay-200 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="text-3xl font-bold text-slate-900 tracking-tight">2,400+</div>
              <div className="text-sm text-slate-500 mt-1">PMs Trained</div>
            </div>
            <div className={`transform transition-all duration-500 delay-300 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="text-3xl font-bold text-slate-900 tracking-tight">15+</div>
              <div className="text-sm text-slate-500 mt-1">Real-World Simulations</div>
            </div>
            <div className={`transform transition-all duration-500 delay-400 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="text-3xl font-bold text-slate-900 tracking-tight">4.9/5</div>
              <div className="text-sm text-slate-500 mt-1">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section ref={howItWorksRef} className="py-24 bg-gradient-to-b from-transparent via-teal-50/40 to-transparent">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-4">How It Works</h2>
            <p className="text-slate-500 max-w-lg mx-auto">Three simple steps to accelerate your PM career</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ClipboardCheck, num: '01', title: 'Assess Your Level', desc: 'Our adaptive onboarding calibrates your experience level and identifies your specific skill gaps.' },
              { icon: PenLine, num: '02', title: 'Practice Real Scenarios', desc: 'Work through interactive simulations based on actual PM challenges with instant AI feedback.' },
              { icon: Trophy, num: '03', title: 'Build Your Portfolio', desc: 'Track your progress, develop your skills, and export a professional PM portfolio.' }
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className={`relative bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 transform ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: `${300 + i * 150}ms` }}>
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-teal-50 text-teal-600 font-bold text-sm mb-4">{step.num}</div>
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center mb-5">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-4">
            Learn PM by doing PM work
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            No more passive video courses. Aptos puts you in the driver's seat with hands-on simulations and real-time AI coaching.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-8 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 transform ${
                  animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${400 + index * 150}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
            Ready to level up your PM skills?
          </h2>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">
            Join thousands of product managers who are building real skills through practice.
          </p>
          <button
            onClick={onGetStarted}
            className="px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-teal-400 hover:to-emerald-400 shadow-lg shadow-teal-500/25 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 mx-auto"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

// ============================================
// LOGIN PAGE
// ============================================

const LoginPage = ({ onLogin, onGoToSignUp }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError('');
    setLoading(true);
    setTimeout(() => {
      if (email.includes('@') && password.length >= 6) {
        onLogin();
      } else if (!email.includes('@')) {
        setError('Please enter a valid email address.');
        setLoading(false);
      } else {
        setError('Password must be at least 6 characters.');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen auth-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">Aptos</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">Welcome back</h1>
          <p className="text-slate-500">Log in to continue your PM journey</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-200 p-8">
          <div className="space-y-5">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                placeholder="alex@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && email && password && handleLogin()}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                placeholder="Enter your password"
              />
            </div>
            <button
              onClick={handleLogin}
              disabled={!email.trim() || !password.trim() || loading}
              className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                email.trim() && password.trim() && !loading
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:from-teal-500 hover:to-emerald-500 shadow-lg shadow-teal-500/20 hover:-translate-y-0.5'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</>
              ) : (
                <><ArrowRight className="w-4 h-4" /> Log In</>
              )}
            </button>
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{' '}
              <button onClick={onGoToSignUp} className="text-teal-600 font-medium hover:text-teal-700 transition-colors">
                Sign up
              </button>
            </p>
          </div>
        </div>
        <p className="text-center text-xs text-slate-400 mt-6">
          Demo: any email with @ and password 6+ characters
        </p>
      </div>
    </div>
  );
};

// ============================================
// SIGN UP PAGE
// ============================================

const SignUpPage = ({ onSignUp, onGoToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isValid = name.trim() && email.trim() && password.trim();

  return (
    <div className="min-h-screen auth-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">Aptos</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">Create your account</h1>
          <p className="text-slate-500">Start your free PM training journey</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-200 p-8">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                placeholder="Alex Chen"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                placeholder="alex@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                placeholder="Create a password"
              />
            </div>

            <button
              onClick={() => isValid && onSignUp()}
              disabled={!isValid}
              className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                isValid
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:from-teal-500 hover:to-emerald-500 shadow-lg shadow-teal-500/20 hover:-translate-y-0.5'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              Create Account
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              Already have an account?{' '}
              <button onClick={onGoToLogin} className="text-teal-600 font-medium hover:text-teal-700 transition-colors">
                Log in
              </button>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          By creating an account, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

// ============================================
// ONBOARDING COMPONENTS
// ============================================

const OnboardingStep = ({ step, userProfile, setUserProfile, onNext, onBack }) => {
  const [selected, setSelected] = useState(
    step === ONBOARDING_STEPS.ROLE ? userProfile.role :
    step === ONBOARDING_STEPS.PAIN_POINT ? userProfile.painPoint :
    step === ONBOARDING_STEPS.TOOLS ? userProfile.tools :
    step === ONBOARDING_STEPS.EXPERIENCE ? userProfile.experience :
    userProfile.goals
  );

  const handleSelect = (value) => {
    if (step === ONBOARDING_STEPS.TOOLS || step === ONBOARDING_STEPS.GOALS) {
      if (selected.includes(value)) {
        setSelected(selected.filter(t => t !== value));
      } else {
        setSelected([...selected, value]);
      }
    } else {
      setSelected(value);
    }
  };

  const handleNext = () => {
    if (step === ONBOARDING_STEPS.ROLE) {
      setUserProfile(prev => ({ ...prev, role: selected }));
    } else if (step === ONBOARDING_STEPS.PAIN_POINT) {
      setUserProfile(prev => ({ ...prev, painPoint: selected }));
    } else if (step === ONBOARDING_STEPS.TOOLS) {
      setUserProfile(prev => ({ ...prev, tools: selected }));
    } else if (step === ONBOARDING_STEPS.EXPERIENCE) {
      setUserProfile(prev => ({ ...prev, experience: selected }));
    } else {
      setUserProfile(prev => ({ ...prev, goals: selected }));
    }
    onNext();
  };

  const isValid = (step === ONBOARDING_STEPS.TOOLS || step === ONBOARDING_STEPS.GOALS) ? selected.length > 0 : selected;

  const stepContent = {
    [ONBOARDING_STEPS.ROLE]: {
      title: "What describes your current stage?",
      subtitle: "This helps us calibrate the difficulty of your simulations.",
      options: [
        { id: 'aspiring', label: 'Aspiring PM', description: 'Looking to break into product management', icon: GraduationCap },
        { id: 'junior', label: 'Junior PM', description: '0-2 years of PM experience', icon: Briefcase },
        { id: 'switching', label: 'Switching Careers', description: 'Transitioning from another role', icon: ArrowLeftRight },
        { id: 'senior', label: 'Senior PM', description: '3+ years, leveling up skills', icon: Trophy }
      ]
    },
    [ONBOARDING_STEPS.PAIN_POINT]: {
      title: "Where do you feel most unsure?",
      subtitle: "We'll prioritize simulations that address your knowledge gaps.",
      options: [
        { id: 'technical', label: 'Technical Specs', description: 'Writing PRDs, API requirements, technical trade-offs', icon: Code },
        { id: 'stakeholder', label: 'Stakeholder Management', description: 'Executive communication, alignment, politics', icon: Users },
        { id: 'strategy', label: 'Product Strategy', description: 'Roadmaps, market analysis, competitive positioning', icon: Target },
        { id: 'analytics', label: 'Data & Analytics', description: 'Metrics, KPIs, A/B testing, data-driven decisions', icon: Database }
      ]
    },
    [ONBOARDING_STEPS.TOOLS]: {
      title: "Which tools do you use?",
      subtitle: "Select all that apply. We'll tailor examples to your workflow.",
      multiSelect: true,
      options: [
        { id: 'jira', label: 'Jira', description: 'Issue tracking & agile boards' },
        { id: 'linear', label: 'Linear', description: 'Modern project management' },
        { id: 'notion', label: 'Notion', description: 'Documentation & wikis' },
        { id: 'sql', label: 'SQL', description: 'Database querying' },
        { id: 'figma', label: 'Figma', description: 'Design collaboration' },
        { id: 'amplitude', label: 'Amplitude/Mixpanel', description: 'Product analytics' }
      ]
    },
    [ONBOARDING_STEPS.EXPERIENCE]: {
      title: "How would you handle this?",
      subtitle: "This helps us understand your current PM thinking level.",
      scenario: "Your CEO wants Feature X shipped in 2 weeks, but engineering estimates 6 weeks. What's your first move?",
      options: [
        { id: 'negotiate', label: 'Negotiate Timeline', description: 'Push back on the deadline and ask for more time from leadership', icon: Users },
        { id: 'cut_scope', label: 'Cut Scope', description: 'Work with engineering to reduce feature scope to hit the deadline', icon: Target },
        { id: 'phased', label: 'Propose Phased Launch', description: 'Create a phased plan — MVP in 2 weeks, full feature later', icon: Rocket },
        { id: 'escalate', label: 'Escalate to Manager', description: 'Bring the conflict to your manager for guidance and resolution', icon: AlertTriangle }
      ]
    },
    [ONBOARDING_STEPS.GOALS]: {
      title: "What do you want to achieve?",
      subtitle: "Select your top priorities. We'll tailor your learning path.",
      multiSelect: true,
      options: [
        { id: 'land_role', label: 'Land a PM Role', description: 'Break into product management' },
        { id: 'write_prds', label: 'Write Better PRDs', description: 'Master product requirements documents' },
        { id: 'stakeholder_comm', label: 'Stakeholder Communication', description: 'Improve executive communication skills' },
        { id: 'build_portfolio', label: 'Build a PM Portfolio', description: 'Create artifacts to showcase your skills' },
        { id: 'data_decisions', label: 'Data-Driven Decisions', description: 'Master metrics, KPIs, and A/B testing' },
        { id: 'level_up', label: 'Level Up to Senior PM', description: 'Develop senior-level strategic thinking' }
      ]
    }
  };

  const content = stepContent[step];

  return (
    <div className="min-h-screen auth-bg flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-lg shadow-slate-200/60 p-8 max-w-2xl w-full">
        {/* Progress indicator */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            {[0, 1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  s < step ? 'bg-teal-500 text-white' :
                  s === step ? 'bg-teal-50 border-2 border-teal-500 text-teal-600' :
                  'bg-slate-100 text-slate-400'
                }`}>
                  {s < step ? <CheckCircle2 className="w-4 h-4" /> : s + 1}
                </div>
                {s < 4 && (
                  <div className={`w-8 h-0.5 mx-1 transition-all duration-300 ${
                    s < step ? 'bg-teal-500' : 'bg-slate-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <span className="text-slate-400 text-sm">Step {step + 1} of 5</span>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">{content.title}</h2>
          <p className="text-slate-500">{content.subtitle}</p>
          {content.scenario && (
            <div className="mt-4 p-4 bg-teal-50 border border-teal-200 rounded-xl">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-teal-800 leading-relaxed">{content.scenario}</p>
              </div>
            </div>
          )}
        </div>

        <div className={`grid gap-3 mb-8 ${content.multiSelect ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {content.options.map((option) => {
            const isSelected = content.multiSelect
              ? selected.includes(option.id)
              : selected === option.id;
            const Icon = option.icon;

            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={`text-left p-4 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-teal-500 bg-teal-50 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3">
                  {content.multiSelect ? (
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                      isSelected ? 'border-teal-500 bg-teal-500' : 'border-slate-300'
                    }`}>
                      {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>
                  ) : Icon ? (
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                      isSelected ? 'bg-teal-100' : 'bg-slate-100'
                    }`}>
                      <Icon className={`w-5 h-5 transition-colors ${isSelected ? 'text-teal-600' : 'text-slate-400'}`} />
                    </div>
                  ) : null}
                  <div>
                    <h3 className={`font-semibold transition-colors ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                      {option.label}
                    </h3>
                    <p className="text-sm text-slate-500">{option.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          {step > 0 ? (
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 text-slate-500 hover:text-slate-700 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          ) : <div />}

          <button
            onClick={handleNext}
            disabled={!isValid}
            className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 ${
              isValid
                ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:from-teal-500 hover:to-emerald-500 shadow-lg shadow-teal-500/20 hover:-translate-y-0.5'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            {step === 4 ? 'Complete Calibration' : 'Continue'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const CalibrationLoading = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    'Analyzing your experience level...',
    'Identifying knowledge gaps...',
    'Mapping skill dependencies...',
    'Personalizing your simulation path...'
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const stepInterval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % steps.length);
    }, 700);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen auth-bg flex items-center justify-center p-4">
      <div className="text-center">
        <div className="w-20 h-20 mx-auto mb-8 relative">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 animate-pulse" />
          <div className="absolute inset-1 rounded-full bg-slate-50 flex items-center justify-center">
            <Brain className="w-8 h-8 text-teal-600 animate-pulse" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">Calibrating Your Path</h2>
        <p className="text-slate-500 mb-8 h-6 transition-all duration-300">{steps[currentStep]}</p>

        <div className="w-80 mx-auto">
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 text-sm text-slate-400">{progress}%</div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// DASHBOARD COMPONENTS
// ============================================

const Sidebar = ({ currentView, setCurrentView, userProfile }) => {
  const navItems = [
    { id: VIEWS.DASHBOARD, label: 'Dashboard', icon: Home },
    { id: VIEWS.SIMULATIONS, label: 'Simulations', icon: BookOpen },
    { id: VIEWS.MY_PATH, label: 'My Path', icon: Compass },
    { id: VIEWS.SKILLS, label: 'Skills', icon: Layers },
    { id: VIEWS.PORTFOLIO, label: 'Portfolio', icon: Award }
  ];

  return (
    <div className="w-64 bg-white/80 backdrop-blur-xl border-r border-slate-200/80 flex flex-col">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
            <Zap className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Aptos</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-teal-50 text-teal-700 font-semibold'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-teal-600' : ''}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-slate-900 truncate">Alex Chen</div>
            <div className="text-xs text-slate-400 capitalize">{userProfile.role?.replace('_', ' ') || 'PM'} Track</div>
          </div>
          <button onClick={() => setCurrentView(VIEWS.SETTINGS)} className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const DashboardHeader = ({ title, subtitle, showSearch, setShowSearch, showNotifications, setShowNotifications, notifications, onMarkNotificationRead, searchQuery, setSearchQuery, onSearchSelect }) => {
  const searchRef = useRef(null);

  useEffect(() => {
    if (showSearch && searchRef.current) searchRef.current.focus();
  }, [showSearch]);

  const allSims = [
    { label: 'Acceptance Criteria Workshop', view: VIEWS.SIM_FEATURE_PRD, category: 'Product Management' },
    { label: 'Executive Stakeholder Email', view: VIEWS.SIM_STAKEHOLDER_EMAIL, category: 'Stakeholder Management' },
    { label: 'PRD Drafting', view: VIEWS.SIM_PRD_DRAFT, category: 'Technical Writing' }
  ];
  const filtered = searchQuery.trim() ? allSims.filter(s => s.label.toLowerCase().includes(searchQuery.toLowerCase()) || s.category.toLowerCase().includes(searchQuery.toLowerCase())) : allSims;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200/80 px-8 py-5 relative z-40">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h1>
          <p className="text-slate-500 text-sm mt-0.5">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => { setShowSearch(!showSearch); setShowNotifications(false); }} className={`p-2.5 transition-all duration-200 rounded-xl ${showSearch ? 'text-teal-600 bg-teal-50' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'}`}>
            <Search className="w-5 h-5" />
          </button>
          <button onClick={() => { setShowNotifications(!showNotifications); setShowSearch(false); }} className={`p-2.5 relative transition-all duration-200 rounded-xl ${showNotifications ? 'text-teal-600 bg-teal-50' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'}`}>
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center">{unreadCount}</span>}
          </button>
        </div>
      </div>

      {showSearch && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-lg z-50 px-8 py-4">
          <div className="flex items-center gap-3 mb-3">
            <Search className="w-4 h-4 text-slate-400" />
            <input ref={searchRef} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search simulations..." className="flex-1 text-sm text-slate-900 placeholder-slate-400 outline-none" />
            <button onClick={() => { setShowSearch(false); setSearchQuery(''); }} className="text-slate-400 hover:text-slate-600"><X className="w-4 h-4" /></button>
          </div>
          <div className="space-y-1">
            {filtered.map((sim, i) => (
              <button key={i} onClick={() => { onSearchSelect(sim.view); setShowSearch(false); setSearchQuery(''); }} className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-teal-50 flex items-center justify-between transition-colors">
                <span className="text-sm font-medium text-slate-700">{sim.label}</span>
                <span className="text-xs text-slate-400">{sim.category}</span>
              </button>
            ))}
            {filtered.length === 0 && <p className="text-sm text-slate-400 py-2 px-3">No matching simulations found</p>}
          </div>
        </div>
      )}

      {showNotifications && (
        <div className="absolute top-full right-4 w-96 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 mt-2 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Notifications</h3>
            <span className="text-xs text-slate-400">{unreadCount} unread</span>
          </div>
          <div className="max-h-80 overflow-auto">
            {notifications.map(n => (
              <button key={n.id} onClick={() => onMarkNotificationRead(n.id)} className={`w-full text-left px-5 py-3.5 border-b border-slate-50 hover:bg-slate-50 transition-colors ${!n.read ? 'bg-teal-50/30' : ''}`}>
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${n.iconBg}`}>
                    <n.icon className={`w-4 h-4 ${n.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm leading-snug ${!n.read ? 'font-medium text-slate-900' : 'text-slate-600'}`}>{n.text}</p>
                    <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                  </div>
                  {!n.read && <div className="w-2 h-2 rounded-full bg-teal-500 mt-2 flex-shrink-0" />}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

const DashboardMain = ({ simulations, onStartSimulation, onViewAllSimulations, onRetrySimulation }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  const completedCount = Object.values(simulations).filter(s => s.status === 'completed').length;
  const inProgressCount = Object.values(simulations).filter(s => s.status === 'in_progress').length;
  const avgScore = Object.values(simulations)
    .filter(s => s.score > 0)
    .reduce((acc, s, _, arr) => acc + s.score / arr.length, 0)
    .toFixed(1);

  return (
    <div className="p-8 page-bg min-h-full">
      {/* Active Learning Path Card */}
      <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 p-6 mb-8 transform transition-all duration-500 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-teal-500" />
            <h2 className="text-lg font-semibold text-slate-900 tracking-tight">Active Learning Path</h2>
          </div>
          <span className="text-xs px-3 py-1 bg-teal-50 text-teal-700 rounded-full font-medium border border-teal-200">
            In Progress
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
            <ClipboardCheck className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-1">Product Management</h3>
            <p className="text-slate-500 text-sm mb-3">Next up: Acceptance Criteria Workshop</p>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-1000"
                  style={{ width: animate ? `${(completedCount / 4) * 100}%` : '0%' }}
                />
              </div>
              <span className="text-sm font-medium text-slate-500">{completedCount}/4</span>
            </div>
          </div>
          <button
            onClick={() => onStartSimulation(VIEWS.SIM_FEATURE_PRD)}
            className="px-5 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:from-teal-500 hover:to-emerald-500 shadow-md shadow-teal-500/15 flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 flex-shrink-0"
          >
            <Play className="w-4 h-4" />
            Resume Project
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className={`bg-white rounded-xl shadow-sm shadow-slate-200/50 border border-slate-200 p-6 transform transition-all duration-500 delay-100 hover:shadow-md hover:-translate-y-0.5 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="text-slate-500 text-sm">Completed</span>
          </div>
          <div className="text-3xl font-bold text-slate-900 tracking-tight">{completedCount}</div>
        </div>

        <div className={`bg-white rounded-xl shadow-sm shadow-slate-200/50 border border-slate-200 p-6 transform transition-all duration-500 delay-200 hover:shadow-md hover:-translate-y-0.5 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <span className="text-slate-500 text-sm">In Progress</span>
          </div>
          <div className="text-3xl font-bold text-slate-900 tracking-tight">{inProgressCount}</div>
        </div>

        <div className={`bg-white rounded-xl shadow-sm shadow-slate-200/50 border border-slate-200 p-6 transform transition-all duration-500 delay-300 hover:shadow-md hover:-translate-y-0.5 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-teal-600" />
            </div>
            <span className="text-slate-500 text-sm">Avg Score</span>
          </div>
          <div className="text-3xl font-bold text-slate-900 tracking-tight">{avgScore > 0 ? avgScore : '--'}</div>
        </div>
      </div>

      {/* Score Trend */}
      {completedCount > 0 && (
        <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 p-6 mb-8 transform transition-all duration-500 delay-350 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-teal-500" />
            <h2 className="text-lg font-semibold text-slate-900 tracking-tight">Score Trend</h2>
          </div>
          <div className="flex items-end gap-3 h-32">
            {Object.entries(simulations).map(([key, sim]) => {
              if (sim.score <= 0) return null;
              const height = (sim.score / 10) * 100;
              const labels = { feature_prd: 'Acceptance Criteria', stakeholder_email: 'Stakeholder Email', prd_draft: 'PRD Draft' };
              return (
                <div key={key} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">{sim.score}</span>
                  <div className="w-full bg-slate-100 rounded-lg overflow-hidden" style={{ height: '80px' }}>
                    <div className="w-full bg-gradient-to-t from-teal-500 to-emerald-400 rounded-lg transition-all duration-1000" style={{ height: `${height}%`, marginTop: `${100 - height}%` }} />
                  </div>
                  <span className="text-xs text-slate-500 text-center leading-tight">{labels[key] || key}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Simulations */}
      <div className={`bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 p-6 transform transition-all duration-500 delay-400 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900 tracking-tight">Recent Simulations</h2>
          <button
            onClick={onViewAllSimulations}
            className="text-teal-600 text-sm font-medium hover:text-teal-700 transition-colors"
          >
            View All
          </button>
        </div>

        <div className="space-y-3">
          {/* Feature PRD */}
          <div
            className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
              simulations.feature_prd.status === 'completed'
                ? 'bg-emerald-50/50 border-emerald-200'
                : simulations.feature_prd.status === 'in_progress'
                ? 'bg-amber-50/50 border-amber-200'
                : 'bg-slate-50/50 border-slate-200'
            }`}
            onClick={() => {
              if (simulations.feature_prd.status === 'completed') {
                onRetrySimulation('feature_prd', VIEWS.SIM_FEATURE_PRD);
              } else {
                onStartSimulation(VIEWS.SIM_FEATURE_PRD);
              }
            }}
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
              simulations.feature_prd.status === 'completed' ? 'bg-emerald-100' :
              simulations.feature_prd.status === 'in_progress' ? 'bg-amber-100' : 'bg-slate-100'
            }`}>
              <PenLine className={`w-5 h-5 ${
                simulations.feature_prd.status === 'completed' ? 'text-emerald-600' :
                simulations.feature_prd.status === 'in_progress' ? 'text-amber-600' : 'text-slate-500'
              }`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-slate-900">Acceptance Criteria Workshop</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  simulations.feature_prd.status === 'completed'
                    ? 'bg-emerald-100 text-emerald-700'
                    : simulations.feature_prd.status === 'in_progress'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  {simulations.feature_prd.status === 'completed' ? 'Completed' :
                   simulations.feature_prd.status === 'in_progress' ? 'In Progress' : 'Not Started'}
                </span>
              </div>
              <p className="text-sm text-slate-500">Product Management -- User Story Writing</p>
            </div>
            {simulations.feature_prd.score > 0 && (
              <div className="text-right flex-shrink-0">
                <div className="text-2xl font-bold text-emerald-600">{simulations.feature_prd.score}</div>
                <div className="text-xs text-slate-400">Score</div>
              </div>
            )}
            <ChevronRight className="w-5 h-5 text-slate-300 flex-shrink-0" />
          </div>

          {/* Stakeholder Email */}
          <div
            className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
              simulations.stakeholder_email.status === 'completed'
                ? 'bg-emerald-50/50 border-emerald-200'
                : simulations.stakeholder_email.status === 'in_progress'
                ? 'bg-amber-50/50 border-amber-200'
                : 'bg-slate-50/50 border-slate-200'
            }`}
            onClick={() => {
              if (simulations.stakeholder_email.status === 'completed') {
                onRetrySimulation('stakeholder_email', VIEWS.SIM_STAKEHOLDER_EMAIL);
              } else {
                onStartSimulation(VIEWS.SIM_STAKEHOLDER_EMAIL);
              }
            }}
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
              simulations.stakeholder_email.status === 'completed' ? 'bg-emerald-100' :
              simulations.stakeholder_email.status === 'in_progress' ? 'bg-amber-100' : 'bg-slate-100'
            }`}>
              <Mail className={`w-5 h-5 ${
                simulations.stakeholder_email.status === 'completed' ? 'text-emerald-600' :
                simulations.stakeholder_email.status === 'in_progress' ? 'text-amber-600' : 'text-slate-500'
              }`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-slate-900">Executive Stakeholder Email</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  simulations.stakeholder_email.status === 'completed'
                    ? 'bg-emerald-100 text-emerald-700'
                    : simulations.stakeholder_email.status === 'in_progress'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  {simulations.stakeholder_email.status === 'completed' ? 'Completed' :
                   simulations.stakeholder_email.status === 'in_progress' ? 'In Progress' : 'Not Started'}
                </span>
              </div>
              <p className="text-sm text-slate-500">Stakeholder Management -- Communication</p>
            </div>
            {simulations.stakeholder_email.score > 0 && (
              <div className="text-right flex-shrink-0">
                <div className="text-2xl font-bold text-emerald-600">{simulations.stakeholder_email.score}</div>
                <div className="text-xs text-slate-400">Score</div>
              </div>
            )}
            <ChevronRight className="w-5 h-5 text-slate-300 flex-shrink-0" />
          </div>

          {/* PRD Draft */}
          <div
            className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
              simulations.prd_draft.status === 'completed'
                ? 'bg-emerald-50/50 border-emerald-200'
                : simulations.prd_draft.status === 'in_progress'
                ? 'bg-amber-50/50 border-amber-200'
                : 'bg-slate-50/50 border-slate-200'
            }`}
            onClick={() => {
              if (simulations.prd_draft.status === 'completed') {
                onRetrySimulation('prd_draft', VIEWS.SIM_PRD_DRAFT);
              } else {
                onStartSimulation(VIEWS.SIM_PRD_DRAFT);
              }
            }}
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
              simulations.prd_draft.status === 'completed' ? 'bg-emerald-100' :
              simulations.prd_draft.status === 'in_progress' ? 'bg-amber-100' : 'bg-slate-100'
            }`}>
              <FileText className={`w-5 h-5 ${
                simulations.prd_draft.status === 'completed' ? 'text-emerald-600' :
                simulations.prd_draft.status === 'in_progress' ? 'text-amber-600' : 'text-slate-500'
              }`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-slate-900">PRD Drafting</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  simulations.prd_draft.status === 'completed'
                    ? 'bg-emerald-100 text-emerald-700'
                    : simulations.prd_draft.status === 'in_progress'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  {simulations.prd_draft.status === 'completed' ? 'Completed' :
                   simulations.prd_draft.status === 'in_progress' ? 'In Progress' : 'Not Started'}
                </span>
              </div>
              <p className="text-sm text-slate-500">Technical Writing -- Product Requirements</p>
            </div>
            {simulations.prd_draft.score > 0 && (
              <div className="text-right flex-shrink-0">
                <div className="text-2xl font-bold text-emerald-600">{simulations.prd_draft.score}</div>
                <div className="text-xs text-slate-400">Score</div>
              </div>
            )}
            <ChevronRight className="w-5 h-5 text-slate-300 flex-shrink-0" />
          </div>

          {/* Revenue Forecasting - Locked */}
          <div className="flex items-center gap-4 p-4 bg-slate-50/50 border border-slate-200 rounded-xl opacity-50">
            <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
              <LineChart className="w-5 h-5 text-slate-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-slate-400">Revenue Forecasting Model</h3>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-400 rounded-full text-xs font-medium">
                  Locked
                </span>
              </div>
              <p className="text-sm text-slate-400">Business Analytics -- Financial Modeling</p>
            </div>
            <Lock className="w-5 h-5 text-slate-300 flex-shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// SIMULATIONS LIBRARY
// ============================================

const SimulationsLibrary = ({ simulations, onStartSimulation, onRetrySimulation }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  const allSimulations = [
    {
      id: VIEWS.SIM_FEATURE_PRD,
      simKey: 'feature_prd',
      title: 'Acceptance Criteria Workshop',
      subtitle: 'User Story Drafting',
      description: 'Practice writing clear, testable acceptance criteria for a real product feature.',
      category: 'Product Management',
      duration: '15 min',
      difficulty: 'Intermediate',
      icon: PenLine,
      color: 'teal',
      status: simulations.feature_prd.status,
      score: simulations.feature_prd.score
    },
    {
      id: VIEWS.SIM_STAKEHOLDER_EMAIL,
      simKey: 'stakeholder_email',
      title: 'Executive Stakeholder Email',
      subtitle: 'Crisis Communication',
      description: 'Respond to an executive asking about a delayed feature launch.',
      category: 'Stakeholder Management',
      duration: '10 min',
      difficulty: 'Intermediate',
      icon: Mail,
      color: 'emerald',
      status: simulations.stakeholder_email.status,
      score: simulations.stakeholder_email.score
    },
    {
      id: VIEWS.SIM_PRD_DRAFT,
      simKey: 'prd_draft',
      title: 'PRD Drafting',
      subtitle: 'Product Requirements Document',
      description: 'Draft a comprehensive PRD for a mobile push notification system.',
      category: 'Technical Writing',
      duration: '20 min',
      difficulty: 'Intermediate',
      icon: FileText,
      color: 'purple',
      status: simulations.prd_draft.status,
      score: simulations.prd_draft.score
    },
    {
      id: 'locked_1',
      title: 'Revenue Forecasting Model',
      subtitle: 'Financial Projections',
      description: 'Build a revenue model for a new product launch.',
      category: 'Business Analytics',
      duration: '25 min',
      difficulty: 'Advanced',
      icon: LineChart,
      color: 'slate',
      locked: true
    }
  ];

  const colorClasses = {
    teal: { bg: 'bg-teal-50', text: 'text-teal-600', gradient: 'from-teal-500 to-teal-600', border: 'border-teal-200' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', gradient: 'from-emerald-500 to-emerald-600', border: 'border-emerald-200' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', gradient: 'from-purple-500 to-purple-600', border: 'border-purple-200' },
    slate: { bg: 'bg-slate-50', text: 'text-slate-600', gradient: 'from-slate-500 to-slate-600', border: 'border-slate-200' }
  };

  return (
    <div className="p-8 page-bg min-h-full">
      <div className="grid grid-cols-2 gap-6">
        {allSimulations.map((sim, index) => {
          const Icon = sim.icon;
          const colors = colorClasses[sim.color];

          return (
            <div
              key={sim.id}
              className={`bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 p-6 transition-all duration-300 transform ${
                animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              } ${sim.locked ? 'opacity-50' : 'hover:shadow-lg hover:-translate-y-0.5 cursor-pointer'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => {
                if (sim.locked) return;
                if (sim.status === 'completed') {
                  onRetrySimulation(sim.simKey, sim.id);
                } else {
                  onStartSimulation(sim.id);
                }
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                {sim.status === 'completed' && (
                  <div className="flex items-center gap-1 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded-full">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span className="text-xs font-medium text-emerald-600">{sim.score}</span>
                  </div>
                )}
                {sim.status === 'in_progress' && (
                  <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-medium">
                    In Progress
                  </span>
                )}
                {sim.locked && (
                  <Lock className="w-5 h-5 text-slate-300" />
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-1">{sim.title}</h3>
              <p className="text-sm text-slate-500 mb-4">{sim.description}</p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {sim.duration}
                  </span>
                  <span className={`px-2 py-0.5 rounded ${colors.bg} ${colors.text} text-xs font-medium`}>
                    {sim.difficulty}
                  </span>
                </div>
                {!sim.locked && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (sim.status === 'completed') {
                        onRetrySimulation(sim.simKey, sim.id);
                      } else {
                        onStartSimulation(sim.id);
                      }
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:from-teal-500 hover:to-emerald-500 transition-all duration-200 shadow-sm"
                  >
                    <Play className="w-3.5 h-3.5" />
                    {sim.status === 'completed' ? 'Retry' : sim.status === 'in_progress' ? 'Resume' : 'Start'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================
// MY PATH VIEW
// ============================================

const MyPathView = ({ simulations, onStartSimulation, onRetrySimulation }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  const completedCount = Object.values(simulations).filter(s => s.status === 'completed').length;
  const progress = (completedCount / 4) * 100; // 4 total milestones (3 unlocked + 1 locked)

  const milestones = [
    { id: 'feature_prd', name: 'Acceptance Criteria Workshop', status: simulations.feature_prd.status, score: simulations.feature_prd.score, view: VIEWS.SIM_FEATURE_PRD },
    { id: 'stakeholder_email', name: 'Stakeholder Communication', status: simulations.stakeholder_email.status, score: simulations.stakeholder_email.score, view: VIEWS.SIM_STAKEHOLDER_EMAIL },
    { id: 'prd_draft', name: 'PRD Drafting', status: simulations.prd_draft.status, score: simulations.prd_draft.score, view: VIEWS.SIM_PRD_DRAFT },
    { id: 'revenue', name: 'Revenue Forecasting', status: 'locked' }
  ];

  return (
    <div className="p-8 page-bg min-h-full">
      <div className={`bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 p-6 mb-8 transform transition-all duration-500 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Product Management Path</h2>
            <p className="text-slate-500 text-sm mt-0.5">Your personalized learning journey</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-teal-600 tracking-tight">{Math.round(progress)}%</div>
            <div className="text-sm text-slate-400">Complete</div>
          </div>
        </div>

        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className={`bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 p-6 transform transition-all duration-500 delay-200 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <h3 className="text-lg font-semibold text-slate-900 tracking-tight mb-6">Learning Milestones</h3>

        <div className="space-y-4">
          {milestones.map((milestone, index) => {
            const isClickable = milestone.status !== 'locked' && milestone.view;
            return (
              <div
                key={milestone.id}
                className={`flex items-center gap-4 ${isClickable ? 'cursor-pointer hover:bg-slate-50 rounded-xl p-2 -m-2 transition-colors' : ''}`}
                onClick={() => {
                  if (!isClickable) return;
                  if (milestone.status === 'completed') {
                    onRetrySimulation(milestone.id, milestone.view);
                  } else {
                    onStartSimulation(milestone.view);
                  }
                }}
              >
                <div className="relative">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    milestone.status === 'completed' ? 'bg-emerald-100' :
                    milestone.status === 'in_progress' ? 'bg-teal-100' :
                    'bg-slate-100'
                  }`}>
                    {milestone.status === 'completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : milestone.status === 'in_progress' ? (
                      <Play className="w-5 h-5 text-teal-600" />
                    ) : (
                      <Lock className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className={`absolute left-1/2 top-10 w-0.5 h-8 -translate-x-1/2 ${
                      milestone.status === 'completed' ? 'bg-emerald-200' : 'bg-slate-200'
                    }`} />
                  )}
                </div>

                <div className="flex-1">
                  <h4 className={`font-semibold ${milestone.status === 'locked' ? 'text-slate-400' : 'text-slate-900'}`}>
                    {milestone.name}
                  </h4>
                </div>

                {milestone.status === 'completed' && milestone.score > 0 && (
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="font-bold text-slate-900">{milestone.score}</span>
                  </div>
                )}

                {milestone.status === 'in_progress' && (
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-full text-sm font-medium">
                    Current
                  </span>
                )}

                {isClickable && (
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================
// ACCEPTANCE CRITERIA SIMULATION (replaces RICE/PRD)
// ============================================

const FeaturePRDSimulation = ({ simulation, onComplete, onExit, onUpdateStatus }) => {
  const [acText, setAcText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (simulation.status === 'not_started') {
      onUpdateStatus('feature_prd', 'in_progress');
    }
  }, []);

  const analyzeAC = (text) => {
    const lower = text.toLowerCase();

    // Edge case detection
    const edgeCaseKeywords = [
      'expired', 'invalid', 'no saved', 'multiple', 'fail', 'error',
      'empty', 'timeout', 'unavailable', 'declined', 'default',
      'missing', 'changed', 'removed', 'deleted', 'updated',
      'concurrent', 'duplicate', 'limit', 'maximum', 'minimum'
    ];
    const edgeCasesFound = edgeCaseKeywords.filter(k => lower.includes(k));

    // Clarity markers (Given/When/Then or similar structure)
    const clarityMarkers = ['given', 'when', 'then', 'should', 'must', 'shall', 'verify', 'ensure', 'confirm', 'expect'];
    const clarityFound = clarityMarkers.filter(k => lower.includes(k));

    // INVEST-adjacent checks
    const investKeywords = {
      testable: ['test', 'verify', 'confirm', 'assert', 'check', 'validate', 'measur'],
      valuable: ['user', 'customer', 'value', 'benefit', 'experience', 'conversion'],
      specific: ['click', 'button', 'display', 'redirect', 'show', 'navigate', 'load', 'save', 'select']
    };

    const investHits = {};
    for (const [principle, keywords] of Object.entries(investKeywords)) {
      investHits[principle] = keywords.filter(k => lower.includes(k));
    }

    // Score calculation
    let score = 3; // base
    score += Math.min(edgeCasesFound.length * 0.8, 3);    // up to 3 for edge cases
    score += Math.min(clarityFound.length * 0.5, 1.5);     // up to 1.5 for clarity
    score += investHits.testable.length > 0 ? 0.8 : 0;
    score += investHits.valuable.length > 0 ? 0.5 : 0;
    score += investHits.specific.length > 0 ? 0.7 : 0;

    // Length bonus
    if (text.length > 300) score += 0.5;
    if (text.length > 600) score += 0.5;

    score = Math.max(2, Math.min(10, parseFloat(score.toFixed(1))));

    const isGood = score >= 7;
    const isBrief = text.length < 100;

    // Build feedback
    let feedback;
    if (isBrief) {
      feedback = "Your acceptance criteria are too brief to be actionable. Think about edge cases: What happens if the saved credit card is expired? What if the user has multiple shipping addresses? A PM needs to anticipate what could go wrong.";
    } else if (!isGood) {
      const missing = [];
      if (edgeCasesFound.length < 2) missing.push('edge cases (expired cards, missing addresses, payment failures)');
      if (clarityFound.length < 2) missing.push('structured format (try Given/When/Then)');
      if (investHits.testable.length === 0) missing.push('testability (how would QA verify this?)');
      feedback = `Good start, but your criteria could be stronger. Consider adding: ${missing.join(', ')}. Strong ACs leave no room for ambiguity.`;
    } else {
      feedback = "Excellent acceptance criteria! You've covered edge cases, used clear language, and written criteria that a developer could implement and QA could test without further clarification.";
    }

    return {
      score,
      isGood,
      isBrief,
      feedback,
      edgeCasesFound,
      clarityFound,
      investHits
    };
  };

  const handleSubmit = () => {
    if (acText.trim().length < 20) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = analyzeAC(acText);
      setAnalysis(result);
      setSubmitted(true);
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleRetry = () => {
    setAcText('');
    setSubmitted(false);
    setAnalysis(null);
  };

  const handleComplete = () => {
    onComplete('feature_prd', analysis.score);
  };

  return (
    <div className="min-h-screen page-bg flex">
      {/* Document Editor */}
      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={onExit}
            className="flex items-center gap-2 text-slate-400 hover:text-slate-600 mb-6 transition-colors duration-200"
          >
            <ChevronLeft className="w-4 h-4" />
            Exit Simulation
          </button>

          {/* Scenario Brief */}
          <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 overflow-hidden mb-6">
            <div className="border-b border-slate-100 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
                  <PenLine className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900 tracking-tight">Write Acceptance Criteria</h1>
                  <p className="text-sm text-slate-500">One-Click Checkout Feature</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {/* Scenario */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Scenario</h2>
                <p className="text-slate-600 leading-relaxed">
                  Your team is building a <strong>One-Click Checkout</strong> feature for returning customers.
                  The feature allows users who have saved payment and shipping information to complete a purchase
                  with a single button click, skipping the multi-step checkout flow.
                </p>
              </div>

              {/* Context Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Target Users</p>
                  <p className="font-medium text-slate-900 text-sm">Returning customers with saved payment methods (65% of user base)</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Success Metric</p>
                  <p className="font-medium text-slate-900 text-sm">Increase checkout completion rate by 12%</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Key Behavior</p>
                  <p className="font-medium text-slate-900 text-sm">Single click completes purchase using default saved information</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Considerations</p>
                  <p className="font-medium text-slate-900 text-sm">Payment security, address validation, order confirmation</p>
                </div>
              </div>

              {/* Task */}
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-teal-900 mb-1">Your Task</h3>
                    <p className="text-sm text-teal-700 leading-relaxed">
                      Write clear, testable acceptance criteria for this feature. Think about the happy path,
                      edge cases, error states, and how QA would verify each criterion. Use "Given / When / Then"
                      format or bullet points with "should" statements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Writing Area */}
          <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 p-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Your Acceptance Criteria</span>
                  <p className="text-xs text-slate-400">Draft your criteria below</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <textarea
                ref={textareaRef}
                value={acText}
                onChange={(e) => setAcText(e.target.value)}
                disabled={submitted}
                placeholder={`Example format:\n\nGiven a returning customer with a saved credit card and shipping address\nWhen they click the "Buy Now" button on a product page\nThen the order should be placed using their default payment and shipping info\nAnd they should see an order confirmation screen within 2 seconds\n\nEdge case: Given a customer whose saved credit card has expired...`}
                className="w-full h-56 p-4 border border-slate-200 rounded-xl resize-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200 text-slate-700 placeholder-slate-400 disabled:bg-slate-50 disabled:text-slate-600 text-sm leading-relaxed"
              />

              <div className="flex items-center justify-between mt-4">
                <p className="text-sm text-slate-400">
                  {acText.length} characters
                  {acText.length > 0 && acText.length < 20 && (
                    <span className="text-amber-500 ml-2">Minimum 20 characters required</span>
                  )}
                </p>

                {!submitted ? (
                  <button
                    onClick={handleSubmit}
                    disabled={acText.trim().length < 20 || isAnalyzing}
                    className={`px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 text-sm ${
                      acText.trim().length >= 20 && !isAnalyzing
                        ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:from-teal-500 hover:to-emerald-500 shadow-md shadow-teal-500/15 hover:-translate-y-0.5'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit for Review
                      </>
                    )}
                  </button>
                ) : (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleRetry}
                      className="px-5 py-2.5 rounded-xl font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center gap-2 transition-all duration-200 text-sm"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Retry
                    </button>
                    <button
                      onClick={handleComplete}
                      className="px-5 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-500/15 flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Complete & Return
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Mentor Sidebar */}
      <div className="w-96 bg-white border-l border-slate-200 p-6 overflow-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">AI Mentor</h2>
            <p className="text-sm text-slate-500">Acceptance Criteria Review</p>
          </div>
        </div>

        {/* Score / Status */}
        <div className={`rounded-xl p-6 mb-6 transition-all duration-500 border ${
          isAnalyzing ? 'bg-slate-50 border-slate-200' :
          analysis?.isGood ? 'bg-emerald-50 border-emerald-200' :
          analysis ? 'bg-amber-50 border-amber-200' :
          'bg-slate-50 border-slate-200'
        }`}>
          {isAnalyzing ? (
            <div className="flex flex-col items-center justify-center py-4">
              <Loader2 className="w-8 h-8 text-teal-500 animate-spin mb-3" />
              <p className="text-slate-700 font-medium">Analyzing...</p>
              <p className="text-sm text-slate-500">Evaluating your acceptance criteria</p>
            </div>
          ) : analysis ? (
            <>
              <div className="text-center mb-4">
                <div className={`text-5xl font-bold mb-1 tracking-tight ${analysis.isGood ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {analysis.score}
                </div>
                <div className="text-slate-500 text-sm">out of 10</div>
              </div>
              <div className="flex items-center justify-center gap-2">
                {analysis.isGood ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                )}
                <span className={`font-medium ${analysis.isGood ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {analysis.isGood ? 'Strong Criteria' : 'Needs Improvement'}
                </span>
              </div>
            </>
          ) : (
            <div className="text-center py-4">
              <PenLine className="w-8 h-8 text-slate-400 mx-auto mb-3" />
              <p className="text-slate-500">Write your acceptance criteria and submit for AI review</p>
            </div>
          )}
        </div>

        {/* Guidance / Feedback */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {analysis ? 'Analysis' : 'Guidance'}
          </h3>

          {!analysis ? (
            <>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1.5 text-sm">Strong AC Checklist</h4>
                    <ul className="text-sm text-slate-600 space-y-1.5">
                      <li>- Uses Given/When/Then format</li>
                      <li>- Covers happy path clearly</li>
                      <li>- Addresses edge cases</li>
                      <li>- Is testable by QA</li>
                      <li>- Specifies expected behavior</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Brain className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1.5 text-sm">Think About</h4>
                    <ul className="text-sm text-slate-600 space-y-1.5">
                      <li>- What if the credit card is expired?</li>
                      <li>- What if the address is no longer valid?</li>
                      <li>- What if payment processing fails?</li>
                      <li>- How fast should the confirmation appear?</li>
                    </ul>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Main feedback */}
              <div className={`border rounded-xl p-4 ${
                analysis.isGood ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
              }`}>
                <div className="flex items-start gap-3">
                  {analysis.isGood ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                  )}
                  <div>
                    <h4 className={`font-semibold mb-1.5 text-sm ${analysis.isGood ? 'text-emerald-800' : 'text-amber-800'}`}>
                      Feedback
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-700">{analysis.feedback}</p>
                  </div>
                </div>
              </div>

              {/* Edge cases detected */}
              {analysis.edgeCasesFound.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <h4 className="font-semibold text-emerald-700 mb-2 text-sm">Edge Cases Detected</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.edgeCasesFound.map(k => (
                      <span key={k} className="px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Clarity markers */}
              {analysis.clarityFound.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <h4 className="font-semibold text-teal-700 mb-2 text-sm">Clarity Markers</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.clarityFound.map(k => (
                      <span key={k} className="px-2.5 py-1 bg-teal-100 text-teal-700 rounded-lg text-xs font-medium">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* What's missing */}
              {!analysis.isGood && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <h4 className="font-semibold text-slate-700 mb-2 text-sm">Try Adding</h4>
                  <ul className="text-sm text-slate-600 space-y-1.5">
                    {analysis.edgeCasesFound.length < 2 && (
                      <li className="flex items-center gap-2">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                        Edge cases (expired card, missing address)
                      </li>
                    )}
                    {analysis.clarityFound.length < 2 && (
                      <li className="flex items-center gap-2">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                        Structured format (Given/When/Then)
                      </li>
                    )}
                    {analysis.investHits.testable.length === 0 && (
                      <li className="flex items-center gap-2">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                        Testable criteria (verify, confirm, validate)
                      </li>
                    )}
                    {analysis.investHits.specific.length === 0 && (
                      <li className="flex items-center gap-2">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                        Specific interactions (click, display, redirect)
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// STAKEHOLDER EMAIL SIMULATION
// ============================================

const StakeholderEmailSimulation = ({ simulation, onComplete, onExit, onUpdateStatus }) => {
  const [response, setResponse] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (simulation.status === 'not_started') {
      onUpdateStatus('stakeholder_email', 'in_progress');
    }
  }, []);

  const analyzeResponse = (text) => {
    const lowerText = text.toLowerCase();
    const positiveKeywords = ['roadmap', 'resources', 'q3', 'q4', 'prioritize', 'priority', 'tradeoff', 'trade-off', 'capacity', 'bandwidth', 'timeline'];
    const negativeKeywords = ['sorry', "i don't know", 'not sure', 'my fault', 'apologize'];

    const positiveMatches = positiveKeywords.filter(k => lowerText.includes(k));
    const negativeMatches = negativeKeywords.filter(k => lowerText.includes(k));

    let score = 5;
    score += positiveMatches.length * 1.5;
    score -= negativeMatches.length * 2;
    score = Math.max(2, Math.min(10, score));

    const isGood = score >= 7;

    return {
      score: score.toFixed(1),
      isGood,
      positiveMatches,
      negativeMatches,
      feedback: isGood
        ? 'Strong executive communication. You framed the decision strategically and provided context without being defensive.'
        : 'Your response could be more strategic. Avoid apologetic language and focus on roadmap tradeoffs and resource allocation.'
    };
  };

  const handleSubmit = () => {
    if (response.trim().length < 20) return;

    setIsAnalyzing(true);
    setTimeout(() => {
      const result = analyzeResponse(response);
      setAnalysis(result);
      setSubmitted(true);
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleRetry = () => {
    setResponse('');
    setSubmitted(false);
    setAnalysis(null);
  };

  const handleComplete = () => {
    onComplete('stakeholder_email', parseFloat(analysis.score));
  };

  return (
    <div className="min-h-screen page-bg flex">
      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={onExit}
            className="flex items-center gap-2 text-slate-400 hover:text-slate-600 mb-6 transition-colors duration-200"
          >
            <ChevronLeft className="w-4 h-4" />
            Exit Simulation
          </button>

          {/* Email Thread */}
          <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 overflow-hidden mb-6">
            <div className="border-b border-slate-100 p-5 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <User className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900">Sarah Chen</span>
                    <span className="text-xs px-2 py-0.5 bg-red-100 text-red-700 rounded-full font-medium">VP of Product</span>
                  </div>
                  <p className="text-sm text-slate-500">to: you</p>
                </div>
                <span className="text-sm text-slate-400">2 hours ago</span>
              </div>
            </div>

            <div className="p-6">
              <h2 className="text-lg font-bold text-slate-900 tracking-tight mb-4">RE: Dark Mode Launch - WHERE IS IT?</h2>

              <div className="text-slate-700 space-y-4 text-sm leading-relaxed">
                <p>Alex,</p>
                <p>
                  I just got out of a board meeting where our largest enterprise customer asked me point-blank
                  why Dark Mode still isn't shipped. This was supposed to be done <strong>two months ago</strong>.
                </p>
                <p>
                  I'm getting pressure from the CEO on this. The sales team is telling me we're losing deals
                  because competitors have this feature.
                </p>
                <p>
                  I need you to explain to me what happened and when this will actually ship.
                  Please respond before EOD.
                </p>
                <p className="text-slate-400 italic">
                  -- Sarah
                </p>
              </div>
            </div>
          </div>

          {/* Response Area */}
          <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                  <User className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Your Response</span>
                  <p className="text-xs text-slate-400">Draft your reply to the VP</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <textarea
                ref={textareaRef}
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                disabled={submitted}
                placeholder="Write your response here. Consider: How do you explain the delay professionally? How do you frame the path forward?"
                className="w-full h-48 p-4 border border-slate-200 rounded-xl resize-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200 text-slate-700 placeholder-slate-400 disabled:bg-slate-50 disabled:text-slate-600 text-sm leading-relaxed"
              />

              <div className="flex items-center justify-between mt-4">
                <p className="text-sm text-slate-400">
                  {response.length} characters
                  {response.length < 20 && response.length > 0 && (
                    <span className="text-amber-500 ml-2">Minimum 20 characters required</span>
                  )}
                </p>

                {!submitted ? (
                  <button
                    onClick={handleSubmit}
                    disabled={response.trim().length < 20 || isAnalyzing}
                    className={`px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 text-sm ${
                      response.trim().length >= 20 && !isAnalyzing
                        ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:from-teal-500 hover:to-emerald-500 shadow-md shadow-teal-500/15 hover:-translate-y-0.5'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Response
                      </>
                    )}
                  </button>
                ) : (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleRetry}
                      className="px-5 py-2.5 rounded-xl font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center gap-2 transition-all duration-200 text-sm"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Retry
                    </button>
                    <button
                      onClick={handleComplete}
                      className="px-5 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-500/15 flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Complete & Return
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Mentor Sidebar */}
      <div className="w-96 bg-white border-l border-slate-200 p-6 overflow-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">AI Mentor</h2>
            <p className="text-sm text-slate-500">Communication Analysis</p>
          </div>
        </div>

        {/* Score / Status */}
        <div className={`rounded-xl p-6 mb-6 transition-all duration-500 border ${
          isAnalyzing ? 'bg-slate-50 border-slate-200' :
          analysis?.isGood ? 'bg-emerald-50 border-emerald-200' :
          analysis ? 'bg-amber-50 border-amber-200' :
          'bg-slate-50 border-slate-200'
        }`}>
          {isAnalyzing ? (
            <div className="flex flex-col items-center justify-center py-4">
              <Loader2 className="w-8 h-8 text-teal-500 animate-spin mb-3" />
              <p className="text-slate-700 font-medium">Analyzing...</p>
              <p className="text-sm text-slate-500">Evaluating tone and strategy</p>
            </div>
          ) : analysis ? (
            <>
              <div className="text-center mb-4">
                <div className={`text-5xl font-bold mb-1 tracking-tight ${analysis.isGood ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {analysis.score}
                </div>
                <div className="text-slate-500 text-sm">out of 10</div>
              </div>
              <div className="flex items-center justify-center gap-2">
                {analysis.isGood ? (
                  <ThumbsUp className="w-5 h-5 text-emerald-500" />
                ) : (
                  <ThumbsDown className="w-5 h-5 text-amber-500" />
                )}
                <span className={`font-medium ${analysis.isGood ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {analysis.isGood ? 'Strong Response' : 'Needs Work'}
                </span>
              </div>
            </>
          ) : (
            <div className="text-center py-4">
              <Mail className="w-8 h-8 text-slate-400 mx-auto mb-3" />
              <p className="text-slate-500">Waiting for your response...</p>
            </div>
          )}
        </div>

        {/* Guidance */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {analysis ? 'Analysis' : 'Guidance'}
          </h3>

          {!analysis ? (
            <>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1.5 text-sm">Do</h4>
                    <ul className="text-sm text-slate-600 space-y-1.5">
                      <li>- Reference roadmap priorities</li>
                      <li>- Explain resource tradeoffs</li>
                      <li>- Provide a clear timeline (Q3/Q4)</li>
                      <li>- Stay professional and factual</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1.5 text-sm">Avoid</h4>
                    <ul className="text-sm text-slate-600 space-y-1.5">
                      <li>- Excessive apologies</li>
                      <li>- Saying "I don't know"</li>
                      <li>- Blaming others</li>
                      <li>- Being defensive</li>
                    </ul>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className={`border rounded-xl p-4 ${
                analysis.isGood ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
              }`}>
                <div className="flex items-start gap-3">
                  {analysis.isGood ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                  )}
                  <div>
                    <h4 className={`font-semibold mb-1.5 text-sm ${analysis.isGood ? 'text-emerald-800' : 'text-amber-800'}`}>
                      Analysis
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{analysis.feedback}</p>
                  </div>
                </div>
              </div>

              {analysis.positiveMatches.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <h4 className="font-semibold text-emerald-700 mb-2 text-sm">Keywords Detected</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.positiveMatches.map(k => (
                      <span key={k} className="px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {analysis.negativeMatches.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <h4 className="font-semibold text-red-600 mb-2 text-sm">Avoid These Phrases</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.negativeMatches.map(k => (
                      <span key={k} className="px-2.5 py-1 bg-red-100 text-red-600 rounded-lg text-xs font-medium">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// PRD DRAFT SIMULATION
// ============================================

const PRDDraftSimulation = ({ simulation, onComplete, onExit, onUpdateStatus }) => {
  const [prdText, setPrdText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    if (simulation.status === 'not_started') {
      onUpdateStatus('prd_draft', 'in_progress');
    }
  }, []);

  const analyzePRD = (text) => {
    const lower = text.toLowerCase();
    const sections = {
      problem: ['problem', 'challenge', 'pain point', 'issue', 'opportunity', 'why'],
      goals: ['goal', 'objective', 'success metric', 'kpi', 'target', 'measure', 'increase', 'decrease', 'improve'],
      users: ['user', 'persona', 'customer', 'audience', 'segment', 'stakeholder'],
      requirements: ['requirement', 'must', 'should', 'shall', 'p0', 'p1', 'p2', 'feature', 'functionality', 'capability'],
      scope: ['scope', 'out of scope', 'not included', 'excluded', 'limitation', 'constraint', 'non-goal'],
      technical: ['api', 'database', 'architecture', 'integration', 'performance', 'security', 'scalab', 'infrastructure', 'endpoint']
    };

    const hits = {};
    let score = 3;
    for (const [section, keywords] of Object.entries(sections)) {
      hits[section] = keywords.filter(k => lower.includes(k));
      if (hits[section].length > 0) score += 1;
      if (hits[section].length >= 3) score += 0.5;
    }
    if (text.length > 400) score += 0.5;
    if (text.length > 800) score += 0.5;
    score = Math.max(2, Math.min(10, parseFloat(score.toFixed(1))));

    const missingSections = [];
    if (hits.problem.length === 0) missingSections.push('Problem Statement');
    if (hits.goals.length === 0) missingSections.push('Goals & Success Metrics');
    if (hits.users.length === 0) missingSections.push('Target Users');
    if (hits.requirements.length === 0) missingSections.push('Requirements');
    if (hits.scope.length === 0) missingSections.push('Scope / Out of Scope');
    if (hits.technical.length === 0) missingSections.push('Technical Considerations');

    const isGood = score >= 7;
    let feedback;
    if (text.length < 100) {
      feedback = "Your PRD is too brief. A strong PRD needs to cover the problem, goals, user stories, requirements, scope, and technical considerations.";
    } else if (!isGood) {
      feedback = `Good start, but consider adding: ${missingSections.join(', ')}. A comprehensive PRD leaves no ambiguity about what to build and why.`;
    } else {
      feedback = "Excellent PRD! You've covered the key sections thoroughly. This document would give engineering a clear picture of what to build and why.";
    }

    return { score, isGood, feedback, hits, missingSections };
  };

  const handleSubmit = () => {
    if (prdText.trim().length < 20) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = analyzePRD(prdText);
      setAnalysis(result);
      setSubmitted(true);
      setIsAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen page-bg flex">
      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-3xl mx-auto">
          <button onClick={onExit} className="flex items-center gap-2 text-slate-400 hover:text-slate-600 mb-6 transition-colors duration-200">
            <ChevronLeft className="w-4 h-4" /> Exit Simulation
          </button>

          <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 overflow-hidden mb-6">
            <div className="border-b border-slate-100 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900 tracking-tight">Draft a Product Requirements Document</h1>
                  <p className="text-sm text-slate-500">Mobile Push Notification System</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Scenario</h2>
                <p className="text-slate-600 leading-relaxed">
                  You're a PM at <strong>ShopFlow</strong>, a mid-size e-commerce company. The VP of Product has asked you
                  to draft a PRD for a <strong>mobile push notification system</strong> to increase user engagement and
                  retention. Currently, the app has no push notifications and relies solely on email for re-engagement.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Business Goal</p>
                  <p className="font-medium text-slate-900 text-sm">Increase DAU by 15% and 30-day retention by 20%</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Target Users</p>
                  <p className="font-medium text-slate-900 text-sm">Mobile app users (70% of total traffic, 500K MAU)</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Constraints</p>
                  <p className="font-medium text-slate-900 text-sm">Must comply with opt-in regulations (GDPR, CAN-SPAM)</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Timeline</p>
                  <p className="font-medium text-slate-900 text-sm">Engineering has 2 sprints (4 weeks) of capacity</p>
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-purple-900 mb-1">Your Task</h3>
                    <p className="text-sm text-purple-700 leading-relaxed">
                      Write a PRD covering: Problem Statement, Goals & Success Metrics, User Stories/Personas,
                      Requirements (prioritized P0/P1/P2), Out of Scope, and Technical Considerations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 p-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Your PRD</span>
                  <p className="text-xs text-slate-400">Draft your product requirements document below</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <textarea
                value={prdText}
                onChange={(e) => setPrdText(e.target.value)}
                disabled={submitted}
                placeholder={"## Problem Statement\nDescribe the problem you're solving...\n\n## Goals & Success Metrics\n- Goal 1: ...\n- KPI: ...\n\n## User Stories\nAs a [user], I want to [action] so that [benefit]...\n\n## Requirements\nP0 (Must Have):\n- ...\n\nP1 (Should Have):\n- ...\n\n## Out of Scope\n- ...\n\n## Technical Considerations\n- ..."}
                className="w-full h-72 p-4 border border-slate-200 rounded-xl resize-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-200 text-slate-700 placeholder-slate-400 disabled:bg-slate-50 disabled:text-slate-600 text-sm leading-relaxed font-mono"
              />
              <div className="flex items-center justify-between mt-4">
                <p className="text-sm text-slate-400">{prdText.length} characters</p>
                {!submitted ? (
                  <button
                    onClick={handleSubmit}
                    disabled={prdText.trim().length < 20 || isAnalyzing}
                    className={`px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 text-sm ${
                      prdText.trim().length >= 20 && !isAnalyzing
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-500 hover:to-indigo-500 shadow-md shadow-purple-500/15 hover:-translate-y-0.5'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {isAnalyzing ? <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</> : <><Send className="w-4 h-4" /> Submit PRD</>}
                  </button>
                ) : (
                  <div className="flex items-center gap-3">
                    <button onClick={() => { setPrdText(''); setSubmitted(false); setAnalysis(null); }} className="px-5 py-2.5 rounded-xl font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center gap-2 text-sm">
                      <RefreshCw className="w-4 h-4" /> Retry
                    </button>
                    <button onClick={() => onComplete('prd_draft', analysis.score, { response: prdText })} className="px-5 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500 shadow-md flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4" /> Complete & Return
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-96 bg-white border-l border-slate-200 p-6 overflow-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">AI Mentor</h2>
            <p className="text-sm text-slate-500">PRD Review</p>
          </div>
        </div>

        <div className={`rounded-xl p-6 mb-6 transition-all duration-500 border ${
          isAnalyzing ? 'bg-slate-50 border-slate-200' :
          analysis?.isGood ? 'bg-emerald-50 border-emerald-200' :
          analysis ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'
        }`}>
          {isAnalyzing ? (
            <div className="flex flex-col items-center justify-center py-4">
              <Loader2 className="w-8 h-8 text-purple-500 animate-spin mb-3" />
              <p className="text-slate-700 font-medium">Analyzing...</p>
            </div>
          ) : analysis ? (
            <div className="text-center">
              <div className={`text-5xl font-bold mb-1 tracking-tight ${analysis.isGood ? 'text-emerald-600' : 'text-amber-600'}`}>{analysis.score}</div>
              <div className="text-slate-500 text-sm mb-3">out of 10</div>
              <div className="flex items-center justify-center gap-2">
                {analysis.isGood ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <AlertTriangle className="w-5 h-5 text-amber-500" />}
                <span className={`font-medium ${analysis.isGood ? 'text-emerald-700' : 'text-amber-700'}`}>{analysis.isGood ? 'Strong PRD' : 'Needs Improvement'}</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-4">
              <FileText className="w-8 h-8 text-slate-400 mx-auto mb-3" />
              <p className="text-slate-500">Write your PRD and submit for AI review</p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{analysis ? 'Analysis' : 'Guidance'}</h3>
          {!analysis ? (
            <>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h4 className="font-semibold text-slate-900 mb-1.5 text-sm">PRD Sections Checklist</h4>
                <ul className="text-sm text-slate-600 space-y-1.5">
                  <li>- Problem Statement (the "why")</li>
                  <li>- Goals & Success Metrics (KPIs)</li>
                  <li>- User Stories / Personas</li>
                  <li>- Requirements (P0/P1/P2)</li>
                  <li>- Out of Scope</li>
                  <li>- Technical Considerations</li>
                </ul>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h4 className="font-semibold text-slate-900 mb-1.5 text-sm">Tips</h4>
                <ul className="text-sm text-slate-600 space-y-1.5">
                  <li>- Be specific about success metrics</li>
                  <li>- Prioritize requirements clearly</li>
                  <li>- Define what's NOT in scope</li>
                  <li>- Consider technical constraints</li>
                </ul>
              </div>
            </>
          ) : (
            <>
              <div className={`border rounded-xl p-4 ${analysis.isGood ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                <p className="text-sm text-slate-700 leading-relaxed">{analysis.feedback}</p>
              </div>
              {analysis.missingSections.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <h4 className="font-semibold text-amber-700 mb-2 text-sm">Missing Sections</h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    {analysis.missingSections.map(s => (
                      <li key={s} className="flex items-center gap-2"><AlertCircle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" /> {s}</li>
                    ))}
                  </ul>
                </div>
              )}
              {Object.entries(analysis.hits).some(([, v]) => v.length > 0) && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <h4 className="font-semibold text-emerald-700 mb-2 text-sm">Detected Coverage</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(analysis.hits).filter(([, v]) => v.length > 0).map(([section]) => (
                      <span key={section} className="px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium capitalize">{section}</span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// SKILLS VIEW
// ============================================

const SkillsView = ({ simulations }) => {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);

  const skills = [
    { name: 'PRD Writing', icon: FileText, color: 'teal', sims: ['feature_prd', 'prd_draft'], description: 'Writing clear product requirements and acceptance criteria' },
    { name: 'Stakeholder Communication', icon: Mail, color: 'emerald', sims: ['stakeholder_email'], description: 'Effective executive communication and conflict resolution' },
    { name: 'Strategic Thinking', icon: Target, color: 'purple', sims: ['stakeholder_email', 'prd_draft'], description: 'Product strategy, roadmap planning, and prioritization' },
    { name: 'Technical Documentation', icon: Code, color: 'blue', sims: ['feature_prd', 'prd_draft'], description: 'Technical specs, API requirements, and system design' },
    { name: 'Data & Analytics', icon: BarChart3, color: 'amber', sims: [], description: 'Metrics, KPIs, A/B testing, and data-driven decisions' }
  ];

  const getSkillLevel = (skill) => {
    const scores = skill.sims.map(s => simulations[s]?.score || 0).filter(s => s > 0);
    if (scores.length === 0) return { level: 'Not Assessed', progress: 0, score: 0 };
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    if (avg >= 8) return { level: 'Advanced', progress: 90, score: avg.toFixed(1) };
    if (avg >= 6) return { level: 'Intermediate', progress: 60, score: avg.toFixed(1) };
    return { level: 'Beginner', progress: 30, score: avg.toFixed(1) };
  };

  const colorMap = {
    teal: { bg: 'bg-teal-50', iconBg: 'bg-teal-100', text: 'text-teal-600', bar: 'from-teal-500 to-teal-400' },
    emerald: { bg: 'bg-emerald-50', iconBg: 'bg-emerald-100', text: 'text-emerald-600', bar: 'from-emerald-500 to-emerald-400' },
    purple: { bg: 'bg-purple-50', iconBg: 'bg-purple-100', text: 'text-purple-600', bar: 'from-purple-500 to-purple-400' },
    blue: { bg: 'bg-blue-50', iconBg: 'bg-blue-100', text: 'text-blue-600', bar: 'from-blue-500 to-blue-400' },
    amber: { bg: 'bg-amber-50', iconBg: 'bg-amber-100', text: 'text-amber-600', bar: 'from-amber-500 to-amber-400' }
  };

  const assessedSkills = skills.filter(s => getSkillLevel(s).progress > 0);
  const overallLevel = assessedSkills.length === 0 ? 0 : assessedSkills.reduce((a, s) => a + getSkillLevel(s).progress, 0) / skills.length;

  return (
    <div className="p-8 page-bg min-h-full">
      <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200 p-6 mb-8 transform transition-all duration-500 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Overall Skill Level</h2>
            <p className="text-slate-500 text-sm mt-0.5">{assessedSkills.length} of {skills.length} skills assessed</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-teal-600 tracking-tight">{Math.round(overallLevel)}%</div>
          </div>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-1000" style={{ width: `${overallLevel}%` }} />
        </div>
      </div>

      <div className="space-y-4">
        {skills.map((skill, i) => {
          const Icon = skill.icon;
          const colors = colorMap[skill.color];
          const { level, progress, score } = getSkillLevel(skill);
          return (
            <div key={i} className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-slate-200 p-5 transform transition-all duration-500 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${colors.iconBg} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${colors.text}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-slate-900">{skill.name}</h3>
                    <div className="flex items-center gap-3">
                      {score > 0 && <span className="text-sm font-bold text-slate-700">{score}/10</span>}
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${progress > 0 ? `${colors.bg} ${colors.text}` : 'bg-slate-100 text-slate-400'}`}>{level}</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 mb-2">{skill.description}</p>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${colors.bar} rounded-full transition-all duration-1000`} style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================
// PORTFOLIO VIEW
// ============================================

const PortfolioView = ({ simulations, userProfile }) => {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);

  const completedWorks = [
    { key: 'feature_prd', title: 'Acceptance Criteria Workshop', category: 'Product Management', icon: PenLine },
    { key: 'stakeholder_email', title: 'Executive Stakeholder Email', category: 'Stakeholder Management', icon: Mail },
    { key: 'prd_draft', title: 'PRD Drafting', category: 'Technical Writing', icon: FileText }
  ].filter(w => simulations[w.key]?.status === 'completed');

  const totalScore = completedWorks.reduce((a, w) => a + (simulations[w.key]?.score || 0), 0);
  const avgScore = completedWorks.length > 0 ? (totalScore / completedWorks.length).toFixed(1) : 0;

  const handleExport = () => {
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Aptos PM Portfolio - Alex Chen</title>
<style>body{font-family:Inter,system-ui,sans-serif;max-width:700px;margin:40px auto;padding:20px;color:#1e293b}
h1{font-size:28px;margin-bottom:4px}h2{font-size:20px;margin-top:32px;padding-bottom:8px;border-bottom:2px solid #e2e8f0}
.subtitle{color:#64748b;font-size:14px;margin-bottom:24px}.stat{display:inline-block;margin-right:32px;margin-bottom:16px}
.stat-value{font-size:24px;font-weight:700;color:#0d9488}.stat-label{font-size:12px;color:#94a3b8}
.work{padding:16px 0;border-bottom:1px solid #f1f5f9}.work-title{font-weight:600;font-size:16px}
.work-cat{font-size:13px;color:#64748b}.work-score{font-weight:700;color:#0d9488;font-size:18px;float:right}
.badge{display:inline-block;padding:2px 10px;border-radius:99px;font-size:12px;font-weight:500;background:#f0fdfa;color:#0d9488;margin-top:4px}</style></head>
<body><h1>Alex Chen</h1><p class="subtitle">Product Management Portfolio • ${userProfile.role?.replace('_', ' ') || 'PM'} Track</p>
<div><div class="stat"><div class="stat-value">${completedWorks.length}</div><div class="stat-label">Simulations Completed</div></div>
<div class="stat"><div class="stat-value">${avgScore}</div><div class="stat-label">Average Score</div></div></div>
<h2>Completed Work</h2>${completedWorks.map(w => `<div class="work"><span class="work-score">${simulations[w.key].score}/10</span>
<div class="work-title">${w.title}</div><div class="work-cat">${w.category}</div>
<div class="badge">Completed</div></div>`).join('')}
<h2>Skills</h2><p>PRD Writing • Stakeholder Communication • Strategic Thinking • Technical Documentation</p>
<p style="margin-top:40px;font-size:12px;color:#94a3b8">Generated by Aptos Learning Platform</p></body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aptos-portfolio.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-8 page-bg min-h-full">
      <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200 p-6 mb-8 transform transition-all duration-500 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Your PM Portfolio</h2>
            <p className="text-slate-500 text-sm mt-0.5">{completedWorks.length} completed artifacts</p>
          </div>
          <button
            onClick={handleExport}
            disabled={completedWorks.length === 0}
            className={`px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 text-sm transition-all duration-300 ${
              completedWorks.length > 0
                ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:from-teal-500 hover:to-emerald-500 shadow-md hover:-translate-y-0.5'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Download className="w-4 h-4" /> Export Portfolio
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-50 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-slate-900">{completedWorks.length}</div>
            <div className="text-xs text-slate-500">Completed</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-teal-600">{avgScore || '--'}</div>
            <div className="text-xs text-slate-500">Avg Score</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-emerald-600">{completedWorks.length >= 3 ? 'Complete' : 'In Progress'}</div>
            <div className="text-xs text-slate-500">Status</div>
          </div>
        </div>
      </div>

      {completedWorks.length === 0 ? (
        <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200 p-12 text-center transform transition-all duration-500 delay-200 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Award className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-700 mb-2">No completed work yet</h3>
          <p className="text-slate-500 text-sm">Complete simulations to build your portfolio</p>
        </div>
      ) : (
        <div className="space-y-4">
          {completedWorks.map((work, i) => {
            const Icon = work.icon;
            const sim = simulations[work.key];
            return (
              <div key={i} className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-slate-200 p-5 transform transition-all duration-500 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: `${(i + 1) * 100}ms` }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{work.title}</h3>
                    <p className="text-sm text-slate-500">{work.category}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-emerald-600">{sim.score}</div>
                    <div className="text-xs text-slate-400">out of 10</div>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ============================================
// SETTINGS VIEW
// ============================================

const SettingsView = ({ userProfile, onLogout }) => {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);

  return (
    <div className="p-8 page-bg min-h-full">
      <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200 p-6 mb-6 transform transition-all duration-500 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-6">Profile</h2>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Alex Chen</h3>
            <p className="text-slate-500 capitalize">{userProfile.role?.replace('_', ' ') || 'PM'} Track</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Focus Area</p>
            <p className="text-sm font-medium text-slate-900 capitalize">{userProfile.painPoint?.replace('_', ' ') || 'Not set'}</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Tools</p>
            <p className="text-sm font-medium text-slate-900">{userProfile.tools?.join(', ') || 'Not set'}</p>
          </div>
        </div>
      </div>

      <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200 p-6 mb-6 transform transition-all duration-500 delay-100 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-4">Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <div className="flex items-center gap-3"><Bell className="w-5 h-5 text-slate-400" /><span className="text-sm font-medium text-slate-700">Email Notifications</span></div>
            <div className="w-10 h-6 bg-teal-500 rounded-full relative cursor-pointer"><div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" /></div>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <div className="flex items-center gap-3"><Shield className="w-5 h-5 text-slate-400" /><span className="text-sm font-medium text-slate-700">Two-Factor Authentication</span></div>
            <div className="w-10 h-6 bg-slate-200 rounded-full relative cursor-pointer"><div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" /></div>
          </div>
        </div>
      </div>

      <div className={`transform transition-all duration-500 delay-200 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <button onClick={onLogout} className="flex items-center gap-2 px-5 py-3 rounded-xl text-red-600 hover:bg-red-50 font-medium transition-colors text-sm">
          <LogOut className="w-4 h-4" /> Log Out
        </button>
      </div>
    </div>
  );
};

// ============================================
// MAIN APP COMPONENT
// ============================================

function App() {
  const [currentView, setCurrentView] = useState(VIEWS.LANDING);
  const [onboardingStep, setOnboardingStep] = useState(ONBOARDING_STEPS.ROLE);
  const [userProfile, setUserProfile] = useState({
    role: null,
    painPoint: null,
    tools: [],
    experience: null,
    goals: []
  });

  const [simulations, setSimulations] = useState({
    feature_prd: { status: 'not_started', score: 0 },
    stakeholder_email: { status: 'not_started', score: 0 },
    prd_draft: { status: 'not_started', score: 0 }
  });

  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Welcome to Aptos! Start your first simulation to begin learning.', time: 'Just now', read: false, icon: Sparkles, iconBg: 'bg-teal-100', iconColor: 'text-teal-600' },
    { id: 2, text: 'New simulation available: PRD Drafting — practice writing product requirements.', time: '2 hours ago', read: false, icon: FileText, iconBg: 'bg-purple-100', iconColor: 'text-purple-600' },
    { id: 3, text: 'Weekly tip: Use Given/When/Then format for stronger acceptance criteria.', time: '1 day ago', read: false, icon: Lightbulb, iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
    { id: 4, text: 'Your learning path has been personalized based on your profile.', time: '2 days ago', read: true, icon: Compass, iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600' }
  ]);

  const handleMarkNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleOnboardingNext = () => {
    if (onboardingStep < 4) {
      setOnboardingStep(onboardingStep + 1);
    } else {
      setCurrentView(VIEWS.CALIBRATING);
    }
  };

  const handleOnboardingBack = () => {
    if (onboardingStep > 0) {
      setOnboardingStep(onboardingStep - 1);
    }
  };

  const handleCalibrationComplete = () => {
    setCurrentView(VIEWS.DASHBOARD);
  };

  const handleStartSimulation = (simView) => {
    setShowSearch(false);
    setShowNotifications(false);
    setCurrentView(simView);
  };

  const handleUpdateSimulationStatus = (simId, status) => {
    setSimulations(prev => ({
      ...prev,
      [simId]: { ...prev[simId], status }
    }));
  };

  const handleSimulationComplete = (simId, score, extraData = {}) => {
    setSimulations(prev => ({
      ...prev,
      [simId]: { ...prev[simId], status: 'completed', score, ...extraData }
    }));
    setCurrentView(VIEWS.DASHBOARD);
  };

  const handleExitSimulation = () => {
    setCurrentView(VIEWS.DASHBOARD);
  };

  const handleRetrySimulation = (simId, simView) => {
    setSimulations(prev => ({
      ...prev,
      [simId]: { ...prev[simId], status: 'not_started', score: 0 }
    }));
    setCurrentView(simView);
  };

  const handleViewAllSimulations = () => {
    setCurrentView(VIEWS.SIMULATIONS);
  };

  const handleLogout = () => {
    setCurrentView(VIEWS.LANDING);
  };

  const headerProps = {
    showSearch, setShowSearch, showNotifications, setShowNotifications,
    notifications, onMarkNotificationRead: handleMarkNotificationRead,
    searchQuery, setSearchQuery, onSearchSelect: handleStartSimulation
  };

  // Render landing page
  if (currentView === VIEWS.LANDING) {
    return <LandingPage onGetStarted={() => setCurrentView(VIEWS.SIGNUP)} onLogin={() => setCurrentView(VIEWS.LOGIN)} />;
  }

  // Render login
  if (currentView === VIEWS.LOGIN) {
    return (
      <LoginPage
        onLogin={() => setCurrentView(VIEWS.ONBOARDING)}
        onGoToSignUp={() => setCurrentView(VIEWS.SIGNUP)}
      />
    );
  }

  // Render sign up
  if (currentView === VIEWS.SIGNUP) {
    return (
      <SignUpPage
        onSignUp={() => setCurrentView(VIEWS.ONBOARDING)}
        onGoToLogin={() => setCurrentView(VIEWS.LOGIN)}
      />
    );
  }

  // Render onboarding
  if (currentView === VIEWS.ONBOARDING) {
    return (
      <OnboardingStep
        key={onboardingStep}
        step={onboardingStep}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
        onNext={handleOnboardingNext}
        onBack={handleOnboardingBack}
      />
    );
  }

  // Render calibration
  if (currentView === VIEWS.CALIBRATING) {
    return <CalibrationLoading onComplete={handleCalibrationComplete} />;
  }

  // Render Feature PRD Simulation
  if (currentView === VIEWS.SIM_FEATURE_PRD) {
    return (
      <FeaturePRDSimulation
        simulation={simulations.feature_prd}
        onComplete={handleSimulationComplete}
        onExit={handleExitSimulation}
        onUpdateStatus={handleUpdateSimulationStatus}
      />
    );
  }

  // Render Stakeholder Email Simulation
  if (currentView === VIEWS.SIM_STAKEHOLDER_EMAIL) {
    return (
      <StakeholderEmailSimulation
        simulation={simulations.stakeholder_email}
        onComplete={handleSimulationComplete}
        onExit={handleExitSimulation}
        onUpdateStatus={handleUpdateSimulationStatus}
      />
    );
  }

  // Render PRD Draft Simulation
  if (currentView === VIEWS.SIM_PRD_DRAFT) {
    return (
      <PRDDraftSimulation
        simulation={simulations.prd_draft}
        onComplete={handleSimulationComplete}
        onExit={handleExitSimulation}
        onUpdateStatus={handleUpdateSimulationStatus}
      />
    );
  }

  // Render dashboard views
  const renderMainContent = () => {
    switch (currentView) {
      case VIEWS.SIMULATIONS:
        return (
          <>
            <DashboardHeader title="Simulations Library" subtitle="Practice real-world PM scenarios" {...headerProps} />
            <SimulationsLibrary simulations={simulations} onStartSimulation={handleStartSimulation} onRetrySimulation={handleRetrySimulation} />
          </>
        );
      case VIEWS.MY_PATH:
        return (
          <>
            <DashboardHeader title="My Learning Path" subtitle="Track your progress and skill development" {...headerProps} />
            <MyPathView simulations={simulations} onStartSimulation={handleStartSimulation} onRetrySimulation={handleRetrySimulation} />
          </>
        );
      case VIEWS.SKILLS:
        return (
          <>
            <DashboardHeader title="Skills" subtitle="Track your PM skill development" {...headerProps} />
            <SkillsView simulations={simulations} />
          </>
        );
      case VIEWS.PORTFOLIO:
        return (
          <>
            <DashboardHeader title="Portfolio" subtitle="Your completed PM work artifacts" {...headerProps} />
            <PortfolioView simulations={simulations} userProfile={userProfile} />
          </>
        );
      case VIEWS.SETTINGS:
        return (
          <>
            <DashboardHeader title="Settings" subtitle="Manage your account and preferences" {...headerProps} />
            <SettingsView userProfile={userProfile} onLogout={handleLogout} />
          </>
        );
      default:
        return (
          <>
            <DashboardHeader title="Welcome back, Alex" subtitle="Continue your Product Management journey" {...headerProps} />
            <DashboardMain simulations={simulations} onStartSimulation={handleStartSimulation} onViewAllSimulations={handleViewAllSimulations} onRetrySimulation={handleRetrySimulation} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen page-bg flex font-sans">
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        userProfile={userProfile}
      />
      <div className="flex-1 overflow-auto">
        {renderMainContent()}
      </div>
    </div>
  );
}

export default App;
