import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  target: number; // sessions per week
  completed: number; // sessions this week
  lastUpdated: Date;
}

@Injectable({ providedIn: 'root' })
export class HabitService {
  private habits: Habit[] = [
    { id: '1', name: 'Morning Exercise', emoji: '🏃', target: 5, completed: 3, lastUpdated: new Date() },
    { id: '2', name: 'Code Review', emoji: '💻', target: 7, completed: 6, lastUpdated: new Date() },
    { id: '3', name: 'Mindfulness', emoji: '🧘', target: 3, completed: 1, lastUpdated: new Date() },
    { id: '4', name: 'Deep Work', emoji: '📚', target: 5, completed: 4, lastUpdated: new Date() },
  ];

  getHabits(): Observable<Habit[]> {
    return of([...this.habits]);
  }

  toggleHabit(id: string): void {
    const habit = this.habits.find(h => h.id === id);
    if (habit) {
      if (habit.completed < habit.target) {
        habit.completed++;
      } else {
        habit.completed = 0;
      }
      habit.lastUpdated = new Date();
    }
  }
}
