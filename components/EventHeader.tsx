'use client';

import { Event } from '@/lib/types';
import { Calendar, MapPin, CloudSun } from 'lucide-react';

interface EventHeaderProps {
  event: Event;
}

export function EventHeader({ event }: EventHeaderProps) {
  return (
    <div className="glass-card p-4 rounded-lg mb-6 border-l-4 border-primary">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
              ACTIVE EVENT
            </span>
          </div>
          <h2 className="text-lg font-bold text-fg">{event.name}</h2>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">$320</div>
          <div className="text-xs text-muted">Today's Sales</div>
        </div>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-muted">
          <MapPin className="w-4 h-4" />
          <span>{event.venueName}</span>
        </div>
        <div className="flex items-center gap-2 text-muted">
          <Calendar className="w-4 h-4" />
          <span>{event.startTime} - {event.endTime}</span>
        </div>
        {event.weatherCondition && (
          <div className="flex items-center gap-2 text-muted">
            <CloudSun className="w-4 h-4" />
            <span>{event.weatherCondition}</span>
          </div>
        )}
      </div>
    </div>
  );
}
