import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Star, Award, Clock } from 'lucide-react';
import { Trainer } from '../data/mockData';

interface TrainerCardProps {
  trainer: Trainer;
  onSelect: (trainer: Trainer) => void;
  selected?: boolean;
}

export function TrainerCard({ trainer, onSelect, selected }: TrainerCardProps) {
  return (
    <Card 
      className={`cursor-pointer transition-all hover:shadow-lg ${
        selected ? 'ring-2 ring-blue-600 shadow-lg' : ''
      }`}
      onClick={() => onSelect(trainer)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start gap-4">
          <Avatar className="size-16 border-2 border-blue-100">
            <AvatarFallback className="bg-blue-600 text-white text-xl">
              {trainer.firstName[0]}{trainer.lastName[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">
              {trainer.firstName} {trainer.lastName}
            </h3>
            <div className="flex items-center gap-1 mt-1">
              <Star className="size-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{trainer.rating}</span>
              <span className="text-sm text-gray-500">({trainer.reviewCount} отзывов)</span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
              <Clock className="size-4" />
              <span>Опыт: {trainer.experience} лет</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-gray-700">{trainer.bio}</p>
        
        <div>
          <p className="text-sm font-medium mb-2">Специализация:</p>
          <div className="flex flex-wrap gap-2">
            {trainer.specialization.map((spec, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {spec}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2 flex items-center gap-1">
            <Award className="size-4" />
            Сертификаты:
          </p>
          <ul className="space-y-1">
            {trainer.certifications.map((cert, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button 
          className="w-full" 
          variant={selected ? 'default' : 'outline'}
        >
          {selected ? 'Выбрано' : 'Выбрать тренера'}
        </Button>
      </CardContent>
    </Card>
  );
}
