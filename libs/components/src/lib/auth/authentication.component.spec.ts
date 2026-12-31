import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthService } from '@auth0/auth0-angular';
import { ReplaySubject } from 'rxjs';
import { AuthenticationComponent } from './authentication.component';

describe('AuthenticationComponent', () => {
  let fixture: ComponentFixture<AuthenticationComponent>;
  let isAuthenticated$: ReplaySubject<boolean>;
  let loginWithRedirect: jest.Mock;

  const text = () => fixture.nativeElement.textContent.trim();

  beforeEach(async () => {
    isAuthenticated$ = new ReplaySubject<boolean>(1);
    loginWithRedirect = jest.fn();
    TestBed.configureTestingModule({
      imports: [AuthenticationComponent],
      providers: [
        provideZonelessChangeDetection(),
        { provide: AuthService, useValue: { isAuthenticated$, loginWithRedirect } },
      ],
    });
    fixture = TestBed.createComponent(AuthenticationComponent);
    await fixture.whenStable();
  });

  it('shows neither button until the sign-in state is known', () => {
    expect(text()).toBe('');
  });

  it('switches from login to logout when the user signs in', async () => {
    isAuthenticated$.next(false);
    await fixture.whenStable();
    expect(text()).toBe('Login');

    isAuthenticated$.next(true);
    await fixture.whenStable();
    expect(text()).toBe('Logout');
  });

  it('passes configLogin to Auth0', () => {
    fixture.componentRef.setInput('configLogin', { appState: { target: '/search' } });

    fixture.componentInstance.login();

    expect(loginWithRedirect).toHaveBeenCalledWith({ appState: { target: '/search' } });
  });
});
