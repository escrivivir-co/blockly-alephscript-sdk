import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppView = 'project-list' | 'blockly-editor';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private currentViewSubject = new BehaviorSubject<AppView>('project-list');
  public currentView$ = this.currentViewSubject.asObservable();

  navigateToProjectList(): void {
    this.currentViewSubject.next('project-list');
  }

  navigateToEditor(): void {
    this.currentViewSubject.next('blockly-editor');
  }

  getCurrentView(): AppView {
    return this.currentViewSubject.value;
  }
}
