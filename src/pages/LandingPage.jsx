import { Link } from 'react-router-dom';
import {
  Cpu,
  ArrowRight,
  Search,
  Handshake,
  GraduationCap,
  ShieldCheck,
  Zap,
  Users,
  Building2,
  CheckCircle2,
  Sparkles,
  Wrench,
  Bot,
  Radio,
  Gauge,
  CircuitBoard,
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { CATEGORIES } from '../lib/constants';
import EquipmentCard from '../components/marketplace/EquipmentCard';

export default function LandingPage() {
  const { equipment, groups } = useData();
  const featuredEquipment = equipment.slice(0, 3);
  const featuredGroups = groups.slice(0, 3);

  const steps = [
    {
      num: '01',
      title: 'Discover Hardware',
      desc: 'Search verified Arduino kits, Raspberry Pis, sensors, and lab instruments across nearby campuses.',
      icon: Search,
    },
    {
      num: '02',
      title: 'Request & Agree',
      desc: 'Submit a borrowing request or a Campus Partnership proposal with transparent deposit and duration terms.',
      icon: Handshake,
    },
    {
      num: '03',
      title: 'Build & Share',
      desc: 'Pick up hardware, conduct workshops, build your prototype, and return equipment to grow your reputation.',
      icon: Zap,
    },
  ];

  const categoryIcons = {
    arduino: Cpu,
    'raspberry-pi': CircuitBoard,
    sensors: Gauge,
    robotics: Bot,
    communication: Radio,
    testing: Wrench,
  };

  const demoTestimonials = [
    {
      quote:
        'Our diploma students got hands-on with 10 Arduino kits through a Workshop Exchange with IIT Delhi’s RoboTech Club at a fraction of normal rental costs.',
      name: 'Dr. Meera Krishnan',
      role: 'HOD ECE, Government Polytechnic Chennai (Demo)',
    },
    {
      quote:
        'Instead of buying a ₹4,500 Raspberry Pi 4 for a 2-week hackathon, I borrowed one from a senior on ProtoShare with a refundable deposit.',
      name: 'Priya Sharma',
      role: '2nd Year CSE, NIT Trichy (Demo)',
    },
    {
      quote:
        'Our club’s idle robotics kits now fund our annual tech fest while helping nearby schools run beginner robotics bootcamps.',
      name: 'Rahul Verma',
      role: 'President, RoboTech Club IIT Delhi (Demo)',
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.15),transparent_50%)]" />
        <div className="container-custom py-20 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-cyan-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Share Hardware. Build Innovation.
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                Build More. Spend Less.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-electric-400">
                  Share Innovation.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-navy-200 max-w-2xl leading-relaxed">
                Discover, borrow and share technical hardware. Connect with student innovators,
                colleges and technical communities through ProtoShare.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link to="/marketplace" className="btn-primary text-base px-7 py-3.5">
                  Explore Hardware
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 transition-all"
                >
                  Join ProtoShare
                </Link>
              </div>
              <div className="pt-4 flex flex-wrap items-center gap-6 text-sm text-navy-200">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Verified Campus Clubs
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Transparent Deposits
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Workshop Exchanges
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-navy-900/60 p-3">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900"
                  alt="Engineering students working with electronics hardware"
                  className="rounded-2xl w-full h-72 sm:h-80 object-cover"
                />
                <div className="grid grid-cols-3 gap-3 mt-3">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 text-center">
                    <p className="text-xs text-cyan-300 font-semibold">Hardware</p>
                    <p className="text-sm font-bold text-white mt-0.5">Peer Lending</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 text-center">
                    <p className="text-xs text-cyan-300 font-semibold">Campus</p>
                    <p className="text-sm font-bold text-white mt-0.5">Connect</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 text-center">
                    <p className="text-xs text-cyan-300 font-semibold">Workshop</p>
                    <p className="text-sm font-bold text-white mt-0.5">Exchange</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW PROTOSHARE WORKS */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="badge-primary mb-3">How It Works</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
              From Idle Kits to Active Prototypes
            </h2>
            <p className="text-navy-600 mt-3">
              Whether you need a single sensor for a weekend project or 15 Arduino kits for a college workshop, ProtoShare makes access effortless.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.num} className="card p-7 relative">
                  <span className="text-5xl font-black text-navy-100 absolute top-5 right-6">
                    {s.num}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-electric-500/10 text-electric-600 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-navy-900 mb-2">{s.title}</h3>
                  <p className="text-navy-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. EXPLORE HARDWARE CATEGORIES */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="badge-info mb-2">Categories</span>
              <h2 className="text-3xl font-extrabold text-navy-900">Explore Hardware Categories</h2>
            </div>
            <Link to="/marketplace" className="text-sm font-semibold text-electric-600 hover:underline flex items-center gap-1">
              Browse all equipment <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = categoryIcons[cat.id] || Cpu;
              return (
                <Link
                  key={cat.id}
                  to={`/marketplace?category=${cat.id}`}
                  className="card p-5 text-center hover:border-electric-400 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-navy-900 text-cyan-400 flex items-center justify-center mx-auto mb-3 group-hover:bg-electric-500 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-semibold text-navy-900">{cat.name}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 & 5. CAMPUS PARTNERSHIP PROGRAM & WORKSHOP EXCHANGE */}
      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="card-elevated p-8 bg-gradient-to-br from-navy-900 to-navy-800 text-white flex flex-col justify-between">
            <div>
              <span className="badge bg-cyan-500/20 text-cyan-300 mb-4">Campus Partnership Program</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
                Equip Your Institution Through Collaborative Sharing
              </h3>
              <p className="text-navy-200 text-sm leading-relaxed mb-6">
                Schools and colleges with limited lab budgets can publish hardware requirements and partner with verified technical clubs from premier engineering campuses.
              </p>
              <ul className="space-y-2.5 text-sm text-navy-100 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <strong>Normal Rental:</strong> Standard rental with transparent terms
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <strong>Workshop Exchange:</strong> Discounted hardware + student-led workshop
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <strong>Community Learning:</strong> Low-cost sessions with campus venue support
                </li>
              </ul>
            </div>
            <Link to="/campus/partnerships" className="btn-cyan w-fit">
              Explore Campus Partnerships <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="card-elevated p-8 border-2 border-electric-500/20 flex flex-col justify-between">
            <div>
              <span className="badge-primary mb-4">Workshop Exchange</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mb-3">
                Turn Hardware Access Into Hands-On Education
              </h3>
              <p className="text-navy-600 text-sm leading-relaxed mb-6">
                Technical clubs bring their Arduino kits, robotics chassis, and mentorship directly to partner campuses. Institutions agree on nominal partnership fees and manage schedules, checklists, and attendance in one place.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-navy-50">
                  <GraduationCap className="w-6 h-6 text-electric-600 mb-2" />
                  <p className="font-bold text-navy-900 text-sm">For Colleges & Schools</p>
                  <p className="text-xs text-navy-600 mt-1">Request kits + workshops with mutually agreed terms.</p>
                </div>
                <div className="p-4 rounded-xl bg-navy-50">
                  <Users className="w-6 h-6 text-cyan-600 mb-2" />
                  <p className="font-bold text-navy-900 text-sm">For Technical Clubs</p>
                  <p className="text-xs text-navy-600 mt-1">Share idle gear, teach students, and build reputation.</p>
                </div>
              </div>
            </div>
            <Link to="/workshops" className="btn-primary w-fit">
              View Active Workshops <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE PROTOSHARE */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-navy-900">Why Choose ProtoShare?</h2>
            <p className="text-navy-600 mt-2">Designed for campus trust, accountability, and affordable innovation.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: 'Verified Campuses', desc: 'Role-based verification for students, technical clubs, and institutions.' },
              { icon: Handshake, title: 'Clear Agreements', desc: 'Mutually accepted deposit, duration, and damage policies before handover.' },
              { icon: Building2, title: 'Cross-Campus Network', desc: 'Collaborate within your own college or across participating institutions.' },
              { icon: Zap, title: 'Zero Waste', desc: 'Put unused lab equipment and club kits into active student projects.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card p-6">
                  <div className="w-10 h-10 rounded-xl bg-electric-500/10 text-electric-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-navy-900 mb-1.5">{item.title}</h4>
                  <p className="text-sm text-navy-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FEATURED EQUIPMENT */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="badge-primary mb-2">Sample Marketplace</span>
              <h2 className="text-3xl font-extrabold text-navy-900">Featured Equipment</h2>
            </div>
            <Link to="/marketplace" className="text-sm font-semibold text-electric-600 hover:underline flex items-center gap-1">
              View full marketplace <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEquipment.map((item) => (
              <EquipmentCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. FEATURED TECHNICAL CLUBS */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="badge-info mb-2">Communities</span>
              <h2 className="text-3xl font-extrabold text-navy-900">Featured Technical Clubs</h2>
            </div>
            <Link to="/groups" className="text-sm font-semibold text-electric-600 hover:underline flex items-center gap-1">
              Explore all clubs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredGroups.map((group) => (
              <Link key={group.id} to={`/groups/${group.id}`} className="card p-6 hover:border-electric-400">
                <div className="flex items-center justify-between mb-3">
                  <span className="badge-primary">{group.domain}</span>
                  {group.verified && (
                    <span className="badge-success flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-1">{group.name}</h3>
                <p className="text-xs font-medium text-navy-500 mb-3">{group.college}</p>
                <p className="text-sm text-navy-600 line-clamp-2 mb-4">{group.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-navy-100 text-xs text-navy-600">
                  <span>{group.member_count} members</span>
                  <span>{group.equipment_count} kits listed</span>
                  <span>{group.previous_workshops} workshops</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. DEMO TESTIMONIALS */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="badge-warning mb-2">Demo Content</span>
            <h2 className="text-3xl font-extrabold text-navy-900">Community Stories (Sample)</h2>
            <p className="text-navy-600 text-sm mt-2">
              Illustrative testimonials demonstrating how students, clubs, and colleges collaborate on ProtoShare.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {demoTestimonials.map((t) => (
              <div key={t.name} className="card p-6 flex flex-col justify-between">
                <p className="text-sm text-navy-700 leading-relaxed italic mb-5">"{t.quote}"</p>
                <div>
                  <p className="font-bold text-navy-900 text-sm">{t.name}</p>
                  <p className="text-xs text-navy-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CALL TO ACTION */}
      <section className="gradient-hero text-white py-16">
        <div className="container-custom text-center max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Ready to Share Hardware & Build Innovation?
          </h2>
          <p className="text-navy-200 mb-8">
            Join ProtoShare as a student, technical club, or educational institution. Try our interactive demo accounts or register your own profile today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="btn-primary px-8 py-3.5">
              Create Free Account
            </Link>
            <Link to="/login" className="btn-cyan px-8 py-3.5">
              Try Interactive Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
