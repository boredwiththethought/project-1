import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { Calendar } from '../../components/ui/calendar';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { TrainerCard } from '../../components/TrainerCard';
import { 
  trainers, 
  sessionTypes, 
  Trainer, 
  generateTimeSlots,
  TimeSlot 
} from '../../data/mockData';
import { ChevronRight, ChevronLeft, Check, CreditCard } from 'lucide-react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { toast } from 'sonner';

type Step = 'type' | 'trainer' | 'datetime' | 'confirm';

export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('type');
  const [selectedType, setSelectedType] = useState('');
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<TimeSlot | null>(null);
  const [notes, setNotes] = useState('');
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTime(null);
    if (date && selectedTrainer) {
      const slots = generateTimeSlots(selectedTrainer.id, format(date, 'yyyy-MM-dd'));
      setTimeSlots(slots);
    }
  };

  const handleNext = () => {
    if (step === 'type' && selectedType) {
      setStep('trainer');
    } else if (step === 'trainer' && selectedTrainer) {
      setStep('datetime');
      if (selectedDate) {
        const slots = generateTimeSlots(selectedTrainer.id, format(selectedDate, 'yyyy-MM-dd'));
        setTimeSlots(slots);
      }
    } else if (step === 'datetime' && selectedDate && selectedTime) {
      setStep('confirm');
    }
  };

  const handleBack = () => {
    if (step === 'trainer') setStep('type');
    else if (step === 'datetime') setStep('trainer');
    else if (step === 'confirm') setStep('datetime');
  };

  const handleConfirm = () => {
    toast.success('Запись успешно создана! Переход к оплате...');
    setTimeout(() => {
      navigate('/client');
    }, 1500);
  };

  const selectedSessionType = sessionTypes.find(t => t.id === selectedType);

  const canProceed = () => {
    if (step === 'type') return !!selectedType;
    if (step === 'trainer') return !!selectedTrainer;
    if (step === 'datetime') return !!selectedDate && !!selectedTime;
    return false;
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          {[
            { id: 'type', name: 'Тип занятия' },
            { id: 'trainer', name: 'Тренер' },
            { id: 'datetime', name: 'Дата и время' },
            { id: 'confirm', name: 'Подтверждение' },
          ].map((s, index, arr) => {
            const isActive = s.id === step;
            const isCompleted = 
              (step === 'trainer' && s.id === 'type') ||
              (step === 'datetime' && (s.id === 'type' || s.id === 'trainer')) ||
              (step === 'confirm' && s.id !== 'confirm');

            return (
              <div key={s.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`size-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : isCompleted
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {isCompleted ? <Check className="size-5" /> : index + 1}
                  </div>
                  <p className={`text-sm mt-2 font-medium ${isActive ? 'text-blue-600' : 'text-gray-600'}`}>
                    {s.name}
                  </p>
                </div>
                {index < arr.length - 1 && (
                  <div className={`h-1 flex-1 mx-2 rounded ${isCompleted ? 'bg-green-600' : 'bg-gray-200'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 1: Type Selection */}
      {step === 'type' && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Выберите тип занятия</h2>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl">
            {sessionTypes.map((type) => (
              <Card
                key={type.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedType === type.id ? 'ring-2 ring-blue-600 shadow-lg' : ''
                }`}
                onClick={() => setSelectedType(type.id)}
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {type.name}
                    <Badge variant="secondary">{type.price} ₽</Badge>
                  </CardTitle>
                  <CardDescription>{type.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">Длительность: {type.duration} минут</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Trainer Selection */}
      {step === 'trainer' && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Выберите тренера</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainers.map((trainer) => (
              <TrainerCard
                key={trainer.id}
                trainer={trainer}
                onSelect={setSelectedTrainer}
                selected={selectedTrainer?.id === trainer.id}
              />
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Date & Time Selection */}
      {step === 'datetime' && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Выберите дату и время</h2>
          <div className="grid lg:grid-cols-2 gap-6 max-w-5xl">
            <Card>
              <CardHeader>
                <CardTitle>Выберите дату</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleDateSelect}
                  locale={ru}
                  disabled={(date) => date < new Date()}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  Выберите время
                  {selectedDate && (
                    <span className="text-sm font-normal text-gray-500 ml-2">
                      ({format(selectedDate, 'd MMMM yyyy', { locale: ru })})
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!selectedDate ? (
                  <p className="text-center text-gray-500 py-8">Сначала выберите дату</p>
                ) : (
                  <div className="grid grid-cols-3 gap-2 max-h-96 overflow-y-auto">
                    {timeSlots.map((slot) => (
                      <Button
                        key={slot.id}
                        variant={selectedTime?.id === slot.id ? 'default' : 'outline'}
                        size="sm"
                        disabled={!slot.available}
                        onClick={() => setSelectedTime(slot)}
                        className="w-full"
                      >
                        {slot.startTime}
                      </Button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Step 4: Confirmation */}
      {step === 'confirm' && selectedSessionType && selectedTrainer && selectedDate && selectedTime && (
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Подтверждение записи</h2>
          <Card>
            <CardHeader>
              <CardTitle>Детали записи</CardTitle>
              <CardDescription>Проверьте информацию перед подтверждением</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">Тип занятия</Label>
                  <p className="font-medium">{selectedSessionType.name}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Стоимость</Label>
                  <p className="font-medium text-lg text-blue-600">{selectedSessionType.price} ₽</p>
                </div>
                <div>
                  <Label className="text-gray-600">Тренер</Label>
                  <p className="font-medium">
                    {selectedTrainer.firstName} {selectedTrainer.lastName}
                  </p>
                </div>
                <div>
                  <Label className="text-gray-600">Дата</Label>
                  <p className="font-medium">
                    {format(selectedDate, 'd MMMM yyyy', { locale: ru })}
                  </p>
                </div>
                <div>
                  <Label className="text-gray-600">Время</Label>
                  <p className="font-medium">
                    {selectedTime.startTime} - {selectedTime.endTime}
                  </p>
                </div>
                <div>
                  <Label className="text-gray-600">Длительность</Label>
                  <p className="font-medium">{selectedSessionType.duration} минут</p>
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Примечания (необязательно)</Label>
                <Textarea
                  id="notes"
                  placeholder="Укажите цели тренировки, особые пожелания или ограничения..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-2"
                  rows={4}
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <CreditCard className="size-5" />
                  Способ оплаты
                </h4>
                <RadioGroup defaultValue="online">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="online" id="online" />
                    <Label htmlFor="online" className="cursor-pointer">
                      Оплата онлайн (банковская карта)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="onsite" id="onsite" />
                    <Label htmlFor="onsite" className="cursor-pointer">
                      Оплата на месте
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Правила отмены:</strong> Вы можете отменить тренировку бесплатно за 24 часа до начала. 
                  При отмене менее чем за 24 часа возврат составит 50% от стоимости.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8 max-w-2xl mx-auto">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={step === 'type'}
        >
          <ChevronLeft className="size-4 mr-2" />
          Назад
        </Button>
        {step !== 'confirm' ? (
          <Button onClick={handleNext} disabled={!canProceed()}>
            Далее
            <ChevronRight className="size-4 ml-2" />
          </Button>
        ) : (
          <Button onClick={handleConfirm} size="lg" className="px-8">
            <Check className="size-5 mr-2" />
            Подтвердить и оплатить
          </Button>
        )}
      </div>
    </div>
  );
}