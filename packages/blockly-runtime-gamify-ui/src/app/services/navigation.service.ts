import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type AppView = 'runtime' | 'monitor' | 'settings';

export interface NavigationState {
  currentView: AppView;
  isExecuting: boolean;
  canNavigate: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private currentView$ = new BehaviorSubject<AppView>('runtime');
  private navigationState$ = new BehaviorSubject<NavigationState>({
    currentView: 'runtime',
    isExecuting: false,
    canNavigate: true
  });

  constructor() {}

  getCurrentView(): Observable<AppView> {
    return this.currentView$.asObservable();
  }

  getNavigationState(): Observable<NavigationState> {
    return this.navigationState$.asObservable();
  }

  navigateToView(view: AppView): void {
    const currentState = this.navigationState$.value;
    
    if (!currentState.canNavigate) {
      console.warn('Navigation blocked - execution in progress');
      return;
    }

    this.currentView$.next(view);
    this.updateNavigationState({ currentView: view });
  }

  setExecutionState(isExecuting: boolean): void {
    this.updateNavigationState({ 
      isExecuting,
      canNavigate: !isExecuting 
    });
  }

  private updateNavigationState(updates: Partial<NavigationState>): void {
    const currentState = this.navigationState$.value;
    const newState = { ...currentState, ...updates };
    this.navigationState$.next(newState);
  }

  canNavigateAway(): boolean {
    return this.navigationState$.value.canNavigate;
  }
}
