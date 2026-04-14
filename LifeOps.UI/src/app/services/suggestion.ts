import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Suggestion {
  id: string;
  type: 'Insight' | 'Action' | 'Reminder';
  message: string;
  category: string;
  icon: string;
}

@Injectable({ providedIn: 'root' })
export class SuggestionService {
  private suggestions: Suggestion[] = [
    {
      id: '1',
      type: 'Action',
      message: 'Based on your recent logs, you are most productive between 10 AM and 12 PM. Consider scheduling deep work then.',
      category: 'Productivity',
      icon: 'trending_up'
    },
    {
      id: '2',
      type: 'Reminder',
      message: 'You have managed 3 days of exercise this week. 2 more to hit your goal! Keep it up!',
      category: 'Health',
      icon: 'fitness_center'
    },
    {
      id: '3',
      type: 'Insight',
      message: 'You tend to mention "Clean Architecture" frequently in your high-mood logs. It seems you enjoy architectural design.',
      category: 'Career',
      icon: 'psychology'
    }
  ];

  getSuggestions(): Observable<Suggestion[]> {
    return of([...this.suggestions]);
  }
}
