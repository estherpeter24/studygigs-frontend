import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Star,
  Clock,
  ChevronDown,
  Sparkles,
  Zap,
  BookOpen,
  Code,
  FlaskConical,
  Languages,
  PenTool,
  Briefcase,
  X,
  SlidersHorizontal,
  ArrowRight,
  Heart,
  Award,
  Users,
} from 'lucide-react';
import { useCurrency } from '../../hooks/useCurrency';

const BrowseGigs = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const { formatPrice } = useCurrency();

  // Mock data - replace with API call
  const gigs = [
    {
      id: '1',
      title: 'Expert Mathematics Tutoring',
      description: 'Get help with calculus, algebra, statistics and more from a certified math expert.',
      tutor: { name: 'John Doe', avatar: 'JD', rating: 4.9, reviews: 128, level: 'Top Rated' },
      priceUSD: 25,
      deliveryDays: 1,
      category: 'mathematics',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400',
      tags: ['Calculus', 'Algebra', 'Statistics'],
      completedOrders: 342,
    },
    {
      id: '2',
      title: 'Python Programming Help',
      description: 'Professional Python tutoring covering basics to advanced topics.',
      tutor: { name: 'Sarah Smith', avatar: 'SS', rating: 4.8, reviews: 96, level: 'Rising Star' },
      priceUSD: 30,
      deliveryDays: 2,
      category: 'programming',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400',
      tags: ['Python', 'Django', 'Data Science'],
      completedOrders: 215,
    },
    {
      id: '3',
      title: 'Essay Writing Assistance',
      description: 'Get help structuring and improving your essays from an English literature expert.',
      tutor: { name: 'Emily Chen', avatar: 'EC', rating: 5.0, reviews: 203, level: 'Top Rated' },
      priceUSD: 20,
      deliveryDays: 1,
      category: 'writing',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400',
      tags: ['Essays', 'Research Papers', 'Editing'],
      completedOrders: 567,
    },
    {
      id: '4',
      title: 'Physics Problem Solving',
      description: 'Master physics concepts with step-by-step explanations.',
      tutor: { name: 'Mike Johnson', avatar: 'MJ', rating: 4.7, reviews: 84, level: 'Expert' },
      priceUSD: 35,
      deliveryDays: 2,
      category: 'science',
      image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400',
      tags: ['Mechanics', 'Thermodynamics', 'Quantum'],
      completedOrders: 189,
    },
    {
      id: '5',
      title: 'Spanish Language Tutoring',
      description: 'Learn Spanish from a native speaker with personalized lessons.',
      tutor: { name: 'Maria Garcia', avatar: 'MG', rating: 4.9, reviews: 156, level: 'Top Rated' },
      priceUSD: 22,
      deliveryDays: 1,
      category: 'languages',
      image: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=400',
      tags: ['Conversational', 'Grammar', 'DELE Prep'],
      completedOrders: 423,
    },
    {
      id: '6',
      title: 'Data Science Mentoring',
      description: 'Get guidance on machine learning, data analysis and more.',
      tutor: { name: 'Alex Kim', avatar: 'AK', rating: 4.8, reviews: 72, level: 'Expert' },
      priceUSD: 40,
      deliveryDays: 3,
      category: 'programming',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
      tags: ['Machine Learning', 'Python', 'TensorFlow'],
      completedOrders: 156,
    },
  ];

  const categories = [
    { id: 'all', name: 'All', icon: Sparkles, color: 'from-violet-500 to-purple-500' },
    { id: 'mathematics', name: 'Math', icon: BookOpen, color: 'from-blue-500 to-cyan-500' },
    { id: 'programming', name: 'Code', icon: Code, color: 'from-emerald-500 to-teal-500' },
    { id: 'science', name: 'Science', icon: FlaskConical, color: 'from-orange-500 to-amber-500' },
    { id: 'languages', name: 'Languages', icon: Languages, color: 'from-pink-500 to-rose-500' },
    { id: 'writing', name: 'Writing', icon: PenTool, color: 'from-indigo-500 to-blue-500' },
    { id: 'business', name: 'Business', icon: Briefcase, color: 'from-slate-500 to-gray-500' },
  ];

  const filteredGigs = selectedCategory === 'all'
    ? gigs
    : gigs.filter(gig => gig.category === selectedCategory);

  const toggleFavorite = (e: React.MouseEvent, gigId: string) => {
    e.preventDefault();
    setFavorites(prev =>
      prev.includes(gigId) ? prev.filter(id => id !== gigId) : [...prev, gigId]
    );
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Top Rated': return 'from-amber-500 to-orange-500';
      case 'Rising Star': return 'from-emerald-500 to-teal-500';
      case 'Expert': return 'from-blue-500 to-indigo-500';
      default: return 'from-gray-500 to-slate-500';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Title */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/5 to-primary/10 border-b border-border">
        <div className="container-custom py-10">
          <h1 className="text-4xl font-bold text-foreground mb-2">Browse Gigs</h1>
          <p className="text-lg text-muted-foreground">Find the perfect tutor for your academic needs</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-card border-b border-border">
        <div className="container-custom py-6">
          {/* Search Bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for any subject, skill, or tutor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-muted border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium transition-all ${
                showFilters
                  ? 'bg-primary text-white'
                  : 'bg-muted text-foreground hover:bg-muted/80 border border-border'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <div className="mb-6 p-6 bg-muted/50 rounded-2xl border border-border animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Refine Results</h3>
                <button onClick={() => setShowFilters(false)} className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Price Range</label>
                  <div className="flex gap-2">
                    <input type="number" className="input flex-1" placeholder="Min" />
                    <input type="number" className="input flex-1" placeholder="Max" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Delivery Time</label>
                  <select className="select w-full">
                    <option>Any time</option>
                    <option>24 hours</option>
                    <option>Up to 3 days</option>
                    <option>Up to 7 days</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Rating</label>
                  <select className="select w-full">
                    <option>Any rating</option>
                    <option>4.5+ stars</option>
                    <option>4.0+ stars</option>
                    <option>3.5+ stars</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Tutor Level</label>
                  <select className="select w-full">
                    <option>Any level</option>
                    <option>Top Rated</option>
                    <option>Rising Star</option>
                    <option>Expert</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Category Pills */}
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide pb-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all ${
                    isActive
                      ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                      : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container-custom py-8">
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredGigs.length}</span> {selectedCategory === 'all' ? 'gigs' : categories.find(c => c.id === selectedCategory)?.name.toLowerCase() + ' gigs'}
          </p>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <select className="select bg-muted border-border text-sm">
              <option>Most Relevant</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Top Rated</option>
            </select>
          </div>
        </div>

        {/* Gigs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGigs.map((gig, index) => (
            <Link
              key={gig.id}
              to={`/gigs/${gig.id}`}
              className="group relative bg-card rounded-3xl border border-border overflow-hidden hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={gig.image}
                  alt={gig.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Category Badge */}
                <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full bg-gradient-to-r ${
                  categories.find(c => c.id === gig.category)?.color || 'from-gray-500 to-slate-500'
                } text-white text-xs font-semibold uppercase tracking-wide shadow-lg`}>
                  {gig.category}
                </div>

                {/* Favorite Button */}
                <button
                  onClick={(e) => toggleFavorite(e, gig.id)}
                  className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-sm transition-all ${
                    favorites.includes(gig.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${favorites.includes(gig.id) ? 'fill-current' : ''}`} />
                </button>

                {/* Price Badge */}
                <div className="absolute bottom-4 right-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl blur-lg opacity-50" />
                    <div className="relative px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white">
                      <p className="text-xs opacity-80">From</p>
                      <p className="text-xl font-bold">{formatPrice(gig.priceUSD)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {gig.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
                  {gig.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {gig.description}
                </p>

                {/* Tutor Info */}
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl mb-4">
                  <div className="relative">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                      {gig.tutor.avatar}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-card flex items-center justify-center">
                      <Zap className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">{gig.tutor.name}</p>
                    <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r ${getLevelColor(gig.tutor.level)} text-white text-xs font-medium`}>
                      <Award className="w-3 h-3" />
                      {gig.tutor.level}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="font-bold text-foreground">{gig.tutor.rating}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">({gig.tutor.reviews})</p>
                  </div>
                </div>

                {/* Footer Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{gig.deliveryDays}d delivery</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{gig.completedOrders} orders</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-primary font-medium group-hover:gap-2 transition-all">
                    View
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-12">
          <button className="group relative px-8 py-4 overflow-hidden rounded-2xl font-semibold">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 group-hover:from-primary group-hover:to-secondary transition-all duration-300" />
            <div className="absolute inset-0 border-2 border-primary/50 rounded-2xl group-hover:border-transparent transition-colors" />
            <span className="relative flex items-center gap-2 text-foreground group-hover:text-white transition-colors">
              Load More Gigs
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BrowseGigs;
