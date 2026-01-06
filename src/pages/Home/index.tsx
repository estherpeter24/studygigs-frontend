import { Link } from 'react-router-dom';
import {
  Search,
  BookOpen,
  Users,
  Award,
  Shield,
  Star,
  ArrowRight,
  Zap,
  Globe,
  Clock,
  CheckCircle,
  TrendingUp,
  Sparkles,
  GraduationCap,
  Code,
  Calculator,
  Palette,
  Languages,
  FlaskConical,
  Briefcase,
  PenTool,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCurrency } from '../../hooks/useCurrency';
import CountUp from '../../components/ui/CountUp';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/gigs?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const categories = [
    { name: 'Mathematics', icon: Calculator, count: 1250, slug: 'mathematics', color: 'from-blue-500 to-indigo-600' },
    { name: 'Programming', icon: Code, count: 980, slug: 'programming', color: 'from-emerald-500 to-teal-600' },
    { name: 'Science', icon: FlaskConical, count: 756, slug: 'science', color: 'from-purple-500 to-pink-600' },
    { name: 'Languages', icon: Languages, count: 654, slug: 'languages', color: 'from-orange-500 to-red-600' },
    { name: 'Business', icon: Briefcase, count: 543, slug: 'business', color: 'from-cyan-500 to-blue-600' },
    { name: 'Writing', icon: PenTool, count: 876, slug: 'writing', color: 'from-rose-500 to-pink-600' },
    { name: 'Design', icon: Palette, count: 432, slug: 'design', color: 'from-violet-500 to-purple-600' },
    { name: 'Engineering', icon: TrendingUp, count: 321, slug: 'engineering', color: 'from-amber-500 to-orange-600' },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Secure Payments',
      description: 'Your payment is protected with escrow until you approve the work delivered.',
    },
    {
      icon: Award,
      title: 'Verified Experts',
      description: 'All tutors undergo rigorous verification for expertise and credentials.',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Get help anytime with tutors available around the clock globally.',
    },
    {
      icon: Globe,
      title: 'Global Network',
      description: 'Connect with top experts from over 150 countries worldwide.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Post Your Task',
      description: 'Describe your assignment, set your budget and deadline.',
      icon: BookOpen,
    },
    {
      number: '02',
      title: 'Get Matched',
      description: 'Receive proposals from qualified tutors within minutes.',
      icon: Users,
    },
    {
      number: '03',
      title: 'Get Results',
      description: 'Collaborate and pay only when completely satisfied.',
      icon: Award,
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Computer Science Student',
      avatar: 'SJ',
      content: 'StudyGigs transformed my understanding of algorithms. My tutor explained complex concepts with clarity and patience.',
      rating: 5,
      university: 'MIT',
    },
    {
      name: 'Michael Chen',
      role: 'Mathematics Tutor',
      avatar: 'MC',
      content: 'As a tutor, I love the platform\'s seamless experience. It connects me with students who genuinely want to learn.',
      rating: 5,
      university: 'Stanford',
    },
    {
      name: 'Emily Davis',
      role: 'Business Student',
      avatar: 'ED',
      content: 'Found an incredible tutor who helped me ace my statistics final. The quality of help here is unmatched.',
      rating: 5,
      university: 'Harvard',
    },
  ];

  const stats = [
    { value: 50, suffix: 'K+', label: 'Active Students', decimals: 0 },
    { value: 10, suffix: 'K+', label: 'Expert Tutors', decimals: 0 },
    { value: 100, suffix: 'K+', label: 'Tasks Completed', decimals: 0 },
    { value: 4.9, suffix: '', label: 'Average Rating', decimals: 1 },
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Modern Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-primary/5" />

        {/* Animated Mesh Gradient */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] animate-float opacity-70" />
          <div className="absolute top-0 -right-4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-[128px] animate-float-delayed opacity-70" />
          <div className="absolute -bottom-8 left-20 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-[128px] animate-float-slow opacity-70" />
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

        {/* Floating 3D Elements */}
        <div className="floating-element floating-element-1 hidden lg:flex items-center gap-3 px-5 py-4 bg-card/80 backdrop-blur-xl border border-white/10 shadow-2xl shadow-emerald-500/10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">Task Completed</p>
            <p className="text-xs text-emerald-500 font-medium">Just now</p>
          </div>
        </div>

        <div className="floating-element floating-element-2 hidden lg:flex items-center gap-3 px-5 py-4 bg-card/80 backdrop-blur-xl border border-white/10 shadow-2xl shadow-amber-500/10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">5.0 Review</p>
            <p className="text-xs text-amber-500 font-medium">New rating</p>
          </div>
        </div>

        <div className="floating-element floating-element-3 hidden lg:flex items-center gap-3 px-5 py-4 bg-card/80 backdrop-blur-xl border border-white/10 shadow-2xl shadow-blue-500/10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">$2.4M+</p>
            <p className="text-xs text-blue-500 font-medium">Paid to tutors</p>
          </div>
        </div>

        <div className="container-custom relative z-10">
          <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border border-primary/20 mb-8 animate-fade-in-scale backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm font-semibold text-primary">
                #1 Academic Help Platform
              </span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-[1.1] tracking-tight">
              <span className="text-foreground">Get Expert Help</span>
              <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-cyan-400 bg-clip-text text-transparent">
                With Your Studies
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Connect with verified tutors from top universities. Get personalized
              assistance and achieve your academic goals with confidence.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-10">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-cyan-400 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition duration-500" />
                <div className="relative flex items-center bg-card/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl">
                  <Search className="absolute left-5 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="What do you need help with?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-14 pr-36 py-5 bg-transparent text-foreground placeholder-muted-foreground focus:outline-none text-lg"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-[1.02]"
                  >
                    Search
                  </button>
                </div>
              </div>
            </form>

            {/* Popular Searches */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
              <span className="text-sm text-muted-foreground mr-1">Popular:</span>
              {['Calculus', 'Python', 'Essay Writing', 'Statistics', 'Physics'].map((term, index) => (
                <Link
                  key={term}
                  to={`/gigs?search=${term}`}
                  className={`px-4 py-2 rounded-xl text-sm font-medium bg-card/60 backdrop-blur-sm border border-white/10 text-foreground hover:bg-card hover:border-primary/30 hover:text-primary transition-all duration-300 hover:-translate-y-0.5 animate-slide-up stagger-${index + 1}`}
                >
                  {term}
                </Link>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`group relative p-6 rounded-2xl bg-card/60 backdrop-blur-xl border border-white/10 hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 animate-slide-up stagger-${index + 1}`}
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <p className="relative text-4xl lg:text-5xl font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent mb-1">
                    <CountUp
                      end={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      duration={2500}
                    />
                  </p>
                  <p className="relative text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-7 h-11 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-2.5 bg-primary/50 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-categories relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[100px] animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-float-delayed" />
        </div>

        <div className="container-custom relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-semibold text-primary">Popular Categories</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Explore{' '}
              <span className="relative">
                <span className="bg-gradient-to-r from-primary via-secondary to-cyan-400 bg-clip-text text-transparent">
                  Subject Areas
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 10C50 4 150 4 198 10" stroke="url(#underline-gradient)" strokeWidth="3" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="underline-gradient" x1="0" y1="0" x2="200" y2="0">
                      <stop stopColor="#1e2f97" />
                      <stop offset="0.5" stopColor="#1aa7ec" />
                      <stop offset="1" stopColor="#22d3ee" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Find expert tutors across a wide range of academic disciplines
            </p>
          </div>

          {/* Categories Grid - Bento Style */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5">
            {categories.map((category, index) => (
              <Link
                key={category.slug}
                to={`/gigs?category=${category.slug}`}
                className={`category-card-modern group ${index === 0 || index === 5 ? 'md:col-span-2 md:row-span-1' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

                {/* Glow Effect */}
                <div className={`absolute -inset-1 bg-gradient-to-br ${category.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />

                {/* Card Content */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-6">
                  {/* Animated Icon Container */}
                  <div className="relative mb-5">
                    {/* Rotating Ring */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-20 group-hover:opacity-0 transition-opacity duration-300`} />
                    <div className={`absolute -inset-2 rounded-3xl border-2 border-dashed border-transparent group-hover:border-white/30 transition-all duration-500 group-hover:animate-spin-slow`} />

                    {/* Icon Box */}
                    <div className={`relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 group-hover:shadow-2xl`}>
                      <category.icon className="w-8 h-8 md:w-10 md:h-10 text-white transform group-hover:scale-110 transition-transform duration-300" />
                    </div>

                    {/* Floating Particles */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-white/80 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity" />
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-white/60 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity" style={{ animationDelay: '0.2s' }} />
                  </div>

                  {/* Category Name */}
                  <h3 className="text-lg md:text-xl font-bold text-foreground group-hover:text-white transition-colors duration-300 mb-2">
                    {category.name}
                  </h3>

                  {/* Tutor Count with Animation */}
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-6 h-6 rounded-full bg-gradient-to-br ${category.color} border-2 border-card group-hover:border-white/20 transition-colors duration-300`}
                          style={{ opacity: 1 - i * 0.25 }}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-muted-foreground group-hover:text-white/80 transition-colors duration-300">
                      {category.count.toLocaleString()}+ tutors
                    </span>
                  </div>

                  {/* Arrow Indicator */}
                  <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* View All Link */}
          <div className="text-center mt-12">
            <Link
              to="/gigs"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-card border border-border hover:border-primary/50 text-foreground font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 group"
            >
              View All Categories
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="badge badge-primary mb-4">How It Works</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Simple Steps to Success
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in minutes and find the perfect tutor for your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {index < 2 && (
                  <div className="step-connector hidden md:block" />
                )}
                <div className="card-3d p-8 text-center perspective-container">
                  <div className="card-3d-content">
                    <div className="step-number mx-auto mb-6">
                      {step.number}
                    </div>
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-muted flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/register" className="btn btn-primary btn-lg group">
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section bg-card">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge badge-primary mb-4">Why StudyGigs</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Built for Academic Excellence
              </h2>
              <p className="text-lg text-muted-foreground mb-10">
                We provide a secure, efficient platform for students and tutors
                to connect and achieve success together.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div
                    key={feature.title}
                    className={`card-modern animate-slide-up stagger-${index + 1}`}
                  >
                    <div className="feature-icon">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Gig Preview */}
            <div className="perspective-container">
              <div className="card-3d p-8 max-w-md mx-auto">
                <div className="card-3d-content">
                  <div className="flex items-center justify-between mb-6">
                    <span className="badge badge-success">Top Rated</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                      <span className="font-bold">4.9</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-3">
                    Expert Mathematics Tutoring
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Comprehensive help with calculus, linear algebra, statistics,
                    and advanced mathematics from a PhD candidate.
                  </p>

                  <div className="flex items-center gap-4 mb-6 p-4 bg-muted rounded-xl">
                    <div className="avatar avatar-lg avatar-ring">JD</div>
                    <div>
                      <p className="font-bold">Dr. John Davis</p>
                      <p className="text-sm text-muted-foreground">
                        Stanford University • 128 reviews
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-border">
                    <div>
                      <p className="text-sm text-muted-foreground">Starting at</p>
                      <p className="text-3xl font-bold gradient-text">
                        {formatPrice(25)}
                      </p>
                    </div>
                    <button className="btn btn-primary">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="badge badge-primary mb-4">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Loved by Thousands
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join students and tutors who have transformed their academic journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={`testimonial-card animate-slide-up stagger-${index + 1}`}
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-amber-500 fill-amber-500"
                    />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="avatar avatar-lg">{testimonial.avatar}</div>
                  <div>
                    <p className="font-bold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.university}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section relative overflow-hidden">
        <div className="container-custom">
          <div className="cta-section-modern relative">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl">
              {/* Gradient Orbs */}
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" />
              <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-float-delayed" />

              {/* Grid Pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

              {/* Floating Icons */}
              <div className="absolute top-10 left-10 p-3 rounded-xl bg-white/10 backdrop-blur-sm animate-float hidden lg:block">
                <BookOpen className="w-6 h-6 text-white/70" />
              </div>
              <div className="absolute top-20 right-16 p-3 rounded-xl bg-white/10 backdrop-blur-sm animate-float-delayed hidden lg:block">
                <Award className="w-6 h-6 text-white/70" />
              </div>
              <div className="absolute bottom-16 left-20 p-3 rounded-xl bg-white/10 backdrop-blur-sm animate-float-slow hidden lg:block">
                <Star className="w-6 h-6 text-white/70" />
              </div>
              <div className="absolute bottom-10 right-10 p-3 rounded-xl bg-white/10 backdrop-blur-sm animate-float hidden lg:block">
                <Users className="w-6 h-6 text-white/70" />
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center py-16 md:py-24 px-6">
              {/* Animated Icon */}
              <div className="relative inline-flex mb-8">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse" />
                <div className="relative w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                  <GraduationCap className="w-10 h-10 text-white" />
                </div>
                {/* Orbiting Dots */}
                <div className="absolute inset-0 animate-spin-slow">
                  <div className="absolute -top-1 left-1/2 w-2 h-2 bg-cyan-400 rounded-full" />
                  <div className="absolute -bottom-1 left-1/2 w-2 h-2 bg-purple-400 rounded-full" />
                </div>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Ready to{' '}
                <span className="relative">
                  Excel
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 12" fill="none">
                    <path d="M2 10C25 4 75 4 98 10" stroke="rgba(255,255,255,0.5)" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
                ?
              </h2>

              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                Join StudyGigs today and unlock your academic potential with
                expert guidance from top tutors worldwide.
              </p>

              {/* Stats Row */}
              <div className="flex flex-wrap items-center justify-center gap-8 mb-10">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 border-2 border-white/20"
                        style={{ opacity: 1 - i * 0.15 }}
                      />
                    ))}
                  </div>
                  <span className="text-white/80 text-sm font-medium">10K+ Tutors</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-white/80 text-sm font-medium">4.9 Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <span className="text-white/80 text-sm font-medium">Secure Payments</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/register"
                  className="group relative px-8 py-4 bg-white text-primary font-bold rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-white/25 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Learning
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-100 to-purple-100 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                <Link
                  to="/register?role=tutor"
                  className="group px-8 py-4 border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300 flex items-center gap-2"
                >
                  <Briefcase className="w-5 h-5" />
                  Become a Tutor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
