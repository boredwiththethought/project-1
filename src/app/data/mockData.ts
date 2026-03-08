// Типы данных
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'client' | 'trainer' | 'admin';
  avatar?: string;
  memberSince: string;
}

export interface Trainer {
  id: string;
  firstName: string;
  lastName: string;
  specialization: string[];
  experience: number;
  avatar?: string;
  rating: number;
  reviewCount: number;
  bio: string;
  certifications: string[];
}

export interface TimeSlot {
  id: string;
  trainerId: string;
  date: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface Booking {
  id: string;
  clientId: string;
  trainerId: string;
  sessionType: 'group' | 'personal' | 'aqua-aerobics' | 'swimming-lesson';
  date: string;
  startTime: string;
  endTime: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  price: number;
  paymentStatus: 'paid' | 'pending' | 'refunded';
  notes?: string;
}

export interface Subscription {
  id: string;
  clientId: string;
  type: 'monthly' | 'quarterly' | 'annual';
  sessionType: 'pool-access' | 'group-classes' | 'unlimited';
  startDate: string;
  endDate: string;
  sessionsRemaining?: number;
  totalSessions?: number;
  status: 'active' | 'expired' | 'cancelled';
  price: number;
}

// Моковые данные
export const currentUser: User = {
  id: 'user-1',
  email: 'ivan.petrov@example.com',
  firstName: 'Иван',
  lastName: 'Петров',
  phone: '+7 (999) 123-45-67',
  role: 'client',
  memberSince: '2024-01-15',
};

export const trainers: Trainer[] = [
  {
    id: 'trainer-1',
    firstName: 'Елена',
    lastName: 'Соколова',
    specialization: ['Плавание для начинающих', 'Детское плавание', 'Техника кроля'],
    experience: 8,
    rating: 4.9,
    reviewCount: 127,
    bio: 'Мастер спорта по плаванию. Специализируюсь на обучении детей и взрослых с нуля.',
    certifications: ['Мастер спорта РФ', 'Сертифицированный тренер FINA', 'Инструктор по аквааэробике'],
  },
  {
    id: 'trainer-2',
    firstName: 'Дмитрий',
    lastName: 'Волков',
    specialization: ['Спортивное плавание', 'Техника всех стилей', 'Подготовка к соревнованиям'],
    experience: 12,
    rating: 5.0,
    reviewCount: 203,
    bio: 'Кандидат в мастера спорта. Работал с олимпийской сборной. Помогу улучшить технику и результаты.',
    certifications: ['КМС по плаванию', 'Тренер высшей категории', 'Спортивный нутрициолог'],
  },
  {
    id: 'trainer-3',
    firstName: 'Анна',
    lastName: 'Морозова',
    specialization: ['Аквааэробика', 'Реабилитация', 'Плавание для беременных'],
    experience: 6,
    rating: 4.8,
    reviewCount: 89,
    bio: 'Специалист по адаптивной физической культуре. Работаю с людьми любого возраста и уровня подготовки.',
    certifications: ['Инструктор групповых программ', 'Специалист ЛФК', 'Пренатальный фитнес-тренер'],
  },
  {
    id: 'trainer-4',
    firstName: 'Сергей',
    lastName: 'Кузнецов',
    specialization: ['Триатлон', 'Открытая вода', 'Выносливость'],
    experience: 10,
    rating: 4.9,
    reviewCount: 156,
    bio: 'Финишер Ironman. Тренирую спортсменов для участия в соревнованиях по плаванию и триатлону.',
    certifications: ['Тренер по триатлону', 'Мастер спорта', 'Спортивный психолог'],
  },
];

export const upcomingBookings: Booking[] = [
  {
    id: 'booking-1',
    clientId: 'user-1',
    trainerId: 'trainer-1',
    sessionType: 'personal',
    date: '2026-03-08',
    startTime: '10:00',
    endTime: '11:00',
    status: 'upcoming',
    price: 2500,
    paymentStatus: 'paid',
    notes: 'Работа над техникой кроля',
  },
  {
    id: 'booking-2',
    clientId: 'user-1',
    trainerId: 'trainer-3',
    sessionType: 'aqua-aerobics',
    date: '2026-03-10',
    startTime: '18:00',
    endTime: '19:00',
    status: 'upcoming',
    price: 800,
    paymentStatus: 'paid',
  },
  {
    id: 'booking-3',
    clientId: 'user-1',
    trainerId: 'trainer-1',
    sessionType: 'personal',
    date: '2026-03-15',
    startTime: '10:00',
    endTime: '11:00',
    status: 'upcoming',
    price: 2500,
    paymentStatus: 'pending',
  },
];

export const bookingHistory: Booking[] = [
  {
    id: 'booking-h1',
    clientId: 'user-1',
    trainerId: 'trainer-1',
    sessionType: 'personal',
    date: '2026-03-01',
    startTime: '10:00',
    endTime: '11:00',
    status: 'completed',
    price: 2500,
    paymentStatus: 'paid',
    notes: 'Первое занятие - оценка уровня',
  },
  {
    id: 'booking-h2',
    clientId: 'user-1',
    trainerId: 'trainer-3',
    sessionType: 'aqua-aerobics',
    date: '2026-02-26',
    startTime: '18:00',
    endTime: '19:00',
    status: 'completed',
    price: 800,
    paymentStatus: 'paid',
  },
  {
    id: 'booking-h3',
    clientId: 'user-1',
    trainerId: 'trainer-1',
    sessionType: 'personal',
    date: '2026-02-24',
    startTime: '10:00',
    endTime: '11:00',
    status: 'completed',
    price: 2500,
    paymentStatus: 'paid',
  },
  {
    id: 'booking-h4',
    clientId: 'user-1',
    trainerId: 'trainer-2',
    sessionType: 'personal',
    date: '2026-02-20',
    startTime: '14:00',
    endTime: '15:00',
    status: 'completed',
    price: 3000,
    paymentStatus: 'paid',
    notes: 'Работа над техникой баттерфляя',
  },
  {
    id: 'booking-h5',
    clientId: 'user-1',
    trainerId: 'trainer-3',
    sessionType: 'aqua-aerobics',
    date: '2026-02-19',
    startTime: '18:00',
    endTime: '19:00',
    status: 'completed',
    price: 800,
    paymentStatus: 'paid',
  },
];

export const userSubscriptions: Subscription[] = [
  {
    id: 'sub-1',
    clientId: 'user-1',
    type: 'monthly',
    sessionType: 'pool-access',
    startDate: '2026-03-01',
    endDate: '2026-03-31',
    sessionsRemaining: 18,
    totalSessions: 30,
    status: 'active',
    price: 5000,
  },
];

// Генерация временных слотов для записи
export const generateTimeSlots = (trainerId: string, date: string): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const hours = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
  
  hours.forEach((hour, index) => {
    const [h] = hour.split(':');
    const endHour = String(Number(h) + 1).padStart(2, '0');
    const endTime = `${endHour}:00`;
    
    // Случайная доступность для демонстрации
    const randomAvailable = Math.random() > 0.3;
    
    slots.push({
      id: `slot-${trainerId}-${date}-${index}`,
      trainerId,
      date,
      startTime: hour,
      endTime,
      available: randomAvailable,
    });
  });
  
  return slots;
};

export const sessionTypes = [
  {
    id: 'personal',
    name: 'Персональная тренировка',
    description: 'Индивидуальное занятие с тренером',
    duration: 60,
    price: 2500,
    icon: 'User',
  },
  {
    id: 'group',
    name: 'Групповое занятие',
    description: 'Тренировка в группе до 8 человек',
    duration: 60,
    price: 1200,
    icon: 'Users',
  },
  {
    id: 'aqua-aerobics',
    name: 'Аквааэробика',
    description: 'Фитнес-тренировка в воде',
    duration: 60,
    price: 800,
    icon: 'Waves',
  },
  {
    id: 'swimming-lesson',
    name: 'Урок плавания',
    description: 'Обучение технике плавания',
    duration: 45,
    price: 2000,
    icon: 'Fish',
  },
];
