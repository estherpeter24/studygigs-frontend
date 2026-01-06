import { useCurrency } from '../../hooks/useCurrency';
import { useAuthStore } from '../../store/authStore';
import {
  TrendingUp,
  ShoppingBag,
  MessageSquare,
  Star,
  ArrowUpRight,
  Clock,
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuthStore();
  const { formatPrice } = useCurrency();

  const stats = [
    {
      label: 'Total Earnings',
      value: formatPrice(2450),
      change: '+12%',
      icon: TrendingUp,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      label: 'Active Orders',
      value: '5',
      change: '+2',
      icon: ShoppingBag,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      label: 'Messages',
      value: '12',
      change: '3 unread',
      icon: MessageSquare,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      label: 'Rating',
      value: '4.9',
      change: '128 reviews',
      icon: Star,
      color: 'text-warning',
      bgColor: 'bg-warning/10',
    },
  ];

  const recentOrders = [
    {
      id: '1',
      title: 'Mathematics Tutoring Session',
      client: 'Sarah Johnson',
      price: 45,
      status: 'in_progress',
      deadline: '2 days left',
    },
    {
      id: '2',
      title: 'Essay Review and Feedback',
      client: 'Michael Chen',
      price: 30,
      status: 'delivered',
      deadline: 'Completed',
    },
    {
      id: '3',
      title: 'Python Programming Help',
      client: 'Emily Davis',
      price: 60,
      status: 'pending',
      deadline: '5 days left',
    },
  ];

  const statusColors = {
    pending: 'badge-warning',
    in_progress: 'badge-primary',
    delivered: 'badge-secondary',
    completed: 'badge-success',
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your account today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}
              >
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="text-sm text-success flex items-center gap-1">
                {stat.change}
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="card">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Recent Orders
            </h2>
            <button className="text-sm text-primary hover:underline">
              View all
            </button>
          </div>
        </div>
        <div className="divide-y divide-border">
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="p-6 flex items-center justify-between hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="avatar avatar-md">{order.client[0]}</div>
                <div>
                  <p className="font-medium text-foreground">{order.title}</p>
                  <p className="text-sm text-muted-foreground">{order.client}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right hidden sm:block">
                  <p className="font-medium text-foreground">
                    {formatPrice(order.price)}
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {order.deadline}
                  </p>
                </div>
                <span
                  className={`badge ${
                    statusColors[order.status as keyof typeof statusColors]
                  }`}
                >
                  {order.status.replace('_', ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card p-6 gradient-mesh">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {user?.role === 'tutor' ? 'Create a New Gig' : 'Post a Task'}
          </h3>
          <p className="text-muted-foreground mb-4">
            {user?.role === 'tutor'
              ? 'Start offering your services and earn money.'
              : 'Get help from expert tutors with your academic work.'}
          </p>
          <button className="btn btn-primary">
            {user?.role === 'tutor' ? 'Create Gig' : 'Post Task'}
          </button>
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Complete Your Profile
          </h3>
          <p className="text-muted-foreground mb-4">
            Add more details to your profile to attract more clients.
          </p>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Profile completion</span>
              <span className="font-medium">75%</span>
            </div>
            <div className="progress">
              <div className="progress-bar" style={{ width: '75%' }} />
            </div>
          </div>
          <button className="btn btn-outline">Complete Profile</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
