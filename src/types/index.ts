// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: 'student' | 'tutor' | 'admin';
  country: string;
  currency: string;
  bio?: string;
  skills?: string[];
  isVerified: boolean;
  isOnline: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface TutorProfile extends User {
  role: 'tutor';
  education?: string;
  experience?: string;
  hourlyRate: number;
  rating: number;
  totalReviews: number;
  completedOrders: number;
  responseTime: string;
  languages: string[];
  certificates?: Certificate[];
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  year: number;
  imageUrl?: string;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'tutor';
  country: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Currency Types
export interface Currency {
  code: string;
  symbol: string;
  name: string;
  locale: string;
}

export interface ExchangeRates {
  base: string;
  rates: Record<string, number>;
  updatedAt: string;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description?: string;
  subcategories?: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
}

// Gig Types
export interface Gig {
  id: string;
  tutorId: string;
  tutor: TutorProfile;
  title: string;
  description: string;
  category: Category;
  subcategory?: string;
  tags: string[];
  priceUSD: number;
  deliveryDays: number;
  revisions: number;
  features: string[];
  requirements: string[];
  images: string[];
  rating: number;
  totalReviews: number;
  totalOrders: number;
  isActive: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GigPackage {
  id: string;
  gigId: string;
  name: 'basic' | 'standard' | 'premium';
  title: string;
  description: string;
  priceUSD: number;
  deliveryDays: number;
  revisions: number;
  features: string[];
}

// Task Types
export interface Task {
  id: string;
  studentId: string;
  student: User;
  title: string;
  description: string;
  category: Category;
  subcategory?: string;
  attachments: Attachment[];
  budgetUSD: number;
  deadline: string;
  status: TaskStatus;
  proposalCount: number;
  isUrgent: boolean;
  createdAt: string;
  updatedAt: string;
}

export type TaskStatus = 'open' | 'in_progress' | 'completed' | 'cancelled';

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

// Proposal Types
export interface Proposal {
  id: string;
  taskId: string;
  tutorId: string;
  tutor: TutorProfile;
  coverLetter: string;
  priceUSD: number;
  deliveryDays: number;
  status: ProposalStatus;
  createdAt: string;
}

export type ProposalStatus = 'pending' | 'accepted' | 'rejected' | 'withdrawn';

// Order Types
export interface Order {
  id: string;
  orderNumber: string;
  studentId: string;
  tutorId: string;
  student: User;
  tutor: TutorProfile;
  gigId?: string;
  taskId?: string;
  gig?: Gig;
  task?: Task;
  title: string;
  description: string;
  priceUSD: number;
  status: OrderStatus;
  deadline: string;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus =
  | 'pending_payment'
  | 'in_progress'
  | 'delivered'
  | 'revision_requested'
  | 'completed'
  | 'cancelled'
  | 'disputed';

// Message Types
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  sender: User;
  content: string;
  attachments: Attachment[];
  isRead: boolean;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

// Review Types
export interface Review {
  id: string;
  orderId: string;
  reviewerId: string;
  revieweeId: string;
  reviewer: User;
  rating: number;
  comment: string;
  createdAt: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}

export type NotificationType =
  | 'new_order'
  | 'order_delivered'
  | 'order_completed'
  | 'new_message'
  | 'new_proposal'
  | 'proposal_accepted'
  | 'payment_received'
  | 'review_received';

// Filter Types
export interface GigFilters {
  category?: string;
  subcategory?: string;
  minPrice?: number;
  maxPrice?: number;
  deliveryDays?: number;
  rating?: number;
  search?: string;
  sortBy?: 'relevance' | 'price_low' | 'price_high' | 'rating' | 'newest';
}

export interface TaskFilters {
  category?: string;
  subcategory?: string;
  minBudget?: number;
  maxBudget?: number;
  status?: TaskStatus;
  search?: string;
  sortBy?: 'relevance' | 'budget_low' | 'budget_high' | 'deadline' | 'newest';
}

// Pagination Types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}
