import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="auth-wrapper">
      <div class="auth-card glass-card">
        <div class="auth-header">
          <i class="fas fa-gem auth-icon"></i>
          <h2>Welcome Back</h2>
          <p>Sign in to your Fashion Mart account</p>
        </div>
        @if (error) {
          <div class="error-msg"><i class="fas fa-exclamation-circle"></i> {{ error }}</div>
        }
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="email"><i class="fas fa-envelope"></i> Email</label>
            <input type="email" id="email" [(ngModel)]="email" name="email" placeholder="your@email.com" required>
          </div>
          <div class="form-group">
            <label for="password"><i class="fas fa-lock"></i> Password</label>
            <input type="password" id="password" [(ngModel)]="password" name="password" placeholder="Enter password" required>
          </div>
          <button type="submit" class="btn-primary btn-full" [disabled]="loading" id="login-submit">
            @if (loading) { <i class="fas fa-spinner fa-spin"></i> Signing In... }
            @else { Sign In <i class="fas fa-arrow-right"></i> }
          </button>
        </form>
        <p class="auth-footer">
          Don't have an account? <a routerLink="/register">Create one</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-wrapper {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      padding: 90px 16px 40px;
      background: radial-gradient(circle at 30% 40%, rgba(108,43,217,0.15), transparent 50%),
                  radial-gradient(circle at 70% 60%, rgba(236,72,153,0.1), transparent 50%);
    }
    .auth-card { width: 100%; max-width: 440px; padding: 40px; }
    .auth-header {
      text-align: center; margin-bottom: 28px;
      h2 { font-size: 1.6rem; margin: 12px 0 6px; }
      p { color: var(--text-muted); font-size: 0.9rem; }
    }
    .auth-icon {
      font-size: 2.5rem; background: var(--gradient-primary);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .error-msg {
      padding: 12px; margin-bottom: 20px; border-radius: var(--radius-sm);
      background: rgba(239,68,68,0.1); color: #ef4444; font-size: 0.9rem;
    }
    .form-group {
      margin-bottom: 20px;
      label { display: block; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 8px;
        i { margin-right: 6px; color: var(--primary-light); } }
      input {
        width: 100%; padding: 12px 16px; background: var(--bg-glass);
        border: 1px solid var(--border-glass); border-radius: var(--radius-sm);
        color: var(--text-primary); font-size: 0.95rem;
        &:focus { border-color: var(--primary); }
        &::placeholder { color: var(--text-muted); }
      }
    }
    .btn-full { width: 100%; justify-content: center; margin-top: 8px; }
    .auth-footer {
      text-align: center; margin-top: 24px; font-size: 0.9rem; color: var(--text-muted);
      a { color: var(--primary-light); font-weight: 600; &:hover { text-decoration: underline; } }
    }
  `]
})
export class LoginComponent {
  email = ''; password = ''; error = ''; loading = false;
  constructor(private auth: AuthService, private router: Router) {}
  onSubmit() {
    this.loading = true; this.error = '';
    this.auth.login(this.email, this.password).subscribe({
      next: () => { this.loading = false; this.router.navigate(['/']); },
      error: (err) => { this.loading = false; this.error = err.error?.message || 'Invalid credentials'; }
    });
  }
}
