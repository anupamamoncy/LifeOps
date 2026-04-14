import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DailyLogService, DailyLog, Mood } from '../services/daily-log';
import { HabitService, Habit } from '../services/habit';
import { SuggestionService, Suggestion } from '../services/suggestion';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {
  private logService = inject(DailyLogService);
  private habitService = inject(HabitService);
  private suggestionService = inject(SuggestionService);

  logs: DailyLog[] = [];
  habits: Habit[] = [];
  suggestions: Suggestion[] = [];
  
  // New Log form
  newLogTitle = '';
  newLogContent = '';
  selectedMood: Mood = 'Productive';
  moods: Mood[] = ['Inspired', 'Productive', 'Energetic', 'Neutral', 'Exhausted'];

  showToast = false;
  toastMessage = '';

  ngOnInit() {
    this.refreshData();
  }

  refreshData() {
    this.logService.getAllLogs().subscribe(logs => this.logs = logs);
    this.habitService.getHabits().subscribe(habits => this.habits = habits);
    this.suggestionService.getSuggestions().subscribe(s => this.suggestions = s);
  }

  getMoodEmoji(mood: Mood) {
    return this.logService.getMoodEmoji(mood);
  }

  addLog() {
    if (!this.newLogTitle || !this.newLogContent) return;

    this.logService.addLog({
      title: this.newLogTitle,
      content: this.newLogContent,
      mood: this.selectedMood,
      tags: ['Manual Entry']
    });

    this.newLogTitle = '';
    this.newLogContent = '';
    this.triggerToast('New log synchronized successfully!');
    this.refreshData();
  }

  toggleHabit(id: string) {
    this.habitService.toggleHabit(id);
    this.refreshData();
  }

  deleteLog(id: string) {
    this.logService.deleteLog(id);
    this.refreshData();
  }

  triggerToast(msg: string) {
    this.toastMessage = msg;
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
  }

  getCompletionPercent(habit: Habit): number {
    return Math.round((habit.completed / habit.target) * 100);
  }
}
