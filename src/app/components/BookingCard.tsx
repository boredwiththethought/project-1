import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, Clock, User, MapPin, CreditCard, X } from 'lucide-react';
import { Booking, trainers } from '../data/mockData';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { toast } from 'sonner';

interface BookingCardProps {
  booking: Booking;
  onCancel?: (id: string) => void;
}

const sessionTypeNames: Record<string, string> = {
  personal: 'Персональная тренировка',
  group: 'Групповое занятие',
  'aqua-aerobics': 'Аквааэробика',
  'swimming-lesson': 'Урок плавания',
};

const statusNames: Record<string, string> = {
  upcoming: 'Предстоящая',
  completed: 'Завершена',
  cancelled: 'Отменена',
};

const statusColors: Record<string, string> = {
  upcoming: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-gray-100 text-gray-700',
};

const paymentStatusNames: Record<string, string> = {
  paid: 'Оплачено',
  pending: 'Ожидает оплаты',
  refunded: 'Возврат средств',
};

const paymentStatusColors: Record<string, string> = {
  paid: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  refunded: 'bg-gray-100 text-gray-700',
};

export function BookingCard({ booking, onCancel }: BookingCardProps) {
  const trainer = trainers.find((t) => t.id === booking.trainerId);
  
  const handleCancel = () => {
    if (onCancel) {
      onCancel(booking.id);
      toast.success('Запись успешно отменена. Средства будут возвращены в течение 3-5 дней.');
    }
  };

  const handlePay = () => {
    toast.success('Переход к оплате... (демо)');
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg mb-1">
              {sessionTypeNames[booking.sessionType]}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <User className="size-4" />
              <span>
                {trainer?.firstName} {trainer?.lastName}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge className={statusColors[booking.status]}>
              {statusNames[booking.status]}
            </Badge>
            <Badge className={paymentStatusColors[booking.paymentStatus]}>
              {paymentStatusNames[booking.paymentStatus]}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-gray-700">
            <Calendar className="size-4" />
            <span>{format(new Date(booking.date), 'd MMMM yyyy', { locale: ru })}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Clock className="size-4" />
            <span>
              {booking.startTime} - {booking.endTime}
            </span>
          </div>
        </div>

        {booking.notes && (
          <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
            {booking.notes}
          </p>
        )}

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-2">
            <CreditCard className="size-4 text-gray-500" />
            <span className="font-semibold text-lg">{booking.price} ₽</span>
          </div>
          
          {booking.status === 'upcoming' && (
            <div className="flex gap-2">
              {booking.paymentStatus === 'pending' && (
                <Button size="sm" onClick={handlePay}>
                  Оплатить
                </Button>
              )}
              {onCancel && (
                <Button size="sm" variant="outline" onClick={handleCancel}>
                  <X className="size-4 mr-1" />
                  Отменить
                </Button>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}