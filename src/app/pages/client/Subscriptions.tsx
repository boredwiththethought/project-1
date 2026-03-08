import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { userSubscriptions } from '../../data/mockData';
import { 
  Check, 
  CreditCard, 
  Calendar, 
  TrendingUp,
  Zap,
  Star,
  Shield
} from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { ru } from 'date-fns/locale';
import { toast } from 'sonner';

export default function Subscriptions() {
  const activeSubscription = userSubscriptions.find(sub => sub.status === 'active');

  const subscriptionPlans = [
    {
      id: 'basic',
      name: 'Базовый',
      price: 5000,
      period: 'месяц',
      description: 'Идеально для начинающих',
      icon: Shield,
      features: [
        '30 посещений в месяц',
        'Доступ к бассейну',
        'Раздевалка и душевые',
        'Базовый инвентарь',
      ],
      color: 'blue',
    },
    {
      id: 'premium',
      name: 'Премиум',
      price: 12000,
      period: 'месяц',
      description: 'Для активных пловцов',
      icon: Star,
      popular: true,
      features: [
        'Безлимитный доступ к бассейну',
        '4 групповых занятия в месяц',
        'Скидка 10% на персональные тренировки',
        'Доступ к сауне',
        'Бесплатные полотенца',
        'Приоритетное бронирование',
      ],
      color: 'purple',
    },
    {
      id: 'vip',
      name: 'VIP',
      price: 25000,
      period: 'месяц',
      description: 'Максимум возможностей',
      icon: Zap,
      features: [
        'Безлимитный доступ к бассейну',
        '8 персональных тренировок',
        'Безлимитные групповые занятия',
        'Индивидуальный план тренировок',
        'Консультация нутрициолога',
        'Доступ к VIP-зоне',
        'Массаж 1 раз в месяц',
        'Бесплатная парковка',
      ],
      color: 'orange',
    },
  ];

  const handlePurchase = (planId: string) => {
    toast.success('Переход к оплате абонемента... (демо)');
  };

  const handleRenew = () => {
    toast.success('Автопродление активировано');
  };

  const handleCancel = () => {
    toast.success('Абонемент будет отменен в конце периода');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Абонементы</h1>
        <p className="text-gray-600">Управление вашими абонементами и подписками</p>
      </div>

      {/* Active Subscription */}
      {activeSubscription && (
        <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-50">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle>Текущий абонемент</CardTitle>
                  <Badge className="bg-green-600">Активен</Badge>
                </div>
                <CardDescription>
                  Действителен до {format(new Date(activeSubscription.endDate), 'd MMMM yyyy', { locale: ru })}
                </CardDescription>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Осталось дней</p>
                <p className="text-2xl font-bold text-blue-600">
                  {differenceInDays(new Date(activeSubscription.endDate), new Date())}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Использовано посещений</span>
                <span className="text-sm font-medium">
                  {(activeSubscription.totalSessions || 0) - (activeSubscription.sessionsRemaining || 0)} / {activeSubscription.totalSessions}
                </span>
              </div>
              <Progress 
                value={((activeSubscription.totalSessions || 0) - (activeSubscription.sessionsRemaining || 0)) / (activeSubscription.totalSessions || 1) * 100} 
                className="h-2"
              />
            </div>

            <div className="flex items-center gap-4 pt-4 border-t">
              <Button onClick={handleRenew}>
                <TrendingUp className="size-4 mr-2" />
                Продлить
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                Отменить автопродление
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Available Plans */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Доступные тарифы</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {subscriptionPlans.map((plan) => {
            const Icon = plan.icon;
            const isPopular = plan.popular;
            
            return (
              <Card 
                key={plan.id}
                className={`relative ${
                  isPopular ? 'border-2 border-purple-400 shadow-lg' : ''
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-purple-600 text-white px-4 py-1">
                      Популярный
                    </Badge>
                  </div>
                )}
                <CardHeader>
                  <div className={`bg-${plan.color}-100 size-12 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className={`size-6 text-${plan.color}-600`} />
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="pt-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold">{plan.price.toLocaleString('ru-RU')}</span>
                      <span className="text-gray-600">₽</span>
                    </div>
                    <p className="text-sm text-gray-600">за {plan.period}</p>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={isPopular ? 'default' : 'outline'}
                    onClick={() => handlePurchase(plan.id)}
                  >
                    <CreditCard className="size-4 mr-2" />
                    Приобрести
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Additional Info */}
      <Card>
        <CardHeader>
          <CardTitle>Преимущества абонемента</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex gap-4">
              <div className="bg-blue-100 p-3 rounded-lg size-fit">
                <Calendar className="size-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Гибкое расписание</h4>
                <p className="text-sm text-gray-600">
                  Посещайте бассейн в удобное для вас время
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-green-100 p-3 rounded-lg size-fit">
                <TrendingUp className="size-6 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Экономия до 30%</h4>
                <p className="text-sm text-gray-600">
                  Абонемент выгоднее разовых посещений
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-purple-100 p-3 rounded-lg size-fit">
                <Shield className="size-6 text-purple-600" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Заморозка</h4>
                <p className="text-sm text-gray-600">
                  Возможность заморозить абонемент при необходимости
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle>Часто задаваемые вопросы</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Можно ли вернуть деньги за абонемент?</h4>
            <p className="text-sm text-gray-600">
              Да, вы можете вернуть средства в течение 14 дней с момента покупки, если не воспользовались ни одним посещением.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Что будет с неиспользованными посещениями?</h4>
            <p className="text-sm text-gray-600">
              Неиспользованные посещения сгорают в конце периода действия абонемента. Рекомендуем активировать автопродление.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Можно ли заморозить абонемент?</h4>
            <p className="text-sm text-gray-600">
              Да, вы можете заморозить абонемент на срок до 14 дней в месяц. Для этого обратитесь к администратору.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}