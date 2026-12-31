import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ButtonModule } from 'primeng/button';
// Auth0
import { AppState, AuthService, LogoutOptions, RedirectLoginOptions } from '@auth0/auth0-angular';

@Component({
  selector: 'lib-jds-auth',
  imports: [ButtonModule],
  templateUrl: './authentication.component.html',
  styleUrl: './authentication.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthenticationComponent {
  public auth = inject(AuthService);

  /** Whether the user is signed in, or undefined until Auth0 has determined it. */
  protected readonly isAuthenticated = toSignal(this.auth.isAuthenticated$);

  /** Auth0 redirect-login options passed to `loginWithRedirect`, e.g. a post-login `appState.target`. */
  configLogin = input<RedirectLoginOptions<AppState>>({});
  /** Auth0 logout options passed to `logout`; `returnTo` defaults to the current origin when not provided. */
  configLogout = input<LogoutOptions>({});

  /**
   * Login parameters are passed as components configuration options
   */
  login() {
    this.auth.loginWithRedirect(this.configLogin());
  }

  /**
   * Logout parameters are passed as components configuration options
   */
  logout() {
    const defaultLogoutConfig: LogoutOptions = {
      logoutParams: {
        returnTo: document.location.origin
      }
    };

    const configLogout = this.configLogout();
    const hasCustomLogoutConfig = Object.keys(configLogout).length > 0;
    const logoutConfig: LogoutOptions = hasCustomLogoutConfig
      ? {
          ...defaultLogoutConfig,
          ...configLogout,
          logoutParams: {
            ...(defaultLogoutConfig.logoutParams ?? {}),
            ...(configLogout.logoutParams ?? {})
          }
        }
      : defaultLogoutConfig;

    this.auth.logout(logoutConfig);
  }
}
