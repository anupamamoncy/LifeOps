import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type Mood = 'Neutral' | 'Productive' | 'Energetic' | 'Exhausted' | 'Inspired';

export interface DailyLog {
  id: string;
  title: string;
  content: string;
  createdDate: Date;
  mood: Mood;
  tags: string[];
}

const MOOD_EMOJI: Record<Mood, string> = {
  Neutral: '😐',
  Productive: '💪',
  Energetic: '⚡',
  Exhausted: '😴',
  Inspired: '🌟',
};

@Injectable({ providedIn: 'root' })
export class DailyLogService {

  private logs: DailyLog[] = [
    {
      id: '1',
      title: 'Morning Reflection',
      content: 'Started the day with a solid 30-minute workout session. Feeling energized and ready to tackle coding challenges. Reviewed Clean Architecture principles.',
      createdDate: new Date(Date.now() - 5 * 3600000),
      mood: 'Productive',
      tags: ['Career', 'Mindset', 'Dev'],
    },
    {
      id: '2',
      title: 'Deep Work Block',
      content: 'Implemented CQRS pattern using MediatR in the LifeOps API. Really clicked today — handler separation is clean and testable.',
      createdDate: new Date(Date.now() - 2 * 3600000),
      mood: 'Inspired',
      tags: ['Code', 'Architecture', 'Angular'],
    },
    {
      id: '3',
      title: 'Evening Review',
      content: 'Reviewed 10 Angular interview questions. Focused on Signals, Change Detection and standalone components.',
      createdDate: new Date(Date.now() - 3600000),
      mood: 'Energetic',
      tags: ['Interview Prep', 'Angular'],
    },
  ];

  getAllLogs(): Observable<DailyLog[]> {
    return of([...this.logs].reverse());
  }

  getMoodEmoji(mood: Mood): string {
    return MOOD_EMOJI[mood] ?? '😐';
  }

  addLog(log: Omit<DailyLog, 'id' | 'createdDate'>): void {
    this.logs.push({
      ...log,
      id: Date.now().toString(),
      createdDate: new Date(),
    });
  }

  deleteLog(id: string): void {
    this.logs = this.logs.filter(l => l.id !== id);
  }
}
