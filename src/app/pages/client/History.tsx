import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { BookingCard } from '../../components/BookingCard';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  bookingHistory, 
  upcomingBookings,
  Booking 
} from '../../data/mockData';
import { 
  TrendingUp, 
  Clock, 
  Target, 
  Award,
  Download,
  Calendar as CalendarIcon
} from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { ru } from 'date-fns/locale';

export default function History() {
  const [allBookings] = useState<Booking[]>([...upcomingBookings, ...bookingHistory]);
  
  const completedBookings = allBookings.filter(b => b.status === 'completed');
  const totalHours = completedBookings.length * 1; // Assuming 1 hour per booking
  const totalSpent = completedBookings.reduce((sum, b) => sum + b.price, 0);
  
  // Calculate streak (days training in a row)
  const sortedDates = completedBookings
    .map(b => new Date(b.date))
    .sort((a, b) => b.getTime() - a.getTime());
  
  let currentStreak = 0;
  if (sortedDates.length > 0) {
    currentStreak = 1;
    for (let i = 0; i < sortedDates.length - 1; i++) {
      const diff = differenceInDays(sortedDates[i], sortedDates[i + 1]);
      if (diff === 1) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  const stats = [
    {
      title: 'Всего тренировок',
      value: completedBookings.length,
      icon: Target,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Часов тренировок',
      value: totalHours,
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Дней подряд',
      value: currentStreak,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Потрачено',
      value: `${totalSpent.toLocaleString('ru-RU')} ₽`,
      icon: Award,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  const groupBookingsByMonth = (bookings: Booking[]) => {
    const grouped: { [key: string]: Booking[] } = {};
    
    bookings.forEach(booking => {
      const monthKey = format(new Date(booking.date), 'MMMM yyyy', { locale: ru });
      if (!grouped[monthKey]) {
        grouped[monthKey] = [];
      }
      grouped[monthKey].push(booking);
    });
    
    return grouped;
  };

  const groupedHistory = groupBookingsByMonth(completedBookings);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">История тренировок</h1>
        <p className="text-gray-600">Отслеживайте свой прогресс и статистику</p>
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

      {/* Progress Card */}
      <Card className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Достижения</h3>
              <p className="opacity-90">Вы на правильном пути! Продолжайте тренировки.</p>
              <div className="flex gap-4 mt-4">
                <div className="flex items-center gap-2">
                  <div className="size-12 bg-white/20 rounded-lg flex items-center justify-center">
                    🏊‍♂️
                  </div>
                  <div>
                    <p className="text-sm opacity-90">Новичок</p>
                    <p className="font-semibold">5+ тренировок</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-50">
                  <div className="size-12 bg-white/20 rounded-lg flex items-center justify-center">
                    🏅
                  </div>
                  <div>
                    <p className="text-sm opacity-90">Энтузиаст</p>
                    <p className="font-semibold">20+ тренировок</p>
                  </div>
                </div>
              </div>
            </div>
            <Button variant="secondary">
              <Download className="size-4 mr-2" />
              Скачать отчет
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Booking History */}
      <Tabs defaultValue="all" className="w-full">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="all">Все ({allBookings.length})</TabsTrigger>
            <TabsTrigger value="completed">Завершенные ({completedBookings.length})</TabsTrigger>
            <TabsTrigger value="upcoming">Предстоящие ({upcomingBookings.length})</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="all" className="space-y-6">
          {Object.entries(groupedHistory).length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <CalendarIcon className="size-16 mx-auto mb-4 text-gray-400" />
                <h3 className="font-semibold text-lg mb-2">Нет истории тренировок</h3>
                <p className="text-gray-600">Ваши завершенные тренировки появятся здесь</p>
              </CardContent>
            </Card>
          ) : (
            Object.entries(groupedHistory).map(([month, bookings]) => (
              <div key={month}>
                <h3 className="text-lg font-semibold mb-3 capitalize">{month}</h3>
                <div className="grid gap-4">
                  {bookings.map(booking => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))}
                </div>
              </div>
            ))
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          {completedBookings.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <CalendarIcon className="size-16 mx-auto mb-4 text-gray-400" />
                <h3 className="font-semibold text-lg mb-2">Нет завершенных тренировок</h3>
                <p className="text-gray-600">Ваши завершенные тренировки появятся здесь</p>
              </CardContent>
            </Card>
          ) : (
            Object.entries(groupedHistory).map(([month, bookings]) => (
              <div key={month}>
                <h3 className="text-lg font-semibold mb-3 capitalize">{month}</h3>
                <div className="grid gap-4">
                  {bookings.map(booking => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))}
                </div>
              </div>
            ))
          )}
        </TabsContent>

        <TabsContent value="upcoming">
          <div className="grid gap-4">
            {upcomingBookings.map(booking => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}