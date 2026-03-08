import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Waves, Users, Trophy, Clock, Star, Calendar } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Waves className="size-8 text-blue-600" />
            <span className="text-xl font-semibold">AquaSport Club</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#services" className="text-gray-700 hover:text-blue-600 transition">Услуги</a>
            <a href="#trainers" className="text-gray-700 hover:text-blue-600 transition">Тренеры</a>
            <a href="#prices" className="text-gray-700 hover:text-blue-600 transition">Цены</a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition">О нас</a>
          </nav>
          <Link to="/login">
            <Button>Войти</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Профессиональные тренировки по плаванию
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Современный бассейн с опытными тренерами. Индивидуальные и групповые занятия для детей и взрослых.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/login">
                <Button size="lg" className="w-full sm:w-auto">
                  <Calendar className="size-5 mr-2" />
                  Записаться на тренировку
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Бесплатное пробное занятие
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-8">
              <div>
                <div className="flex items-center gap-1 text-yellow-500 mb-1">
                  <Star className="size-5 fill-current" />
                  <Star className="size-5 fill-current" />
                  <Star className="size-5 fill-current" />
                  <Star className="size-5 fill-current" />
                  <Star className="size-5 fill-current" />
                </div>
                <p className="text-sm text-gray-600">4.9 из 5 (580+ отзывов)</p>
              </div>
              <div className="h-12 w-px bg-gray-300" />
              <div>
                <p className="text-2xl font-bold text-blue-600">2500+</p>
                <p className="text-sm text-gray-600">Довольных клиентов</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1527534079274-21dc9147f3d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2ltbWluZyUyMHBvb2wlMjBtb2Rlcm4lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzI4MzE2NDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Современный бассейн"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Clock className="size-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Работаем</p>
                  <p className="font-semibold">7:00 - 22:00 ежедневно</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Наши услуги</h2>
            <p className="text-gray-600 text-lg">Выберите подходящий формат тренировок</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-blue-100 size-12 rounded-lg flex items-center justify-center mb-4">
                  <Users className="size-6 text-blue-600" />
                </div>
                <CardTitle>Персональные тренировки</CardTitle>
                <CardDescription>Индивидуальная работа с тренером</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-blue-600 mb-2">от 2500 ₽</p>
                <p className="text-sm text-gray-600">за 1 час занятия</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-green-100 size-12 rounded-lg flex items-center justify-center mb-4">
                  <Users className="size-6 text-green-600" />
                </div>
                <CardTitle>Групповые занятия</CardTitle>
                <CardDescription>Тренировки в мини-группах</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-green-600 mb-2">от 1200 ₽</p>
                <p className="text-sm text-gray-600">за 1 час занятия</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-purple-100 size-12 rounded-lg flex items-center justify-center mb-4">
                  <Waves className="size-6 text-purple-600" />
                </div>
                <CardTitle>Аквааэробика</CardTitle>
                <CardDescription>Фитнес-тренировки в воде</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-purple-600 mb-2">от 800 ₽</p>
                <p className="text-sm text-gray-600">за 1 час занятия</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-orange-100 size-12 rounded-lg flex items-center justify-center mb-4">
                  <Trophy className="size-6 text-orange-600" />
                </div>
                <CardTitle>Спортивное плавание</CardTitle>
                <CardDescription>Подготовка к соревнованиям</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-orange-600 mb-2">от 3000 ₽</p>
                <p className="text-sm text-gray-600">за 1 час занятия</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Почему выбирают нас</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 size-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="size-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Опытные тренеры</h3>
              <p className="text-gray-600">Все наши тренеры имеют профильное образование и опыт работы от 5 лет</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 size-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Waves className="size-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Современное оборудование</h3>
              <p className="text-gray-600">25-метровый бассейн с системой очистки воды и комфортной температурой</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 size-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="size-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Удобная запись онлайн</h3>
              <p className="text-gray-600">Записывайтесь на тренировки в любое время через личный кабинет</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Начните тренироваться сегодня</h2>
          <p className="text-xl mb-8 opacity-90">Первое пробное занятие — бесплатно</p>
          <Link to="/login">
            <Button size="lg" variant="secondary">
              Записаться на пробное занятие
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Waves className="size-6 text-blue-400" />
                <span className="font-semibold text-white">AquaSport Club</span>
              </div>
              <p className="text-sm">Профессиональный бассейн для всей семьи</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Навигация</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="hover:text-white">Услуги</a></li>
                <li><a href="#trainers" className="hover:text-white">Тренеры</a></li>
                <li><a href="#prices" className="hover:text-white">Цены</a></li>
                <li><a href="#about" className="hover:text-white">О нас</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Контакты</h4>
              <ul className="space-y-2 text-sm">
                <li>г. Москва, ул. Спортивная, 15</li>
                <li>+7 (495) 123-45-67</li>
                <li>info@aquasport.ru</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Режим работы</h4>
              <ul className="space-y-2 text-sm">
                <li>Пн-Вс: 7:00 - 22:00</li>
                <li>Без выходных</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
            <p>&copy; 2026 AquaSport Club. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
