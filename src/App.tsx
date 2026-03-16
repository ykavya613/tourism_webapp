import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, Globe, TrendingUp, Leaf, 
  MessageSquare, ChevronRight, LogIn, Info, Star, Phone, Mail,
  Menu, X, ArrowRight, Download, Share2, ShieldCheck, Zap, Activity, BarChart3, RotateCcw,
  Bot, Send, Sparkles, AlertTriangle, ArrowUpRight, ArrowDownRight, Wind, Plane,
  Heart, Calendar, MapPin, Database, Layers, Compass, Briefcase, Stethoscope, Scale
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ScatterChart, Scatter, ZAxis
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

// --- Types ---
type Page = 'landing' | 'auth' | 'home' | 'about' | 'features' | 'dashboard' | 'insights' | 'governments' | 'policymakers' | 'tourists';

// --- Mock Data ---
const tourismOverview = [
  { month: 'Jan', year: 2023, visitors: 4500, revenue: 1200, arrivals: 4200, departures: 3800, forecast: 4400, gdp_contribution: 4.2, inbound_flow: 4200, outbound_flow: 3800 },
  { month: 'Feb', year: 2023, visitors: 5200, revenue: 1500, arrivals: 4800, departures: 4100, forecast: 5000, gdp_contribution: 4.5, inbound_flow: 4800, outbound_flow: 4100 },
  { month: 'Mar', year: 2023, visitors: 6100, revenue: 1800, arrivals: 5900, departures: 5200, forecast: 6300, gdp_contribution: 4.8, inbound_flow: 5900, outbound_flow: 5200 },
  { month: 'Apr', year: 2023, visitors: 5800, revenue: 1600, arrivals: 5500, departures: 4900, forecast: 6000, gdp_contribution: 4.6, inbound_flow: 5500, outbound_flow: 4900 },
  { month: 'May', year: 2023, visitors: 7200, revenue: 2100, arrivals: 6800, departures: 6100, forecast: 7500, gdp_contribution: 5.1, inbound_flow: 6800, outbound_flow: 6100 },
  { month: 'Jun', year: 2023, visitors: 8500, revenue: 2800, arrivals: 8100, departures: 7200, forecast: 8800, gdp_contribution: 5.8, inbound_flow: 8100, outbound_flow: 7200 },
  { month: 'Jul', year: 2023, visitors: 9800, revenue: 3200, arrivals: 9500, departures: 8500, forecast: 10500, gdp_contribution: 6.2, inbound_flow: 9500, outbound_flow: 8500 },
  { month: 'Aug', year: 2023, visitors: 9400, revenue: 3100, arrivals: 9200, departures: 8200, forecast: 10000, gdp_contribution: 6.0, inbound_flow: 9200, outbound_flow: 8200 },
  { month: 'Sep', year: 2023, visitors: 7800, revenue: 2500, arrivals: 7500, departures: 6800, forecast: 8200, gdp_contribution: 5.4, inbound_flow: 7500, outbound_flow: 6800 },
  { month: 'Oct', year: 2023, visitors: 6500, revenue: 2100, arrivals: 6200, departures: 5800, forecast: 7000, gdp_contribution: 4.9, inbound_flow: 6200, outbound_flow: 5800 },
  { month: 'Nov', year: 2023, visitors: 5500, revenue: 1800, arrivals: 5200, departures: 4800, forecast: 5800, gdp_contribution: 4.5, inbound_flow: 5200, outbound_flow: 4800 },
  { month: 'Dec', year: 2023, visitors: 6800, revenue: 2200, arrivals: 6500, departures: 6000, forecast: 7200, gdp_contribution: 5.0, inbound_flow: 6500, outbound_flow: 6000 },
];

const touristDestinations = [
  { name: 'Serene Temple', country: 'Morocco', continent: 'Africa', type: 'Beach', cost: 174.84, season: 'Summer', rating: 4.5, visitors: 7.45, unesco: 'No' },
  { name: 'Sacred Valley', country: 'Germany', continent: 'Europe', type: 'Religious', cost: 94.41, season: 'Summer', rating: 4.6, visitors: 1.98, unesco: 'No' },
  { name: 'Sacred Plaza', country: 'Australia', continent: 'Oceania', type: 'Nature', cost: 120.96, season: 'Summer', rating: 4.3, visitors: 2.24, unesco: 'No' },
  { name: 'Golden Ruins', country: 'Mexico', continent: 'North America', type: 'Adventure', cost: 162.1, season: 'Spring', rating: 3.9, visitors: 4.6, unesco: 'No' },
  { name: 'Hidden Valley', country: 'Thailand', continent: 'Asia', type: 'Historical', cost: 190.82, season: 'Spring', rating: 4.0, visitors: 1.83, unesco: 'Yes' },
  { name: 'Grand Valley', country: 'Brazil', continent: 'South America', type: 'Beach', cost: 118.53, season: 'Autumn', rating: 4.7, visitors: 5.39, unesco: 'No' },
  { name: 'Ancient Beach', country: 'New Zealand', continent: 'Oceania', type: 'Historical', cost: 122.78, season: 'Spring', rating: 4.5, visitors: 6.27, unesco: 'No' },
  { name: 'Serene Valley', country: 'Kenya', continent: 'Africa', type: 'City', cost: 119.99, season: 'Spring', rating: 4.8, visitors: 1.43, unesco: 'No' },
  { name: 'Hidden Ruins', country: 'China', continent: 'Asia', type: 'Historical', cost: 119.91, season: 'Autumn', rating: 5.0, visitors: 1.66, unesco: 'No' },
  { name: 'Ancient Park', country: 'Japan', continent: 'Asia', type: 'Historical', cost: 123.32, season: 'Winter', rating: 4.5, visitors: 9.14, unesco: 'No' },
];

const indiaDestinations = [
  { id: 1, name: 'Taj Mahal', state: 'Uttar Pradesh', type: 'Historical', popularity: 8.69, bestTime: 'Nov-Feb' },
  { id: 2, name: 'Goa Beaches', state: 'Goa', type: 'Beach', popularity: 8.60, bestTime: 'Nov-Mar' },
  { id: 3, name: 'Jaipur City', state: 'Rajasthan', type: 'City', popularity: 9.22, bestTime: 'Oct-Mar' },
  { id: 4, name: 'Kerala Backwaters', state: 'Kerala', type: 'Nature', popularity: 7.97, bestTime: 'Sep-Mar' },
  { id: 5, name: 'Leh Ladakh', state: 'Jammu and Kashmir', type: 'Adventure', popularity: 8.39, bestTime: 'Apr-Jun' },
];

const locationData = [
  { name: 'Paris', arrivals: 18.2, revenue: 6.8, satisfaction: 88, risk: 2.4, hospital_availability: 92, corruption_index: 78, digital_nomad_score: 72, safety_index: 65, visa_friction: 0.25 },
  { name: 'London', arrivals: 16.5, revenue: 6.2, satisfaction: 85, risk: 2.1, hospital_availability: 88, corruption_index: 82, digital_nomad_score: 85, safety_index: 70, visa_friction: 0.22 },
  { name: 'New York', arrivals: 15.6, revenue: 5.4, satisfaction: 85, risk: 3.1, hospital_availability: 95, corruption_index: 75, digital_nomad_score: 88, safety_index: 58, visa_friction: 0.28 },
  { name: 'Tokyo', arrivals: 12.4, revenue: 4.2, satisfaction: 92, risk: 1.2, hospital_availability: 98, corruption_index: 85, digital_nomad_score: 78, safety_index: 92, visa_friction: 0.18 },
  { name: 'Dubai', arrivals: 16.8, revenue: 7.2, satisfaction: 87, risk: 2.1, hospital_availability: 90, corruption_index: 70, digital_nomad_score: 82, safety_index: 85, visa_friction: 0.21 },
  { name: 'Singapore', arrivals: 14.2, revenue: 4.8, satisfaction: 90, risk: 1.5, hospital_availability: 96, corruption_index: 88, digital_nomad_score: 92, safety_index: 95, visa_friction: 0.15 },
  { name: 'Zurich', arrivals: 8.5, revenue: 3.1, satisfaction: 95, risk: 0.8, hospital_availability: 99, corruption_index: 92, digital_nomad_score: 80, safety_index: 98, visa_friction: 0.12 },
];

const economicImpact = [
  { sector: 'Accommodation', value: 45, revenue: 162.2, occupancy: 78, daily_income: 150, transport_quality: 7.5 },
  { sector: 'Transport', value: 25, revenue: 90.1, occupancy: 65, daily_income: 80, transport_quality: 8.2 },
  { sector: 'Food & Beverage', value: 20, revenue: 72.5, occupancy: 82, daily_income: 120, transport_quality: 6.8 },
  { sector: 'Entertainment', value: 10, revenue: 36.2, occupancy: 55, daily_income: 200, transport_quality: 7.0 },
];

const sustainabilityData = [
  { year: '2019', carbon: 125, waste: 85, eco_revenue: 12.5, sustainability_index: 18.4, eco_efficiency: 0.10, green_power: 1.0, arrivals: 1450, total_revenue: 1250 },
  { year: '2020', carbon: 120, waste: 80, eco_revenue: 15.2, sustainability_index: 21.52, eco_efficiency: 0.12, green_power: 1.2, arrivals: 400, total_revenue: 350 },
  { year: '2021', carbon: 110, waste: 75, eco_revenue: 18.5, sustainability_index: 25.10, eco_efficiency: 0.16, green_power: 1.5, arrivals: 650, total_revenue: 580 },
  { year: '2022', carbon: 95, waste: 60, eco_revenue: 22.1, sustainability_index: 32.45, eco_efficiency: 0.23, green_power: 2.1, arrivals: 1100, total_revenue: 980 },
  { year: '2023', carbon: 80, waste: 50, eco_revenue: 27.44, sustainability_index: 45.80, eco_efficiency: 0.34, green_power: 2.8, arrivals: 1350, total_revenue: 1180 },
  { year: '2024', carbon: 65, waste: 40, eco_revenue: 35.2, sustainability_index: 58.20, eco_efficiency: 0.54, green_power: 3.5, arrivals: 1500, total_revenue: 1320 },
];

const visaFlows = [
  { country: 'China', tourist: 45, student: 25, business: 20, work: 10, friction: 0.45, volatility: 12 },
  { country: 'USA', tourist: 55, student: 15, business: 25, work: 5, friction: 0.22, volatility: 8 },
  { country: 'Germany', tourist: 40, student: 20, business: 30, work: 10, friction: 0.15, volatility: 5 },
  { country: 'India', tourist: 35, student: 40, business: 15, work: 10, friction: 0.65, volatility: 15 },
  { country: 'Japan', tourist: 50, student: 10, business: 35, work: 5, friction: 0.18, volatility: 7 },
];

const envImpactScatter = [
  { arrivals: 100, co2: 250, country: 'France' },
  { arrivals: 200, co2: 450, country: 'Spain' },
  { arrivals: 150, co2: 300, country: 'USA' },
  { arrivals: 80, co2: 150, country: 'Italy' },
  { arrivals: 300, co2: 800, country: 'China' },
  { arrivals: 120, co2: 200, country: 'Mexico' },
];

const COLORS = ['#87CEEB', '#800080', '#800000', '#F27D26', '#059669'];

// --- Components ---

const Navbar = ({ currentPage, setPage, isAuthenticated, setIsAuthenticated }: { 
  currentPage: Page, 
  setPage: (p: Page) => void,
  isAuthenticated: boolean,
  setIsAuthenticated: (b: boolean) => void
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: LayoutDashboard },
    { id: 'about', label: 'About', icon: Info },
    { id: 'features', label: 'Features', icon: Star },
    { id: 'dashboard', label: 'Dashboard', icon: Globe },
    { id: 'insights', label: 'Insights', icon: TrendingUp },
  ];

  if (currentPage === 'landing' || currentPage === 'auth') return null;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => setPage('home')}>
              <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold">T</div>
              <span className="text-xl font-bold bg-gradient-to-r from-sky-600 to-purple-700 bg-clip-text text-transparent">
                TourismAnalytics
              </span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setPage(item.id as Page)}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  currentPage === item.id ? 'text-sky-600' : 'text-gray-600 hover:text-sky-500'
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => { setIsAuthenticated(false); setPage('landing'); }}
              className="bg-maroon-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-maroon-900 transition-colors"
              style={{ backgroundColor: '#800000' }}
            >
              Sign Out
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setPage(item.id as Page); setIsOpen(false); }}
                  className="flex items-center gap-3 w-full px-3 py-3 text-base font-medium text-gray-700 hover:bg-sky-50 rounded-lg"
                >
                  <item.icon size={20} className="text-sky-500" />
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => { setIsAuthenticated(false); setPage('landing'); }}
                className="w-full mt-4 bg-maroon-800 text-white px-4 py-3 rounded-lg text-base font-medium"
                style={{ backgroundColor: '#800000' }}
              >
                Sign Out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const LandingPage = ({ onGetStarted, setPage, isAuthenticated }: { onGetStarted: () => void, setPage: (p: Page) => void, isAuthenticated: boolean }) => (
  <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
    {/* Background Image with Overlay */}
    <div 
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
    </div>

    <div className="relative z-10 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="inline-block px-4 py-1.5 mb-6 rounded-full bg-sky-500/20 border border-sky-400/30 backdrop-blur-md"
      >
        <span className="text-sky-300 text-sm font-bold tracking-wider uppercase">Next-Gen Tourism Analytics</span>
      </motion.div>
      
      <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-8 leading-tight tracking-tighter">
        Navigate the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-400">Global Travel</span>
      </h1>
      
      <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
        Empowering stakeholders with real-time insights, predictive trends, and sustainability metrics for a smarter tourism ecosystem.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button 
          onClick={onGetStarted}
          className="group px-10 py-5 bg-sky-500 text-white rounded-2xl font-bold text-lg hover:bg-sky-600 transition-all hover:scale-105 flex items-center gap-3 shadow-xl shadow-sky-500/20"
        >
          {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>

    {/* Floating Stats */}
    <div className="absolute bottom-12 left-0 right-0 z-10 hidden md:flex justify-center gap-20">
      {[
        { label: 'Total Arrivals', value: '21B+' },
        { label: 'Global Receipts', value: '$131T' },
        { label: 'Risk Accuracy', value: '94.2%' }
      ].map((stat, i) => (
        <div key={i} className="text-center">
          <p className="text-sky-400 font-bold text-2xl mb-1">{stat.value}</p>
          <p className="text-gray-400 text-xs uppercase tracking-widest">{stat.label}</p>
        </div>
      ))}
    </div>
  </div>
);

const AuthPage = ({ onLogin }: { onLogin: () => void }) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot-password' | 'otp-verification' | 'mobile-login'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [dob, setDob] = useState('');
  const [occupation, setOccupation] = useState('');
  const [country, setCountry] = useState('');
  const [otp, setOtp] = useState('');
  const [verificationCode, setVerificationCode] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setMode('otp-verification');
    alert('Verification codes sent to email and mobile!');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Verification code sent to your email!');
    setMode('otp-verification');
  };

  const handleMobileLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert('OTP sent to your mobile number!');
    setMode('otp-verification');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full bg-white rounded-[3rem] shadow-2xl p-12 border border-gray-100"
      >
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-br from-sky-500 to-purple-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-sky-100 rotate-3">
            <LogIn size={40} />
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">
            {mode === 'login' && 'Welcome Back'}
            {mode === 'signup' && 'Request Access'}
            {mode === 'forgot-password' && 'Recover Password'}
            {mode === 'otp-verification' && 'Verify Identity'}
            {mode === 'mobile-login' && 'Mobile Sign In'}
          </h2>
          <p className="text-gray-500 mt-3 font-medium">
            {mode === 'login' && 'Sign in to access the global intelligence platform'}
            {mode === 'signup' && 'Complete the form to request professional access'}
            {mode === 'forgot-password' && 'Enter your email to receive a recovery code'}
            {mode === 'otp-verification' && 'Enter the codes sent to your devices'}
            {mode === 'mobile-login' && 'Enter your mobile number to receive an OTP'}
          </p>
        </div>

        {mode === 'login' && (
          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 outline-none transition-all bg-gray-50/50"
                  placeholder="name@company.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Password</label>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 outline-none transition-all bg-gray-50/50"
                  placeholder="••••••••"
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-5 h-5 rounded-lg border-gray-300 text-sky-500 focus:ring-sky-500" />
                <span className="text-gray-600 font-medium group-hover:text-gray-900">Remember me</span>
              </label>
              <button 
                type="button"
                onClick={() => setMode('forgot-password')}
                className="text-sky-600 font-bold hover:text-sky-700 transition-colors"
              >
                Forgot password?
              </button>
            </div>
            <button 
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-sky-500 to-purple-700 text-white rounded-2xl font-black text-xl shadow-xl shadow-sky-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Sign In
            </button>
            
            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
                <span className="px-6 bg-white text-gray-400">Secure Options</span>
              </div>
            </div>

            <button 
              type="button"
              onClick={() => setMode('mobile-login')}
              className="w-full py-5 bg-white border-2 border-gray-100 text-gray-700 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-4 group"
            >
              <Phone size={24} className="text-sky-500 group-hover:scale-110 transition-transform" />
              Sign in with Mobile Number
            </button>
          </form>
        )}

        {mode === 'signup' && (
          <form className="space-y-6" onSubmit={handleSignUp}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Full Name</label>
                <input 
                  type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email Address</label>
                <input 
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Mobile Number</label>
                <input 
                  type="tel" required value={mobile} onChange={(e) => setMobile(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                  placeholder="+1 234 567 890"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Password</label>
                <input 
                  type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Confirm Password</label>
                <input 
                  type="password" required
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Date of Birth</label>
                <input 
                  type="date" required value={dob} onChange={(e) => setDob(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Occupation</label>
                <input 
                  type="text" required value={occupation} onChange={(e) => setOccupation(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                  placeholder="Policy Analyst"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Country of Residence</label>
                <input 
                  type="text" required value={country} onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                  placeholder="United States"
                />
              </div>
            </div>
            <button 
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-sky-500 to-purple-700 text-white rounded-2xl font-black text-xl shadow-xl hover:scale-[1.02] transition-all"
            >
              Request Professional Access
            </button>
            <button type="button" onClick={() => setMode('login')} className="w-full text-gray-500 font-bold hover:text-gray-900">Back to Login</button>
          </form>
        )}

        {mode === 'forgot-password' && (
          <form className="space-y-6" onSubmit={handleForgotPassword}>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email Address</label>
              <input 
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                placeholder="john@example.com"
              />
            </div>
            <button 
              type="submit"
              className="w-full py-5 bg-sky-500 text-white rounded-2xl font-black text-xl shadow-xl hover:bg-sky-600 transition-all"
            >
              Send Recovery Code
            </button>
            <button type="button" onClick={() => setMode('login')} className="w-full text-gray-500 font-bold hover:text-gray-900">Back to Login</button>
          </form>
        )}

        {mode === 'mobile-login' && (
          <form className="space-y-6" onSubmit={handleMobileLogin}>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Mobile Number</label>
              <input 
                type="tel" required value={mobile} onChange={(e) => setMobile(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                placeholder="+1 234 567 890"
              />
            </div>
            <button 
              type="submit"
              className="w-full py-5 bg-sky-500 text-white rounded-2xl font-black text-xl shadow-xl hover:bg-sky-600 transition-all"
            >
              Send OTP Code
            </button>
            <button type="button" onClick={() => setMode('login')} className="w-full text-gray-500 font-bold hover:text-gray-900">Back to Login</button>
          </form>
        )}

        {mode === 'otp-verification' && (
          <form className="space-y-6" onSubmit={handleVerify}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Verification Code</label>
                <input 
                  type="text" required value={otp} onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 text-center text-3xl font-black tracking-[0.5em] focus:ring-4 focus:ring-sky-500/10 outline-none bg-gray-50/50"
                  placeholder="000000"
                  maxLength={6}
                />
              </div>
            </div>
            <button 
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-sky-500 to-purple-700 text-white rounded-2xl font-black text-xl shadow-xl hover:scale-[1.02] transition-all"
            >
              Verify & Continue
            </button>
            <div className="text-center">
              <button type="button" onClick={() => alert('New code sent!')} className="text-sky-600 font-bold hover:underline">Resend Code</button>
            </div>
          </form>
        )}

        {mode === 'login' && (
          <div className="mt-10 text-center text-sm text-gray-500 font-medium">
            Don't have an account? <button onClick={() => setMode('signup')} className="text-sky-600 font-black hover:underline ml-1">Request Access</button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <div className="min-h-screen bg-gray-50 relative overflow-hidden">
    {/* Background Image Layer */}
    <div 
      className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    />
    {/* Hero Section with Background */}
    <div className="relative h-[700px] overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1920&q=80" 
        alt="Tourism Background" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent flex items-center px-4">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl text-white"
          >
            <span className="text-sky-400 font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Strategic Command</span>
            <h2 className="text-7xl font-black mb-8 leading-[0.9] tracking-tighter">Global <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-white">Tourism Intelligence</span></h2>
            <p className="text-xl opacity-80 mb-12 leading-relaxed font-light max-w-xl">
              Real-time monitoring of global mobility flows, economic impact signals, and environmental sustainability benchmarks.
            </p>
            <div className="flex gap-6">
              <button 
                onClick={() => setPage('dashboard')}
                className="px-12 py-5 bg-sky-500 text-white rounded-2xl font-bold text-lg hover:bg-sky-400 transition-all shadow-[0_0_30px_rgba(14,165,233,0.3)]"
              >
                Launch Dashboard
              </button>
              <button 
                onClick={() => setPage('features')}
                className="px-12 py-5 bg-white/10 text-white border border-white/20 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-md"
              >
                Explore Features
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 py-32 relative z-20 -mt-24">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-32">
        {[
          { title: 'Total Arrivals', value: '21B', trend: '+12.4%', color: 'from-sky-500 to-sky-600', icon: Users, desc: 'Global visitor count ✈️' },
          { title: 'Tourism Receipts', value: '$131.37T', trend: '+8.2%', color: 'from-purple-600 to-purple-800', icon: TrendingUp, desc: 'Global economic intake 💰' },
          { title: 'Sustainability', value: '21.52', trend: '+15.1%', color: 'from-emerald-500 to-emerald-700', icon: Leaf, desc: 'Global green score 🌱' },
          { title: 'Risk Score', value: '2.95', trend: '-2.4%', color: 'from-rose-600 to-rose-800', icon: Globe, desc: 'Volatility assessment 🛡️' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl border border-white/50 hover:shadow-sky-500/10 transition-all group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <span className={`font-bold text-xs px-3 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                {stat.trend}
              </span>
            </div>
            <h3 className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">{stat.title}</h3>
            <p className="text-3xl font-black text-gray-900 mb-2 tracking-tighter">{stat.value}</p>
            <p className="text-[10px] text-gray-400 font-medium">{stat.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Global Tourism Insights Section */}
      <div className="my-32">
        <div className="text-center mb-20">
          <span className="text-sky-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Market Intelligence</span>
          <h2 className="text-5xl font-black text-gray-900 tracking-tight mb-6">Global Tourism <span className="text-sky-500">Insights</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">A comprehensive overview of the international tourism landscape, driven by real-time data and economic signals.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 bg-white p-12 rounded-[3.5rem] shadow-2xl border border-gray-100">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-black text-gray-900">International Growth Curve</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-sky-500 rounded-full" />
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Arrivals</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full" />
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Revenue</span>
                </div>
              </div>
            </div>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tourismOverview}>
                  <defs>
                    <linearGradient id="colorArrivals" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <Tooltip contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
                  <Area type="monotone" dataKey="arrivals" stroke="#0ea5e9" strokeWidth={4} fillOpacity={1} fill="url(#colorArrivals)" />
                  <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={4} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-sky-50 rounded-3xl border border-sky-100">
                <h4 className="font-black text-sky-900 mb-2">Economic Impact</h4>
                <p className="text-sm text-sky-800 leading-relaxed">International tourism receipts reached $1.4 trillion in 2023, a 95% recovery compared to pre-pandemic levels. Tourism now contributes over 10% to global GDP.</p>
              </div>
              <div className="p-6 bg-purple-50 rounded-3xl border border-purple-100">
                <h4 className="font-black text-purple-900 mb-2">Destination Growth</h4>
                <p className="text-sm text-purple-800 leading-relaxed">Emerging markets in Asia and the Middle East are seeing a 15-20% higher growth rate in arrivals compared to established Western hubs.</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {[
              { label: 'Global Revenue', value: '$1.4T', desc: 'Total international receipts', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50' },
              { label: 'Arrivals Growth', value: '+12.4%', desc: 'Year-over-year increase', icon: Users, color: 'text-sky-500', bg: 'bg-sky-50' },
              { label: 'GDP Contribution', value: '10.2%', desc: 'Impact on national economies', icon: Globe, color: 'text-purple-500', bg: 'bg-purple-50' },
              { label: 'Eco-Efficiency', value: '0.54', desc: 'Revenue per carbon unit', icon: Leaf, color: 'text-teal-500', bg: 'bg-teal-50' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                whileHover={{ x: 10 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 flex items-center gap-6"
              >
                <div className={`w-16 h-16 ${stat.bg} rounded-2xl flex items-center justify-center ${stat.color}`}>
                  <stat.icon size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500 font-medium">{stat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Stakeholder Sections with Backgrounds */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 my-24">
        {[
          { 
            title: 'For Governments 🏛️', 
            desc: 'Track tax revenue, employment, and economic contribution of tourism to national GDP.', 
            icon: Info, 
            page: 'governments',
            bg: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=600&q=80',
            stats: [
              { label: 'Revenue Growth', value: '+12.4%' },
              { label: 'Job Creation', value: '450K+' }
            ]
          },
          { 
            title: 'For Policy Makers 📜', 
            desc: 'Analyze visa flows, friction indicators, and sustainability metrics to shape future regulations.', 
            icon: Star, 
            page: 'policymakers',
            bg: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
            stats: [
              { label: 'Visa Friction', value: '-5.2%' },
              { label: 'Eco Compliance', value: '88%' }
            ]
          },
          { 
            title: 'For Tourists 🎒', 
            desc: 'Discover trending destinations, satisfaction scores, and average spending patterns.', 
            icon: Globe, 
            page: 'tourists',
            bg: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
            stats: [
              { label: 'Satisfaction', value: '94.2%' },
              { label: 'Avg. Spend', value: '$2.4K' }
            ]
          },
        ].map((stakeholder, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -10 }}
            onClick={() => setPage(stakeholder.page as Page)}
            className="relative h-[500px] rounded-[3rem] overflow-hidden cursor-pointer group shadow-xl"
          >
            <img 
              src={stakeholder.bg} 
              alt={stakeholder.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/90 group-hover:via-black/60 transition-all" />
            <div className="absolute inset-0 p-10 flex flex-col justify-end">
              <div className="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center text-white mb-6 border border-white/20 group-hover:bg-sky-500 transition-colors">
                <stakeholder.icon size={28} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{stakeholder.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-8">
                {stakeholder.desc}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                {stakeholder.stats.map((stat, j) => (
                  <div key={j} className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
                    <p className="text-[10px] text-sky-400 font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                    <p className="text-lg font-black text-white">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
                Explore Strategic Insights <ChevronRight size={18} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  </div>
);



const GovernmentsPage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <div className="min-h-screen bg-gray-50 relative overflow-hidden">
    {/* Background Image Layer */}
    <div 
      className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=2000&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    />
    {/* Header */}
    <div className="relative h-[400px] overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1920&q=80" 
        alt="Government Analytics" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/60 to-transparent flex items-center px-4">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl text-white"
          >
            <span className="text-sky-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Public Sector Intelligence</span>
            <h2 className="text-5xl font-black mb-6 tracking-tighter leading-[0.9]">National Tourism <br/><span className="text-sky-400">Economic Impact</span></h2>
            <p className="text-lg opacity-80 mb-8 leading-relaxed font-light">
              Strategic oversight of tourism revenue, employment generation, and infrastructure utilization for national development.
            </p>
          </motion.div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
      <motion.button 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => setPage('home')}
        className="mb-8 flex items-center gap-2 text-sky-600 font-bold hover:text-sky-700 transition-colors bg-white/50 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/50"
      >
        <ChevronRight className="rotate-180" size={20} /> Back to Command Center
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
              <h3 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Revenue & Growth Trends 📈</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={tourismOverview}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 p-6 bg-sky-50 rounded-2xl border border-sky-100">
                <p className="text-sm text-sky-900 leading-relaxed">
                  <strong>Analysis:</strong> Tourism revenue is projected to grow by 12.4% annually. Governments should focus on high-yield traveler segments to maximize tax collection while maintaining infrastructure.
                </p>
              </div>
            </div>

            {/* New Graph: Tourism Contribution Indicators */}
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
              <h3 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Tourism Contribution Indicators 📊</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tourismOverview}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                    <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="arrivals" fill="#8b5cf6" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 p-6 bg-purple-50 rounded-2xl border border-purple-100">
                <p className="text-sm text-purple-900 leading-relaxed">
                  <strong>Insight:</strong> The tourism ratio remains stable at 10.2%, indicating a healthy balance between tourism and other economic sectors.
                </p>
              </div>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Users size={20} className="text-sky-500" /> Employment Impact
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <p className="text-3xl font-black text-gray-900">450K+</p>
                  <p className="text-emerald-500 font-bold text-sm">+5.2% YoY</p>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-sky-500 h-full w-[75%]" />
                </div>
                <p className="text-xs text-gray-500">Direct and indirect jobs supported by the tourism sector.</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Leaf size={20} className="text-emerald-500" /> Green Earning Power
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <p className="text-3xl font-black text-gray-900">0.54</p>
                  <p className="text-emerald-500 font-bold text-sm">+15% Efficiency</p>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[60%]" />
                </div>
                <p className="text-xs text-gray-500">Revenue generated per unit of carbon footprint.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-gray-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/20 rounded-full blur-3xl -mr-10 -mt-10" />
            <h4 className="text-xl font-bold mb-6 relative z-10">Strategic Forecast 🔮</h4>
            <div className="space-y-6 relative z-10">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] text-sky-400 font-bold uppercase tracking-widest mb-1">Revenue Prediction</p>
                <p className="text-lg font-bold">Expected $145T by 2027</p>
                <p className="text-xs text-gray-400 mt-2">Based on current arrivals growth and spending patterns.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mb-1">Sustainability Outlook</p>
                <p className="text-lg font-bold">85% Eco-Compliance</p>
                <p className="text-xs text-gray-400 mt-2">Projected improvement in green earning power across major cities.</p>
              </div>
              <button 
                onClick={() => setPage('dashboard')}
                className="w-full py-4 bg-sky-500 text-white rounded-xl font-bold hover:bg-sky-400 transition-all shadow-lg shadow-sky-500/20"
              >
                View Full Economic Report
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
            <h4 className="font-bold text-gray-900 mb-6">Key Policy Areas</h4>
            <div className="space-y-4">
              {[
                { label: 'Infrastructure Investment', value: 'High Priority' },
                { label: 'Digital Transformation', value: 'In Progress' },
                { label: 'Sustainable Regulation', value: 'Critical' },
                { label: 'Workforce Development', value: 'Moderate' }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <span className="text-xs font-bold text-sky-600">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const PolicyMakersPage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <div className="min-h-screen bg-gray-50 relative overflow-hidden">
    {/* Background Image Layer */}
    <div 
      className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    />
    {/* Header */}
    <div className="relative h-[400px] overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80" 
        alt="Policy Analytics" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-purple-900/60 to-transparent flex items-center px-4">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl text-white"
          >
            <span className="text-purple-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Regulatory Intelligence</span>
            <h2 className="text-5xl font-black mb-6 tracking-tighter leading-[0.9]">Visa Flows & <br/><span className="text-purple-400">Sustainability Policy</span></h2>
            <p className="text-lg opacity-80 mb-8 leading-relaxed font-light">
              Data-driven frameworks for visa friction reduction, cross-border mobility, and environmental regulation.
            </p>
          </motion.div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
      <motion.button 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => setPage('home')}
        className="mb-8 flex items-center gap-2 text-sky-600 font-bold hover:text-sky-700 transition-colors bg-white/50 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/50"
      >
        <ChevronRight className="rotate-180" size={20} /> Back to Command Center
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
              <h3 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Visa Friction vs. Mobility 🛂</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis type="number" dataKey="friction" name="Friction" unit="pts" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                    <YAxis type="number" dataKey="tourist" name="Tourist Flow" unit="M" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="Visa Flows" data={visaFlows} fill="#8b5cf6" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 p-6 bg-purple-50 rounded-2xl border border-purple-100">
                <p className="text-sm text-purple-900 leading-relaxed">
                  <strong>Policy Insight:</strong> Reducing visa friction by 10% correlates with a 15% increase in high-spending visitor flows. Policy makers should prioritize digital visa frameworks.
                </p>
              </div>
            </div>

            {/* New Graph: Sustainability Indicators */}
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
              <h3 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Sustainability Indicators 🌿</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tourismOverview}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                    <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="revenue" fill="#10b981" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                <p className="text-sm text-emerald-900 leading-relaxed">
                  <strong>Environmental Impact:</strong> Current sustainability scores show a 15% improvement in eco-efficiency across major tourism hubs. Mandating green reporting is the next step.
                </p>
              </div>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Globe size={20} className="text-purple-500" /> Regional Distribution
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <p className="text-3xl font-black text-gray-900">82%</p>
                  <p className="text-emerald-500 font-bold text-sm">Balanced</p>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full w-[82%]" />
                </div>
                <p className="text-xs text-gray-500">Percentage of regions meeting sustainability benchmarks.</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <ShieldCheck size={20} className="text-rose-500" /> Risk Trend Prediction
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <p className="text-3xl font-black text-gray-900">Low</p>
                  <p className="text-emerald-500 font-bold text-sm">Stable Outlook</p>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-rose-500 h-full w-[30%]" />
                </div>
                <p className="text-xs text-gray-500">Predicted volatility in tourism arrivals for the next 12 months.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-purple-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10" />
            <h4 className="text-xl font-bold mb-6 relative z-10">Regulatory Outlook ⚖️</h4>
            <div className="space-y-6 relative z-10">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] text-purple-300 font-bold uppercase tracking-widest mb-1">Visa Friction Target</p>
                <p className="text-lg font-bold">Reduce to 0.25 by 2026</p>
                <p className="text-xs text-gray-400 mt-2">Aiming for seamless cross-border mobility for low-risk travelers.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest mb-1">Sustainability Mandate</p>
                <p className="text-lg font-bold">100% Green Reporting</p>
                <p className="text-xs text-gray-400 mt-2">Mandatory eco-efficiency reporting for all major tourism operators.</p>
              </div>
              <button 
                onClick={() => setPage('insights')}
                className="w-full py-4 bg-white text-purple-900 rounded-xl font-bold hover:bg-purple-50 transition-all shadow-lg"
              >
                Download Policy Whitepaper
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
            <h4 className="font-bold text-gray-900 mb-6">Friction Indicators</h4>
            <div className="space-y-4">
              {[
                { label: 'Visa Processing Time', value: '4.2 Days' },
                { label: 'Document Complexity', value: 'Medium' },
                { label: 'Fee Structure', value: 'Competitive' },
                { label: 'Digital Availability', value: '92%' }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <span className="text-xs font-bold text-purple-600">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const TouristsPage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <div className="min-h-screen bg-gray-50 relative overflow-hidden">
    {/* Background Image Layer */}
    <div 
      className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=2000&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    />
    {/* Header */}
    <div className="relative h-[400px] overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80" 
        alt="Tourist Analytics" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 via-emerald-900/60 to-transparent flex items-center px-4">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl text-white"
          >
            <span className="text-emerald-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Traveler Insights</span>
            <h2 className="text-5xl font-black mb-6 tracking-tighter leading-[0.9]">Trending Destinations & <br/><span className="text-emerald-400">Visitor Satisfaction</span></h2>
            <p className="text-lg opacity-80 mb-8 leading-relaxed font-light">
              Discover where the world is traveling, how much they spend, and what makes a destination truly satisfying.
            </p>
          </motion.div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
      <motion.button 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => setPage('home')}
        className="mb-8 flex items-center gap-2 text-sky-600 font-bold hover:text-sky-700 transition-colors bg-white/50 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/50"
      >
        <ChevronRight className="rotate-180" size={20} /> Back to Command Center
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
            <h3 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Satisfaction vs. Spending 🌟</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={locationData.slice(0, 6)}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="satisfaction" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
              <p className="text-sm text-emerald-900 leading-relaxed">
                <strong>Traveler Tip:</strong> Destinations with satisfaction scores above 90% often offer the best value for money. Look for "Hidden Gems" with high satisfaction but moderate spending.
              </p>
            </div>
          </div>

          {/* New Graph: Seasonal Travel Trends */}
          <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
            <h3 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Seasonal Travel Trends 📅</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tourismOverview}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                  <Line type="monotone" dataKey="arrivals" stroke="#8b5cf6" strokeWidth={4} dot={{ r: 6, fill: '#8b5cf6', strokeWidth: 2, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 p-6 bg-purple-50 rounded-2xl border border-purple-100">
              <p className="text-sm text-purple-900 leading-relaxed">
                <strong>Travel Tip:</strong> Peak travel occurs during July-August. For a more relaxed experience and better rates, consider traveling during the shoulder seasons (May-June or Sept-Oct).
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-emerald-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10" />
            <h4 className="text-xl font-bold mb-6 relative z-10">Traveler Forecast 🗺️</h4>
            <div className="space-y-6 relative z-10">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest mb-1">Best Travel Month</p>
                <p className="text-lg font-bold">September 2024</p>
                <p className="text-xs text-gray-400 mt-2">Optimal balance of weather, price, and lower crowd density.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] text-sky-300 font-bold uppercase tracking-widest mb-1">Trending Destination</p>
                <p className="text-lg font-bold">Kyoto, Japan</p>
                <p className="text-xs text-gray-400 mt-2">Seeing a 45% surge in interest for cultural and eco-tourism.</p>
              </div>
              <button 
                onClick={() => setPage('features')}
                className="w-full py-4 bg-white text-emerald-900 rounded-xl font-bold hover:bg-emerald-50 transition-all shadow-lg"
              >
                Discover More Destinations
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
            <h4 className="font-bold text-gray-900 mb-6">Seasonal Patterns</h4>
            <div className="space-y-4">
              {[
                { label: 'Summer Peak', value: 'July - August' },
                { label: 'Winter Escape', value: 'December - Jan' },
                { label: 'Shoulder Season', value: 'May - June' },
                { label: 'Budget Friendly', value: 'Oct - Nov' }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <span className="text-xs font-bold text-emerald-600">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const AboutPage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-sky-100">
    {/* Hero Section - Editorial Style */}
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-gray-900">
      <img 
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80" 
        alt="Global Data" 
        className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 bg-sky-500/20 backdrop-blur-md border border-sky-500/30 rounded-full text-sky-400 text-[10px] font-black uppercase tracking-[0.4em] mb-8">
            Intelligence & Insight
          </span>
          <h1 className="text-[12vw] lg:text-[10rem] font-black leading-[0.85] tracking-tighter text-white mb-12">
            DATA IS THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-500">NEW COMPASS</span>
          </h1>
          <p className="text-gray-400 text-xl lg:text-2xl max-w-3xl mx-auto font-light leading-relaxed">
            We bridge the gap between raw global metrics and actionable tourism strategy. 
            Empowering stakeholders with precision data since 2024.
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/30">
        <span className="text-[10px] font-black uppercase tracking-widest">Scroll to Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>

    {/* Mission Section - Clean Utility */}
    <section className="py-32 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
        <div className="lg:col-span-5">
          <h2 className="text-5xl font-black tracking-tighter mb-8 leading-tight">
            Democratizing <br />
            <span className="text-sky-600">Tourism Intelligence</span>
          </h2>
          <div className="space-y-6 text-gray-500 text-lg font-light leading-relaxed">
            <p>
              High-quality tourism data has traditionally been siloed within expensive proprietary systems. 
              Our platform breaks these barriers, providing a unified intelligence layer for the entire travel ecosystem.
            </p>
            <p>
              By integrating indicators like <strong>Hospital Availability</strong>, <strong>Corruption Index</strong>, 
              and <strong>GDP Contribution</strong>, we offer a 360-degree view of destination health and potential.
            </p>
          </div>
          
          <div className="mt-12 flex gap-4">
            <button 
              onClick={() => setPage('features')}
              className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-sky-600 transition-all flex items-center gap-2 group"
            >
              Explore Features <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 gap-6">
          <div className="p-10 bg-gray-50 rounded-[3rem] border border-gray-100">
            <p className="text-6xl font-black text-gray-900 tracking-tighter mb-2">190+</p>
            <p className="text-xs font-black text-sky-600 uppercase tracking-widest mb-6">Countries Monitored</p>
            <p className="text-sm text-gray-500 leading-relaxed">Comprehensive coverage of global travel flows and economic shifts.</p>
          </div>
          <div className="p-10 bg-gray-900 rounded-[3rem] text-white">
            <p className="text-6xl font-black text-sky-400 tracking-tighter mb-2">21B</p>
            <p className="text-xs font-black text-white/40 uppercase tracking-widest mb-6">Data Points Processed</p>
            <p className="text-sm text-gray-400 leading-relaxed">High-frequency ingestion of arrivals, revenue, and infrastructure metrics.</p>
          </div>
          <div className="col-span-2 p-10 bg-sky-600 rounded-[3rem] text-white flex items-center justify-between">
            <div>
              <p className="text-4xl font-black tracking-tighter mb-2">98.4%</p>
              <p className="text-xs font-black text-white/60 uppercase tracking-widest">Model Accuracy</p>
            </div>
            <div className="h-16 w-32">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tourismOverview.slice(-6)}>
                  <Area type="monotone" dataKey="revenue" stroke="#fff" fill="#fff" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Methodology - Technical Grid Style */}
    <section className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-20">
          <span className="text-sky-600 font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Our Methodology</span>
          <h2 className="text-5xl font-black tracking-tighter">The Four Pillars of <br />Tourism Intelligence</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200 rounded-[2.5rem] overflow-hidden shadow-2xl">
          {[
            { 
              title: 'Economic Impact', 
              metric: 'GDP Contribution', 
              desc: 'We track the direct and indirect contribution of tourism to national GDP, providing a clear ROI for infrastructure investment.',
              icon: TrendingUp,
              data: tourismOverview.map(d => ({ v: d.gdp_contribution }))
            },
            { 
              title: 'Infrastructure', 
              metric: 'Hospital Availability', 
              desc: 'Safety is the primary driver of destination choice. We monitor healthcare density and emergency response readiness.',
              icon: Activity,
              data: locationData.map(d => ({ v: d.hospital_availability }))
            },
            { 
              title: 'Governance', 
              metric: 'Corruption Index', 
              desc: 'Analyzing the correlation between political transparency and tourism growth to assess long-term market stability.',
              icon: ShieldCheck,
              data: locationData.map(d => ({ v: d.corruption_index }))
            },
            { 
              title: 'Market Flow', 
              metric: 'Inbound/Outbound', 
              desc: 'Real-time monitoring of the Tourism Ratio to understand net economic leakage and capture opportunities.',
              icon: Globe,
              data: tourismOverview.map(d => ({ v: d.inbound_flow }))
            }
          ].map((pillar, i) => (
            <div key={i} className="bg-white p-10 hover:bg-gray-50 transition-colors group">
              <div className="w-12 h-12 rounded-2xl bg-gray-900 text-white flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <pillar.icon size={24} />
              </div>
              <h3 className="text-xl font-black mb-2 tracking-tight">{pillar.title}</h3>
              <p className="text-[10px] font-black text-sky-600 uppercase tracking-widest mb-6">{pillar.metric}</p>
              <p className="text-sm text-gray-500 leading-relaxed mb-8 font-light">{pillar.desc}</p>
              <div className="h-16">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={pillar.data}>
                    <Line type="monotone" dataKey="v" stroke="#0ea5e9" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Historical Context - COVID Recovery */}
    <section className="py-32 max-w-7xl mx-auto px-4">
      <div className="bg-gray-900 rounded-[4rem] p-12 lg:p-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-sky-500/20 to-transparent" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <span className="text-sky-400 font-black text-[10px] uppercase tracking-[0.4em] mb-6 block">The Great Recovery</span>
            <h2 className="text-5xl font-black tracking-tighter mb-8 leading-tight">Resilience in the <br />Face of Global Crisis</h2>
            <p className="text-gray-400 text-lg font-light leading-relaxed mb-12">
              The COVID-19 pandemic was the greatest challenge in tourism history. 
              Our data tracks the unprecedented 72% drop in 2020 and the subsequent 
              V-shaped recovery that is currently redefining global travel patterns.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-black text-white mb-1">-$1.3T</p>
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Global Revenue Loss</p>
              </div>
              <div>
                <p className="text-4xl font-black text-sky-400 mb-1">+45%</p>
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Eco-Travel Surge</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-[3rem] p-10 border border-white/10">
            <h4 className="text-sm font-black uppercase tracking-widest mb-8 text-white/60">Recovery Index (2019-2024)</h4>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={[
                  { year: '2019', value: 100 },
                  { year: '2020', value: 28 },
                  { year: '2021', value: 35 },
                  { year: '2022', value: 65 },
                  { year: '2023', value: 88 },
                  { year: '2024', value: 95 },
                ]}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#ffffff40', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#ffffff40', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* New Analytical Dimensions - Recipe 8 inspired */}
    <section className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-24">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400 mb-6 block">Evolving Framework</span>
          <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">New Analytical <br/> <span className="text-sky-600">Dimensions</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              title: "Digital Nomad Index",
              desc: "Evaluating the infrastructure, connectivity, and community support for the growing remote workforce.",
              icon: Briefcase,
              metric: "85/100 Avg",
              color: "text-sky-600"
            },
            {
              title: "Safety & Security Matrix",
              desc: "A composite score of healthcare availability, crime rates, and political stability in tourist zones.",
              icon: ShieldCheck,
              metric: "92/100 Avg",
              color: "text-emerald-600"
            },
            {
              title: "Visa Friction Analysis",
              desc: "Quantifying the bureaucratic hurdles and entry ease to predict spontaneous travel growth.",
              icon: Layers,
              metric: "0.22 Index",
              color: "text-indigo-600"
            }
          ].map((dim, i) => (
            <div key={i} className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
              <div className={`w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform ${dim.color}`}>
                <dim.icon size={32} />
              </div>
              <h3 className="text-2xl font-black mb-4 tracking-tight uppercase">{dim.title}</h3>
              <p className="text-gray-500 font-light leading-relaxed mb-8">{dim.desc}</p>
              <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Baseline</span>
                <span className={`font-black ${dim.color}`}>{dim.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-32 text-center">
      <h2 className="text-4xl font-black tracking-tighter mb-8">Ready to explore the data?</h2>
      <button 
        onClick={() => setPage('dashboard')}
        className="px-12 py-5 bg-sky-600 text-white rounded-full font-black uppercase tracking-widest hover:bg-sky-700 transition-all shadow-2xl shadow-sky-600/20"
      >
        Launch Dashboard
      </button>
    </section>
  </div>
);

const FeaturesPage = ({ setPage }: { setPage: (p: Page) => void }) => {
  const [activeCategory, setActiveCategory] = useState('governments');
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

  const featureCategories = [
    {
      id: 'governments',
      label: 'Governments',
      icon: LayoutDashboard,
      description: 'Strategic tools for national and regional tourism development.',
      features: [
        { 
          id: 'gdp',
          title: 'Economic Power & GDP', 
          desc: 'Analyzing the direct and indirect contribution of tourism to national GDP.', 
          icon: TrendingUp, 
          color: 'bg-sky-500',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
          metric: '10.4%',
          metricLabel: 'Avg GDP Contribution',
          explanation: 'Tourism is a massive driver of GDP. Our data shows that for every 1% increase in tourism arrivals, there is a corresponding 0.5% boost in national GDP for developing economies.',
          dataKey: 'gdp_contribution',
          chartType: 'area'
        },
        { 
          id: 'connectivity',
          title: 'Infrastructure & Connectivity', 
          desc: 'Monitoring passenger traffic and digital infrastructure for seamless travel.', 
          icon: Zap, 
          color: 'bg-blue-600',
          img: 'https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?auto=format&fit=crop&w=800&q=80',
          metric: '88%',
          metricLabel: 'Internet Access %',
          explanation: 'Connectivity is the backbone of modern tourism. High internet access correlates with a 30% increase in digital nomad arrivals and longer average stays.',
          dataKey: 'internet_access',
          chartType: 'line'
        },
        { 
          id: 'governance',
          title: 'Governance & Stability', 
          desc: 'Analyzing political stability and corruption indices for investment safety.', 
          icon: ShieldCheck, 
          color: 'bg-indigo-600',
          img: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=800&q=80',
          metric: '62/100',
          metricLabel: 'Corruption Index',
          explanation: 'Political Stability and low corruption are leading indicators for tourism investment. High governance scores correlate with 25% higher foreign direct investment.',
          dataKey: 'corruption_index',
          chartType: 'bar'
        },
      ]
    },
    {
      id: 'policymakers',
      label: 'Policy Makers',
      icon: Scale,
      description: 'Data-driven insights for sustainable and equitable tourism policies.',
      features: [
        { 
          id: 'green',
          title: 'Green Earning Power', 
          desc: 'Measuring eco-revenue efficiency to balance growth with environmental impact.', 
          icon: Leaf, 
          color: 'bg-emerald-600',
          img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?auto=format&fit=crop&w=800&q=80',
          metric: '4.2x',
          metricLabel: 'Eco Efficiency Score',
          explanation: 'Eco Revenue is growing faster than traditional revenue. Green Earning Power measures revenue per unit of CO2, showing a 15% improvement in eco-efficiency.',
          dataKey: 'revenue',
          chartType: 'bar'
        },
        { 
          id: 'flow',
          title: 'Inbound & Outbound Flow', 
          desc: 'Monitoring the tourism ratio and international traveler dynamics.', 
          icon: Layers, 
          color: 'bg-amber-600',
          img: 'https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?auto=format&fit=crop&w=800&q=80',
          metric: '1.24',
          metricLabel: 'Tourism Ratio',
          explanation: 'The Tourism Ratio (Inbound vs. Outbound) helps policymakers understand the net economic benefit of travel. A ratio above 1.0 indicates a tourism surplus.',
          dataKey: 'inbound_flow',
          chartType: 'area'
        },
        { 
          id: 'hospital',
          title: 'Health Infrastructure', 
          desc: 'Analyzing hospital availability and safety metrics for tourist zones.', 
          icon: Stethoscope, 
          color: 'bg-rose-600',
          img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
          metric: '8.4',
          metricLabel: 'Hospitals / 10k Tourists',
          explanation: 'Health infrastructure is a critical safety metric. High hospital availability in tourist zones significantly improves traveler confidence and satisfaction.',
          dataKey: 'hospital_availability',
          chartType: 'bar'
        },
        { 
          id: 'visa',
          title: 'Visa Friction Index', 
          desc: 'Quantifying the ease of entry for international travelers.', 
          icon: ShieldCheck, 
          color: 'bg-indigo-600',
          img: 'https://images.unsplash.com/photo-1569050489145-38cbb503f8b4?auto=format&fit=crop&w=800&q=80',
          metric: '0.22',
          metricLabel: 'Avg Friction Score',
          explanation: 'Visa Friction measures the complexity of entry requirements. Lower scores correlate with higher spontaneous travel and economic growth.',
          dataKey: 'visa_friction',
          chartType: 'bar'
        },
      ]
    },
    {
      id: 'tourists',
      label: 'Tourists',
      icon: Compass,
      description: 'Personalized tools for planning the ultimate travel experience.',
      features: [
        { 
          id: 'experience',
          title: 'Traveler Experience', 
          desc: 'Real-time satisfaction scores and safety analysis for global destinations.', 
          icon: Heart, 
          color: 'bg-pink-600',
          img: 'https://images.unsplash.com/photo-1500835595327-8307e770df2a?auto=format&fit=crop&w=800&q=80',
          metric: '92%',
          metricLabel: 'Satisfaction Rate',
          explanation: 'Traveler Experience is driven by safety and infrastructure. High satisfaction rates correlate with a 40% increase in repeat visitors.',
          dataKey: 'satisfaction',
          chartType: 'bar'
        },
        { 
          id: 'nomad',
          title: 'Digital Nomad Score', 
          desc: 'Evaluating cities for remote work suitability and connectivity.', 
          icon: Briefcase, 
          color: 'bg-sky-600',
          img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
          metric: '85/100',
          metricLabel: 'Nomad Index',
          explanation: 'Digital Nomad Score factors in internet speed, cost of living, and community. High scores attract long-term, high-spending remote workers.',
          dataKey: 'digital_nomad_score',
          chartType: 'bar'
        },
        { 
          id: 'safety',
          title: 'Safety & Security', 
          desc: 'Real-time monitoring of safety indices and risk factors.', 
          icon: ShieldCheck, 
          color: 'bg-emerald-600',
          img: 'https://images.unsplash.com/photo-1557597774-9d2739f85a76?auto=format&fit=crop&w=800&q=80',
          metric: '92/100',
          metricLabel: 'Safety Index',
          explanation: 'Safety is the #1 priority for modern travelers. Our safety index combines crime rates, healthcare quality, and political stability.',
          dataKey: 'safety_index',
          chartType: 'bar'
        },
      ]
    }
  ];

  const currentCategory = featureCategories.find(c => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-sky-500 selection:text-white">
      {/* Hero Section - Recipe 11 inspired */}
      <section className="relative h-screen flex items-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-40 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block px-3 py-1 bg-sky-500 text-black text-[10px] font-black uppercase tracking-[0.4em] mb-8">
              System Capabilities
            </span>
            <h1 className="text-[clamp(4rem,10vw,8rem)] font-black leading-[0.85] tracking-tighter mb-8 uppercase">
              Intelligence <br/> <span className="text-sky-500">Matrix</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-lg font-light leading-relaxed mb-12">
              A multi-dimensional analytical framework designed to decode the complexities of global tourism through real-time data synthesis.
            </p>
            <div className="flex items-center gap-8">
              <button 
                onClick={() => setPage('dashboard')}
                className="group flex items-center gap-4 text-sm font-black uppercase tracking-widest border-b-2 border-sky-500 pb-2 hover:text-sky-400 transition-colors"
              >
                Launch Dashboard <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </motion.div>

          <div className="hidden lg:block relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="aspect-square bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[4rem] p-12 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/20 rounded-full blur-[100px] -mr-32 -mt-32" />
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-sky-500/40">
                    <Activity size={32} className="text-black" />
                  </div>
                  <h3 className="text-4xl font-black tracking-tighter uppercase">Real-Time <br/> Synthesis</h3>
                </div>
                <div className="space-y-4">
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '75%' }}
                      transition={{ duration: 2, delay: 1 }}
                      className="h-full bg-sky-500"
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-500">
                    <span>Data Processing</span>
                    <span>75% Optimal</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] vertical-text">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-sky-500 to-transparent" />
        </div>
      </section>

      {/* Category Navigation - Recipe 1 inspired */}
      <section className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-8">
              {featureCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative h-20 px-4 text-[10px] font-black uppercase tracking-[0.3em] transition-all ${
                    activeCategory === cat.id ? 'text-sky-500' : 'text-gray-500 hover:text-white'
                  }`}
                >
                  {cat.label}
                  {activeCategory === cat.id && (
                    <motion.div 
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-sky-500"
                    />
                  )}
                </button>
              ))}
            </div>
            <div className="hidden md:flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-500">
              <Database size={14} /> Dataset: v2.4.0-stable
            </div>
          </div>
        </div>
      </section>

      {/* Feature Content - Recipe 1 & 5 inspired */}
      <section className="py-32 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center text-sky-500">
                {currentCategory && <currentCategory.icon size={40} />}
              </div>
              <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">
                {currentCategory?.label} <br/> <span className="text-sky-500">Solutions</span>
              </h2>
              <p className="text-gray-400 font-light leading-relaxed text-lg">
                {currentCategory?.description}
              </p>
            </motion.div>

            <div className="pt-12 space-y-4">
              <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-sky-500 mb-4">Market Insight</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Our {activeCategory} module leverages proprietary algorithms to identify growth patterns before they hit mainstream reports.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {currentCategory?.features.map((feature, i) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onMouseEnter={() => setHoveredFeature(feature.id)}
                onMouseLeave={() => setHoveredFeature(null)}
                className="group relative h-[600px] bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden hover:border-sky-500/50 transition-all duration-500"
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                  <img src={feature.img} alt={feature.title} className="w-full h-full object-cover opacity-20 grayscale group-hover:scale-110 group-hover:opacity-40 transition-all duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                </div>

                <div className="relative z-10 h-full p-10 flex flex-col">
                  <div className="flex justify-between items-start mb-8">
                    <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center shadow-2xl`}>
                      <feature.icon size={28} className="text-white" />
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-white/10 rounded-full backdrop-blur-md">
                      Live Metric
                    </div>
                  </div>

                  <div className="mt-auto space-y-6">
                    <div>
                      <h3 className="text-3xl font-black tracking-tight mb-2 group-hover:text-sky-400 transition-colors uppercase">{feature.title}</h3>
                      <p className="text-gray-400 text-sm font-light leading-relaxed">{feature.desc}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-500 mb-1">{feature.metricLabel}</p>
                        <p className="text-2xl font-black text-white">{feature.metric}</p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-500 mb-1">Confidence</p>
                        <p className="text-2xl font-black text-emerald-500">98%</p>
                      </div>
                    </div>

                    <div className="h-32 w-full bg-black/40 rounded-2xl p-4 border border-white/5">
                      <ResponsiveContainer width="100%" height="100%">
                        {feature.chartType === 'area' ? (
                          <AreaChart data={tourismOverview.slice(-10)}>
                            <Area type="monotone" dataKey={feature.dataKey} stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.2} />
                          </AreaChart>
                        ) : feature.chartType === 'line' ? (
                          <LineChart data={sustainabilityData.slice(-10)}>
                            <Line type="monotone" dataKey="sustainability_index" stroke="#0ea5e9" strokeWidth={2} dot={false} />
                          </LineChart>
                        ) : (
                          <BarChart data={locationData.slice(0, 8)}>
                            <Bar dataKey={feature.dataKey} fill="#0ea5e9" radius={[2, 2, 0, 0]} />
                          </BarChart>
                        )}
                      </ResponsiveContainer>
                    </div>

                    <AnimatePresence>
                      {hoveredFeature === feature.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="pt-4 overflow-hidden"
                        >
                          <p className="text-xs text-gray-400 leading-relaxed italic">
                            "{feature.explanation}"
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Plans - Recipe 9 inspired */}
      <section className="py-32 bg-white text-black">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-24">
            <div className="lg:col-span-8">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400 mb-6 block">Curated Intelligence</span>
              <h2 className="text-[clamp(3rem,8vw,6rem)] font-black leading-[0.85] tracking-tighter uppercase">
                Recommended <br/> <span className="text-sky-500">Pathways</span>
              </h2>
            </div>
            <div className="lg:col-span-4 pb-4">
              <p className="text-gray-500 text-lg font-light leading-relaxed">
                Strategic itineraries generated through cross-referencing popularity, seasonal volatility, and traveler sentiment.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Global Explorer */}
            <div className="group relative overflow-hidden rounded-[4rem] bg-gray-50 p-12 border border-gray-100">
              <div className="absolute top-0 right-0 text-[180px] font-black text-black/5 leading-none -mr-12 -mt-12 select-none">01</div>
              <div className="relative z-10 space-y-12">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center">
                    <Globe size={32} />
                  </div>
                  <h3 className="text-4xl font-black uppercase tracking-tighter">Global Explorer</h3>
                </div>
                <div className="space-y-6">
                  {touristDestinations.slice(0, 3).map((dest, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-white rounded-3xl border border-gray-100 group-hover:shadow-xl transition-all duration-500">
                      <div className="flex items-center gap-6">
                        <span className="text-2xl font-black text-sky-500">0{i+1}</span>
                        <div>
                          <h4 className="text-xl font-bold uppercase tracking-tight">{dest.name}</h4>
                          <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">{dest.visitors}M Visitors • {dest.season} Peak</p>
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-sky-500 group-hover:text-white transition-all">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Incredible India */}
            <div className="group relative overflow-hidden rounded-[4rem] bg-gray-900 text-white p-12">
              <div className="absolute top-0 right-0 text-[180px] font-black text-white/5 leading-none -mr-12 -mt-12 select-none">02</div>
              <div className="relative z-10 space-y-12">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-emerald-500 text-black rounded-2xl flex items-center justify-center">
                    <MapPin size={32} />
                  </div>
                  <h3 className="text-4xl font-black uppercase tracking-tighter">Incredible India</h3>
                </div>
                <div className="space-y-6">
                  {indiaDestinations.slice(0, 3).map((dest, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/10 group-hover:bg-white/10 transition-all duration-500">
                      <div className="flex items-center gap-6">
                        <span className="text-2xl font-black text-emerald-500">0{i+1}</span>
                        <div>
                          <h4 className="text-xl font-bold uppercase tracking-tight">{dest.name}</h4>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">{dest.bestTime} • {dest.popularity} Rank</p>
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic CTA - Recipe 11 inspired */}
      <section className="py-32 bg-sky-500 text-black overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/20 rounded-full blur-[120px] -mr-64 -mt-64" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h2 className="text-[clamp(3rem,10vw,7rem)] font-black leading-[0.85] tracking-tighter uppercase mb-12">
              Ready to <br/> <span className="text-white">Synthesize?</span>
            </h2>
            <p className="text-2xl font-light leading-relaxed mb-16 max-w-2xl">
              Access the full analytical suite and begin your journey into data-driven tourism intelligence.
            </p>
            <button 
              onClick={() => setPage('dashboard')}
              className="px-12 py-6 bg-black text-white rounded-full font-black text-xl hover:bg-white hover:text-black transition-all shadow-2xl flex items-center gap-4 group"
            >
              Enter Command Center <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const DashboardPage = ({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (t: string) => void }) => {
  const tabs = [
    { id: 'overview', label: 'Global Trends', icon: Globe, desc: 'Arrivals & Receipts' },
    { id: 'economic', label: 'Economic Impact', icon: TrendingUp, desc: 'GDP & Revenue' },
    { id: 'governance', label: 'Safety & Governance', icon: ShieldCheck, desc: 'Risk & Infrastructure' },
    { id: 'sustainability', label: 'Sustainability', icon: Leaf, desc: 'Eco-Metrics' },
    { id: 'comparison', label: 'Market Comparison', icon: Activity, desc: 'City & Country' },
    { id: 'behavior', label: 'Traveler Behavior', icon: Users, desc: 'Visa & Flow' },
  ];

  const powerBiUrl = "https://app.powerbi.com/view?r=eyJrIjoiYmUyZGM2NGYtZWE5Ny00ZmZiLWEyM2EtOTAzNDc4OTk4MGJhIiwidCI6IjhmYWQ5NzYxLWZhZGItNDFiNi04YTFkLWRjMDVkNWRjNGY5YiJ9";

  return (
    <div className="relative min-h-screen bg-[#f8fafc] overflow-hidden">
      {/* Subtle Background Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      {/* Hero Header Section */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1920&q=80" 
          alt="Dashboard Header" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />
        <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-sky-400 font-bold tracking-[0.4em] uppercase text-[10px] mb-3 block">Command Center</span>
            <h1 className="text-5xl font-black text-white tracking-tighter mb-2">Tourism Intelligence Command</h1>
            <p className="text-gray-300 text-lg font-light max-w-2xl">Real-time monitoring of global tourism flows, economic signals, and sustainability benchmarks.</p>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        {/* Dashboard Controls & KPI Header */}
        <div className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] p-8 shadow-2xl border border-white/50 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 bg-emerald-500/10 text-emerald-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Live System Active
              </div>
              <div className="text-gray-400 text-xs font-medium">Last updated: 2 mins ago</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex bg-gray-100 rounded-xl p-1">
                <div className="px-6 py-2 text-[10px] font-black uppercase tracking-widest bg-white text-gray-900 rounded-lg shadow-sm">Real-time Data Active</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { label: 'Avg Spending', value: '$2,774', trend: '+4.2%', icon: TrendingUp, color: 'text-sky-600', bg: 'bg-sky-50' },
              { label: 'Eco Efficiency', value: '0.34', trend: '+12.5%', icon: Leaf, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Nomad Score', value: '85.4', trend: '+8.2%', icon: Briefcase, color: 'text-purple-600', bg: 'bg-purple-50' },
              { label: 'Visa Friction', value: '0.22', trend: 'Stable', icon: Globe, color: 'text-amber-600', bg: 'bg-amber-50' },
              { label: 'Avg CO2', value: '37.59M', trend: '-2.4%', icon: Activity, color: 'text-rose-600', bg: 'bg-rose-50' },
              { label: 'Safety Index', value: '92.1', trend: 'High', icon: ShieldCheck, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            ].map((kpi, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100 hover:bg-white hover:shadow-xl transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl ${kpi.bg} ${kpi.color} shadow-sm`}>
                    <kpi.icon size={20} />
                  </div>
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                    kpi.trend.startsWith('+') || kpi.trend === 'High' ? 'bg-emerald-100 text-emerald-700' : 
                    kpi.trend === 'Stable' || kpi.trend === 'Low' ? 'bg-sky-100 text-sky-700' : 'bg-rose-100 text-rose-700'
                  }`}>
                    {kpi.trend}
                  </span>
                </div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">{kpi.label}</p>
                <p className="text-3xl font-black text-gray-900 tracking-tighter">{kpi.value}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-24 shadow-sm">
              <div className="flex items-center gap-2 mb-6 px-2">
                <div className="w-2 h-6 bg-sky-500 rounded-full" />
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Analysis Hub</h3>
              </div>
              <div className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left p-4 rounded-xl transition-all group ${
                      activeTab === tab.id 
                        ? 'bg-sky-500 text-white shadow-xl shadow-sky-100' 
                        : 'text-gray-600 hover:bg-gray-50 hover:translate-x-1'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <tab.icon size={20} className={activeTab === tab.id ? 'text-white' : 'text-sky-500'} />
                      <span className="font-bold text-sm">{tab.label}</span>
                    </div>
                    <p className={`text-[10px] leading-tight font-medium ${activeTab === tab.id ? 'text-sky-100' : 'text-gray-400'}`}>
                      {tab.desc}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100">
                <div className="bg-gray-50 rounded-2xl p-4">
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-2">System Status</h4>
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    All Data Streams Active
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {/* Global Intelligence Section - Prominent */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-gray-900 to-sky-950 p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-sky-500/20 transition-all duration-700" />
                <h4 className="font-bold text-xl mb-6 flex items-center gap-3">
                  <Zap size={24} className="text-yellow-400 fill-yellow-400" /> 
                  AI Strategic Recommendations
                </h4>
                <div className="space-y-4 relative z-10">
                  <div className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-md hover:bg-white/10 transition-all cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">Market Expansion</p>
                      <span className="text-[10px] bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-full font-bold">HIGH IMPACT</span>
                    </div>
                    <p className="text-sm text-gray-200 leading-relaxed">Prioritize digital nomad visas for high-satisfaction, low-risk cities like Tokyo and Zurich to capture the remote work segment.</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-md hover:bg-white/10 transition-all cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">Risk Mitigation</p>
                      <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full font-bold">MEDIUM PRIORITY</span>
                    </div>
                    <p className="text-sm text-gray-200 leading-relaxed">Forecast indicates a 15% volatility increase in coastal regions. Recommend diversifying inland cultural tourism assets.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl">
                <div className="flex items-center justify-between mb-8">
                  <h4 className="font-bold text-gray-900 text-xl flex items-center gap-3">
                    <Star size={24} className="text-sky-500 fill-sky-500" /> 
                    Opportunity Scorecard
                  </h4>
                  <button className="text-xs font-bold text-sky-600 hover:underline">View All Metrics</button>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: 'Recovery Index', value: '92.4%', trend: '+2.1%', color: 'text-sky-600', icon: Activity },
                    { label: 'Green Earning Power', value: '0.84', trend: '+0.05', color: 'text-emerald-600', icon: Leaf },
                    { label: 'Market Stability', value: 'High', trend: 'Stable', color: 'text-purple-600', icon: ShieldCheck },
                    { label: 'Growth Potential', value: '+12.4%', trend: 'Bullish', color: 'text-orange-600', icon: TrendingUp },
                  ].map((item, i) => (
                    <div key={i} className="p-5 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-lg hover:scale-[1.02] transition-all border border-transparent hover:border-gray-100">
                      <div className="flex items-center gap-2 mb-2">
                        <item.icon size={14} className={item.color} />
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{item.label}</p>
                      </div>
                      <div className="flex items-end justify-between">
                        <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
                        <span className="text-[9px] font-bold text-gray-400">{item.trend}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Power BI Embed - Enhanced Integration */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-2xl overflow-hidden">
              <div className="bg-gray-900 px-6 py-4 flex items-center justify-between text-white">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
                  <span className="text-sm font-bold tracking-tight">Interactive Global Intelligence Matrix</span>
                </div>
                <div className="flex gap-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><Globe size={12} /> Live Sync</span>
                  <span className="flex items-center gap-1.5"><Activity size={12} /> Data: 2024</span>
                </div>
              </div>
              <div className="aspect-video w-full bg-gray-50">
                <iframe 
                  title="Tourism Analytics Dashboard" 
                  width="100%" 
                  height="100%" 
                  src={powerBiUrl} 
                  frameBorder="0" 
                  allowFullScreen={true}
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>

            {/* Dynamic Visualizations Section */}
            <div className="bg-white rounded-[2rem] border border-gray-100 p-8 shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-sky-500 rounded-full" />
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
                      {tabs.find(t => t.id === activeTab)?.label}
                    </h2>
                  </div>
                  <p className="text-gray-500 text-sm">Deep-dive analysis into {activeTab} metrics and historical trends.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 bg-gray-50 text-gray-400 rounded-lg hover:text-sky-500 transition-colors">
                    <Download size={18} />
                  </button>
                  <button className="p-2 bg-gray-50 text-gray-400 rounded-lg hover:text-sky-500 transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>

              <div className="w-full mb-8">
                {activeTab === 'overview' && (
                  <div className="space-y-8">
                    <div className="bg-sky-50 p-8 rounded-[2rem] border border-sky-100">
                      <h4 className="font-bold text-sky-900 mb-6 flex items-center gap-3">
                        <Info size={24} /> Stakeholder Intelligence Summary
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-sky-100/50">
                          <p className="text-xs font-bold text-sky-600 uppercase mb-2">Government 🏛️</p>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li className="flex justify-between"><span>Growth:</span> <span className="font-bold">12.5% YoY</span></li>
                            <li className="flex justify-between"><span>GDP Contrib:</span> <span className="font-bold">8.4%</span></li>
                          </ul>
                        </div>
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-purple-100/50">
                          <p className="text-xs font-bold text-purple-600 uppercase mb-2">Policy Makers 📜</p>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li className="flex justify-between"><span>Visa Friction:</span> <span className="font-bold">0.32</span></li>
                            <li className="flex justify-between"><span>Sustainability:</span> <span className="font-bold">45.8</span></li>
                          </ul>
                        </div>
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-100/50">
                          <p className="text-xs font-bold text-emerald-600 uppercase mb-2">Tourists 🎒</p>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li className="flex justify-between"><span>Satisfaction:</span> <span className="font-bold">7.45/10</span></li>
                            <li className="flex justify-between"><span>Avg Daily Inc:</span> <span className="font-bold">$145</span></li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 h-[400px] gap-8">
                      <div className="h-full">
                        <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Global Tourism Arrivals Trend</h4>
                        <ResponsiveContainer width="100%" height="90%">
                          <AreaChart data={tourismOverview}>
                            <defs>
                              <linearGradient id="colorArrivals" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip />
                            <Area type="monotone" dataKey="arrivals" stroke="#0ea5e9" fill="url(#colorArrivals)" strokeWidth={3} name="Arrivals" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="h-full">
                        <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Revenue Performance ($M)</h4>
                        <ResponsiveContainer width="100%" height="90%">
                          <BarChart data={tourismOverview}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip />
                            <Bar dataKey="revenue" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Revenue" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'economic' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 h-[400px] gap-8">
                    <div className="h-full">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Arrivals vs Receipts Comparison</h4>
                      <ResponsiveContainer width="100%" height="90%">
                        <BarChart data={locationData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="arrivals" fill="#0ea5e9" name="Arrivals (M)" />
                          <Bar dataKey="revenue" fill="#8b5cf6" name="Receipts ($B)" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="h-full">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Sector Revenue Share</h4>
                      <ResponsiveContainer width="100%" height="90%">
                        <PieChart>
                          <Pie
                            data={economicImpact}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="revenue"
                            label
                          >
                            {economicImpact.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={['#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][index % 5]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {activeTab === 'sustainability' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 h-[400px] gap-8">
                    <div className="h-full">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Sustainability Index Trend</h4>
                      <ResponsiveContainer width="100%" height="90%">
                        <AreaChart data={sustainabilityData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis dataKey="year" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip />
                          <Area type="monotone" dataKey="sustainability_index" stroke="#10b981" fill="#10b981" fillOpacity={0.3} strokeWidth={4} name="Sustainability Index" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="h-full">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Growth vs Sustainability Correlation</h4>
                      <ResponsiveContainer width="100%" height="90%">
                        <ScatterChart>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis type="number" dataKey="arrivals" name="Arrivals" unit="M" axisLine={false} tickLine={false} />
                          <YAxis type="number" dataKey="co2" name="CO2" unit="k" axisLine={false} tickLine={false} />
                          <ZAxis type="category" dataKey="country" name="Country" />
                          <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                          <Scatter name="Countries" data={envImpactScatter} fill="#10b981" />
                        </ScatterChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {activeTab === 'governance' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 h-[400px] gap-8">
                    <div className="h-full">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Safety Index vs Corruption Correlation</h4>
                      <ResponsiveContainer width="100%" height="90%">
                        <ScatterChart>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis type="number" dataKey="corruption_index" name="Corruption Index" axisLine={false} tickLine={false} />
                          <YAxis type="number" dataKey="safety_index" name="Safety Index" axisLine={false} tickLine={false} />
                          <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                          <Scatter name="Cities" data={locationData} fill="#4f46e5">
                            {locationData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Scatter>
                          <Legend />
                        </ScatterChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="h-full">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Infrastructure & Hospital Availability</h4>
                      <ResponsiveContainer width="100%" height="90%">
                        <BarChart data={locationData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip />
                          <Bar dataKey="hospital_availability" fill="#ef4444" radius={[4, 4, 0, 0]} name="Hospitals / 10k Tourists 🏥" />
                          <Bar dataKey="safety_index" fill="#10b981" radius={[4, 4, 0, 0]} name="Safety Index 🛡️" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {activeTab === 'comparison' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 h-[400px] gap-8">
                    <div className="h-full">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Digital Nomad Suitability Index</h4>
                      <ResponsiveContainer width="100%" height="90%">
                        <BarChart data={locationData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip />
                          <Bar dataKey="digital_nomad_score" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="Nomad Score 💻" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="h-full">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Tourism Growth Forecast (2025-2026)</h4>
                      <ResponsiveContainer width="100%" height="90%">
                        <AreaChart data={tourismOverview}>
                          <defs>
                            <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#800080" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#800080" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis dataKey="month" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip />
                          <Area type="monotone" dataKey="arrivals" stroke="#87CEEB" fillOpacity={0} strokeWidth={3} name="Actual Arrivals ✈️" />
                          <Area type="monotone" dataKey="forecast" stroke="#800080" fill="url(#colorForecast)" strokeWidth={3} strokeDasharray="5 5" name="Forecasted Growth 📈" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {activeTab === 'behavior' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 h-[400px] gap-8">
                    <div className="h-full">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Visa Friction vs. Market Mobility</h4>
                      <ResponsiveContainer width="100%" height="90%">
                        <ScatterChart>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis type="number" dataKey="visa_friction" name="Visa Friction" axisLine={false} tickLine={false} />
                          <YAxis type="number" dataKey="inbound_flow" name="Inbound Flow" axisLine={false} tickLine={false} />
                          <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                          <Scatter name="Flow Dynamics" data={locationData} fill="#f59e0b" />
                        </ScatterChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="h-full">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Global Visa Flow Distribution</h4>
                      <ResponsiveContainer width="100%" height="90%">
                        <PieChart>
                          <Pie
                            data={visaFlows}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {visaFlows.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-sky-50 rounded-2xl border border-sky-100">
                  <h4 className="font-bold text-sky-900 text-sm mb-2 flex items-center gap-2">
                    <Info size={16} /> Data Source
                  </h4>
                  <p className="text-[11px] text-sky-700 leading-relaxed">
                    Fact tables: fact_country_year, fact_city_month, fact_visa_flows. 
                    Measures include GDP, CO2, and Visa Friction Index.
                  </p>
                </div>
                <div className="p-6 bg-purple-50 rounded-2xl border border-purple-100">
                  <h4 className="font-bold text-purple-900 text-sm mb-2 flex items-center gap-2">
                    <TrendingUp size={16} /> Economic Signal
                  </h4>
                  <p className="text-[11px] text-purple-700 leading-relaxed">
                    Tourism dependency ratio is currently at 14.2% for top 10 destinations, 
                    showing high sensitivity to global economic shocks.
                  </p>
                </div>
                <div className="p-6 bg-maroon-50 rounded-2xl border border-maroon-100">
                  <h4 className="font-bold text-maroon-900 text-sm mb-2 flex items-center gap-2" style={{ color: '#800000' }}>
                    <Leaf size={16} /> Sustainability Note
                  </h4>
                  <p className="text-[11px] text-maroon-800 leading-relaxed">
                    Eco-tourism revenue has reached $27.44M, growing at 2x the rate 
                    of traditional tourism revenue.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InsightsPage = ({ setPage, setDashboardTab }: { setPage: (p: Page) => void, setDashboardTab: (t: string) => void }) => {
  const [activeTab, setActiveTab] = useState<'economic' | 'social' | 'environmental'>('economic');

  const insightsData = {
    economic: [
      { 
        title: 'Economic Resilience & Luxury Growth', 
        content: 'The "Tourism Recovery Index" currently stands at 92.4% compared to 2019 levels. Despite global economic fluctuations, the luxury travel segment has shown 22% growth.',
        analysis: 'Spending per Arrival (SPA) has increased by 14% globally. This suggests a shift towards high-yield, low-volume models which maximize revenue while minimizing infrastructure strain.',
        metrics: [
          { label: 'Luxury Growth', value: '+22%', icon: TrendingUp },
          { label: 'SPA Increase', value: '+14%', icon: BarChart3 }
        ],
        chart: (
          <div className="h-48 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={tourismOverview.slice(0, 6)}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )
      },
      { 
        title: 'Digital-First Mobility & Nomadism', 
        content: 'Mobile bookings now account for 58% of all reservations. Furthermore, "Digital Nomad" visas have seen a 400% increase in search volume.',
        analysis: 'Infrastructure must now include high-speed connectivity as a core utility. Policy makers should prioritize flexible visa frameworks to capture the remote work segment.',
        metrics: [
          { label: 'Mobile Bookings', value: '58%', icon: Globe },
          { label: 'Nomad Visas', value: '400%', icon: Users }
        ],
        chart: (
          <div className="h-48 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={visaFlows}>
                <Bar dataKey="tourist" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                <Bar dataKey="business" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )
      }
    ],
    environmental: [
      { 
        title: 'Sustainability & Green Earning Power', 
        content: 'Our "Green Earning Power" metric (Revenue / CO2) shows a positive correlation (r = 0.64) between eco-efficiency and revenue growth.',
        analysis: 'Destinations with a Sustainability Index > 40 are seeing 22% higher retention rates. This indicator helps stakeholders identify high-value, low-impact traveler segments.',
        metrics: [
          { label: 'Eco Correlation', value: '0.64', icon: Leaf },
          { label: 'Retention Lift', value: '+22%', icon: Star }
        ],
        chart: (
          <div className="h-48 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sustainabilityData}>
                <Line type="monotone" dataKey="eco_efficiency" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="green_power" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )
      }
    ],
    social: [
      { 
        title: 'Community Impact & Satisfaction', 
        content: 'Local community satisfaction scores have become a leading indicator for destination longevity. High satisfaction correlates with 30% lower infrastructure maintenance costs.',
        analysis: 'Decision Support: Invest in community-led tourism initiatives to reduce friction and improve the overall traveler experience.',
        metrics: [
          { label: 'Satisfaction', value: '94.2%', icon: Users },
          { label: 'Cost Reduction', value: '30%', icon: ShieldCheck }
        ],
        chart: (
          <div className="h-48 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={locationData.slice(0, 5)}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 10 }} />
                <Radar name="Satisfaction" dataKey="satisfaction" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        )
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      <div className="bg-gray-900 py-24 text-white text-center relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80" 
          alt="Insights Header" 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-gray-900 to-gray-900" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-sky-400 font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Strategic Analysis</span>
            <h2 className="text-6xl font-black mb-8 tracking-tighter leading-[0.9]">Intelligence & Market Analysis</h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed font-light">
              A deep dive into the underlying trends and analytical indicators shaping the future of global travel.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <motion.button 
            onClick={() => setPage('home')}
            className="flex items-center gap-2 text-sky-600 font-bold hover:text-sky-700 transition-colors bg-white px-6 py-3 rounded-2xl border border-sky-100 shadow-sm"
          >
            <ChevronRight className="rotate-180" size={20} /> Back to Command Center
          </motion.button>

          <div className="flex bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm">
            {(['economic', 'environmental', 'social'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {insightsData[activeTab].map((insight, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-100 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-sky-500/5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-sky-500/10 transition-colors" />
                
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="flex-1">
                    <h3 className="text-3xl font-black text-gray-900 mb-6 tracking-tight">{insight.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">{insight.content}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {insight.metrics.map((m, j) => (
                        <div key={j} className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                          <div className="flex items-center gap-2 text-sky-600 mb-1">
                            <m.icon size={16} />
                            <span className="text-[10px] font-black uppercase tracking-widest">{m.label}</span>
                          </div>
                          <p className="text-2xl font-black text-gray-900">{m.value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-sky-50 p-6 rounded-2xl border border-sky-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles size={16} className="text-sky-600" />
                        <span className="text-xs font-black text-sky-900 uppercase tracking-widest">Expert Analysis</span>
                      </div>
                      <p className="text-sm text-sky-800 leading-relaxed italic">{insight.analysis}</p>
                    </div>
                  </div>
                  
                  <div className="md:w-72 flex flex-col justify-center">
                    <div className="bg-gray-50 rounded-3xl p-4 border border-gray-100">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 text-center">Trend Visualization</p>
                      {insight.chart}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-8">
            <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-sky-500/10 to-transparent pointer-events-none" />
              <h4 className="text-2xl font-black mb-8 flex items-center gap-3 relative z-10">
                <ShieldCheck size={28} className="text-sky-400" /> 
                Strategic Summary
              </h4>
              
              <div className="space-y-6 relative z-10">
                {[
                  { label: 'Policy Action', text: 'Implement dynamic pricing for high-occupancy sectors (>75%) to manage demand.', color: 'text-sky-400', icon: AlertTriangle },
                  { label: 'Investment', text: 'Prioritize "Eco-Revenue" tracking to attract ESG-focused investors.', color: 'text-emerald-400', icon: Leaf },
                  { label: 'Risk Mitigation', text: 'Diversify cultural assets to reduce pressure on coastal regions.', color: 'text-purple-400', icon: ShieldCheck }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-2 mb-3">
                      <item.icon size={16} className={item.color} />
                      <p className={`text-[10px] font-black uppercase tracking-widest ${item.color}`}>{item.label}</p>
                    </div>
                    <p className="text-sm text-gray-300 leading-relaxed font-medium">{item.text}</p>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setPage('dashboard')}
                className="w-full mt-10 py-5 bg-sky-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-sky-400 transition-all shadow-xl shadow-sky-500/20 relative z-10"
              >
                Open Full Dashboard
              </button>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-lg">
              <h5 className="font-black text-gray-900 mb-6 flex items-center gap-2">
                <Activity size={20} className="text-sky-500" />
                Live Flow Forecast
              </h5>
              <div className="space-y-4">
                {[
                  { label: 'Arrivals Growth', value: 85, color: 'bg-sky-500' },
                  { label: 'Economic Impact', value: 72, color: 'bg-purple-500' },
                  { label: 'Sustainability', value: 64, color: 'bg-emerald-500' }
                ].map((bar, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5">
                      <span>{bar.label}</span>
                      <span>{bar.value}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.value}%` }}
                        className={`h-full ${bar.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Data Explorer Section */}
        <div className="mt-20 bg-white rounded-[3rem] p-12 shadow-2xl border border-gray-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h3 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Direct Data Explorer</h3>
              <p className="text-gray-500 text-lg leading-relaxed">
                Ready to dive deeper? Access our raw data visualizations and interactive filters directly. 
                Our datasets cover everything from city-level occupancy to global visa flows.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
              {[
                { label: 'Global Trends', tab: 'overview', icon: Globe },
                { label: 'Sustainability', tab: 'sustainability', icon: Leaf },
                { label: 'Risk Analysis', tab: 'risk', icon: ShieldCheck },
                { label: 'Market Comparison', tab: 'comparison', icon: Activity }
              ].map((link, i) => (
                <button
                  key={i}
                  onClick={() => {
                    // @ts-ignore
                    setDashboardTab(link.tab);
                    setPage('dashboard');
                  }}
                  className="p-6 bg-gray-50 rounded-3xl border border-gray-100 hover:bg-sky-500 hover:text-white hover:shadow-xl transition-all group text-left"
                >
                  <link.icon size={24} className="mb-3 text-sky-500 group-hover:text-white transition-colors" />
                  <p className="font-black text-sm uppercase tracking-widest">{link.label}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InteractiveInsightPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeInsight, setActiveInsight] = useState(0);

  const insights = [
    {
      title: 'Growth Momentum',
      value: '+12.4%',
      desc: 'Global tourism arrivals are showing a strong upward trajectory, recovering 92% of pre-pandemic levels.',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50'
    },
    {
      title: 'Economic Multiplier',
      value: '2.4x',
      desc: 'Every $1 spent in the tourism sector generates $2.40 in the broader local economy through secondary spending.',
      trend: 'stable',
      icon: Activity,
      color: 'text-sky-500',
      bg: 'bg-sky-50'
    },
    {
      title: 'Sustainability Index',
      value: '58.2',
      desc: 'Destinations are increasingly prioritizing green metrics, with a 15% improvement in eco-efficiency scores.',
      trend: 'up',
      icon: Leaf,
      color: 'text-purple-500',
      bg: 'bg-purple-50'
    },
    {
      title: 'Risk Volatility',
      value: 'Low',
      desc: 'Global travel risk scores remain stable at 2.95, indicating a predictable environment for international flows.',
      trend: 'down',
      icon: ShieldCheck,
      color: 'text-rose-500',
      bg: 'bg-rose-50'
    },
    {
      title: 'Visa Friction',
      value: '0.32',
      desc: 'Average visa friction index has decreased by 5%, facilitating smoother cross-border mobility.',
      trend: 'down',
      icon: Globe,
      color: 'text-amber-500',
      bg: 'bg-amber-50'
    },
    {
      title: 'Eco Efficiency',
      value: '0.54',
      desc: 'Revenue per unit of carbon output is at an all-time high, signaling a shift to green tourism.',
      trend: 'up',
      icon: Zap,
      color: 'text-indigo-500',
      bg: 'bg-indigo-50'
    }
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-80 md:w-96 rounded-[3.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.2)] border border-gray-100 flex flex-col overflow-hidden mb-6"
          >
            <div className="bg-gray-900 p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/20 rounded-full blur-3xl -mr-10 -mt-10" />
              <div className="flex justify-between items-center mb-8 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-500 rounded-2xl flex items-center justify-center shadow-xl shadow-sky-500/20">
                    <Zap size={24} className="text-white fill-white" />
                  </div>
                  <div>
                    <h4 className="font-black text-xl tracking-tight">Intelligence Hub</h4>
                    <p className="text-[10px] text-sky-400 font-black uppercase tracking-[0.2em]">Automated Analysis</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="p-3 hover:bg-white/10 rounded-2xl transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4 relative z-10">
                {insights.map((insight, i) => (
                  <motion.div
                    key={i}
                    onClick={() => setActiveInsight(i)}
                    className={`p-5 rounded-[2rem] cursor-pointer transition-all border ${
                      activeInsight === i 
                        ? 'bg-white/10 border-white/20 shadow-lg scale-[1.02]' 
                        : 'bg-transparent border-transparent hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-xl ${insight.bg} ${insight.color} shadow-sm`}>
                          <insight.icon size={18} />
                        </div>
                        <span className="text-sm font-bold tracking-tight">{insight.title}</span>
                      </div>
                      <span className={`text-sm font-black ${insight.color}`}>{insight.value}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="p-10 bg-gray-50">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-sky-500/10 rounded-xl text-sky-600">
                  <Info size={20} />
                </div>
                <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Strategic Deep Dive</h5>
              </div>
              <p className="text-gray-600 leading-relaxed mb-8 font-light text-lg">
                {insights[activeInsight].desc}
              </p>
              <button 
                className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-sm hover:bg-gray-800 transition-all flex items-center justify-center gap-3 shadow-xl shadow-gray-900/20 group"
                onClick={() => setIsOpen(false)}
              >
                Explore Full Report <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-20 h-20 bg-gray-900 text-white rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.3)] flex items-center justify-center hover:bg-sky-600 transition-all group relative"
      >
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-sky-500 rounded-full border-4 border-white animate-pulse" />
        {isOpen ? <X size={32} /> : <Zap size={32} className="fill-white" />}
      </motion.button>
    </div>
  );
};

// --- Main App ---

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Hello! I am your Tourism Intelligence Assistant. How can I help you explore the dashboard today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })), { role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction: `You are the Tourism Insight Assistant for the "Tourism Analytics Platform". 
  Your goal is to provide data-driven insights to tourists, policymakers, and government officials.
  
  You have access to the following datasets (conceptually):
  1. Global Tourism Overview: Monthly arrivals and revenue trends.
  2. Tourist Destinations: Popularity, seasonal patterns, and visitor counts for top global spots.
  3. India Destinations: Insights into Indian tourism, best times to visit, and regional popularity.
  4. Economic Indicators: GDP contribution, tourism ratio, and inbound/outbound flows.
  5. Policy Metrics: Visa friction, sustainability scores, and corruption index.

  When users ask questions:
  - Provide specific data points if they relate to the datasets (e.g., "Tourism revenue is growing at 12.4%").
  - Offer helpful travel advice for tourists (e.g., "Best time to visit Kerala is Sept-March").
  - Provide strategic insights for policymakers (e.g., "Reducing visa friction can increase tourist flow by 15%").
  - Always be professional, encouraging, and data-centric.
  - If you don't know a specific data point, provide a general insight based on tourism trends.
  - Mention that the platform uses data from trusted sources like the World Bank and UNWTO.`,
        }
      });

      const response = await model;
      setMessages(prev => [...prev, { role: 'model', text: response.text || 'I am sorry, I could not process that.' }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I am having trouble connecting right now.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[400px] h-[600px] bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden flex flex-col"
          >
            <div className="p-6 bg-gray-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-500 flex items-center justify-center">
                  <Bot size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Tourism AI Assistant</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-sky-400 font-bold uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" /> Online
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-xl transition-all">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    m.role === 'user' 
                      ? 'bg-sky-500 text-white rounded-tr-none' 
                      : 'bg-white text-gray-700 rounded-tl-none border border-gray-100'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-white border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about tourism insights..."
                  className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="p-3 bg-sky-500 text-white rounded-xl hover:bg-sky-600 transition-all shadow-lg shadow-sky-500/20 disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-2xl transition-all duration-500 ${
          isOpen ? 'bg-gray-900 text-white rotate-90 scale-90' : 'bg-sky-500 text-white hover:scale-110 hover:rotate-12'
        }`}
      >
        {isOpen ? <X size={28} /> : <Bot size={28} />}
      </button>
    </div>
  );
};

export default function App() {
  const [page, setPage] = useState<Page>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [dashboardTab, setDashboardTab] = useState('overview');

  // Simple Auth Logic
  const handleLogin = () => {
    setIsAuthenticated(true);
    setPage('home');
  };

  const handleGetStarted = () => {
    if (isAuthenticated) {
      setPage('home');
    } else {
      setPage('auth');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-black">
      <Navbar 
        currentPage={page} 
        setPage={setPage} 
        isAuthenticated={isAuthenticated}
        setIsAuthenticated={setIsAuthenticated}
      />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {page === 'landing' && (
              <LandingPage 
                onGetStarted={handleGetStarted} 
                setPage={setPage} 
                isAuthenticated={isAuthenticated} 
              />
            )}
            {page === 'auth' && <AuthPage onLogin={handleLogin} />}
            {page === 'home' && <HomePage setPage={setPage} />}
            {page === 'governments' && <GovernmentsPage setPage={setPage} />}
            {page === 'policymakers' && <PolicyMakersPage setPage={setPage} />}
            {page === 'tourists' && <TouristsPage setPage={setPage} />}
            {page === 'about' && <AboutPage setPage={setPage} />}
            {page === 'features' && <FeaturesPage setPage={setPage} />}
            {page === 'dashboard' && (
              <DashboardPage 
                activeTab={dashboardTab} 
                setActiveTab={setDashboardTab} 
              />
            )}
            {page === 'insights' && <InsightsPage setPage={setPage} setDashboardTab={setDashboardTab} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {isAuthenticated && <InteractiveInsightPanel />}
      
      {/* Footer */}
      {page !== 'landing' && page !== 'auth' && (
        <footer className="bg-white border-t border-gray-200 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-6 h-6 bg-sky-500 rounded flex items-center justify-center text-white text-xs font-bold">T</div>
              <span className="font-bold text-gray-900">TourismAnalytics</span>
            </div>
            <p className="text-gray-500 text-sm mb-8">
              Global Tourism Data Intelligence © 2024. All rights reserved. 🌍
            </p>
            <div className="flex justify-center gap-8 text-gray-400">
              <a href="#" className="hover:text-sky-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-sky-500 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-sky-500 transition-colors">Contact Support</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
