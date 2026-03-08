import { Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { BookingCard } from '../../components/BookingCard';
import { 
  Calendar, 
  TrendingUp, 
  Award, 
  Clock,
  Plus,
  Activity
} from 'lucide-react';
import { currentUser, upcomingBookings, userSubscriptions } from '../../data/mockData';
import { useState } from 'react';

export default function Dashboard() {
  const [bookings, setBookings] = useState(upcomingBookings);
  const activeSubscription = userSubscriptions.find(sub => sub.status === 'active');

  const handleCancelBooking = (id: string) => {
    setBookings(bookings.filter(b => b.id !== id));
  };

  const stats = [
    {
      title: 'Предстоящих тренировок',
      value: bookings.length,
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Часов в этом месяце',
      value: 12,
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Дней посещений',
      value: 24,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Достижений',
      value: 8,
      icon: Award,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold mb-2">
          Добро пожаловать, {currentUser.firstName}!
        </h1>
        <p className="text-gray-600">
          Вот обзор ваших тренировок и активности
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <Icon className={`size-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Active Subscription */}
      {activeSubscription && (
        <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-50">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>Активный абонемент</CardTitle>
                <CardDescription className="mt-1">
                  Доступ к бассейну до {new Date(activeSubscription.endDate).toLocaleDateString('ru-RU')}
                </CardDescription>
              </div>
              <Link to="/client/subscriptions">
                <Button variant="outline" size="sm">
                  Подробнее
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-8">
              <div>
                <p className="text-sm text-gray-600 mb-1">Осталось посещений</p>
                <p className="text-2xl font-bold">
                  {activeSubscription.sessionsRemaining} из {activeSubscription.totalSessions}
                </p>
              </div>
              <div className="flex-1">
                <div className="bg-white rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all"
                    style={{
                      width: `${((activeSubscription.sessionsRemaining || 0) / (activeSubscription.totalSessions || 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-dashed border-2 hover:border-blue-400 transition-colors cursor-pointer">
          <Link to="/client/booking">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-4 rounded-lg">
                  <Plus className="size-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Записаться на тренировку</h3>
                  <p className="text-sm text-gray-600">
                    Выберите тренера, время и тип занятия
                  </p>
                </div>
              </div>
            </CardContent>
          </Link>
        </Card>

        <Card className="border-dashed border-2 hover:border-green-400 transition-colors cursor-pointer">
          <Link to="/client/history">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-4 rounded-lg">
                  <Activity className="size-8 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Моя активность</h3>
                  <p className="text-sm text-gray-600">
                    Посмотреть статистику и историю тренировок
                  </p>
                </div>
              </div>
            </CardContent>
          </Link>
        </Card>
      </div>

      {/* Upcoming Bookings */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Предстоящие тренировки</h2>
          <Link to="/client/booking">
            <Button>
              <Plus className="size-4 mr-2" />
              Новая запись
            </Button>
          </Link>
        </div>

        {bookings.length > 0 ? (
          <div className="grid gap-4">
            {bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={handleCancelBooking}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Calendar className="size-16 mx-auto mb-4 text-gray-400" />
              <h3 className="font-semibold text-lg mb-2">Нет предстоящих тренировок</h3>
              <p className="text-gray-600 mb-4">
                Запишитесь на тренировку, чтобы начать заниматься
              </p>
              <Link to="/client/booking">
                <Button>Записаться на тренировку</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
