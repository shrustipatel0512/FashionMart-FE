import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <h1 class="section-title">Contact Us</h1>
        <p class="section-subtitle">We'd love to hear from you. Drop us a message!</p>

        <div class="contact-grid">
          <div class="contact-form glass-card">
            <h3>Send a Message</h3>
            @if (success) {
              <div class="success-msg"><i class="fas fa-check-circle"></i> {{ success }}</div>
            }
            @if (error) {
              <div class="error-msg"><i class="fas fa-exclamation-circle"></i> {{ error }}</div>
            }
            <form (ngSubmit)="onSubmit()">
              <div class="form-row">
                <div class="form-group">
                  <label for="name">Name</label>
                  <input type="text" id="name" [(ngModel)]="name" name="name" placeholder="Your name" required>
                </div>
                <div class="form-group">
                  <label for="email">Email</label>
                  <input type="email" id="email" [(ngModel)]="email" name="email" placeholder="your@email.com" required>
                </div>
              </div>
              <div class="form-group">
                <label for="subject">Subject</label>
                <input type="text" id="subject" [(ngModel)]="subject" name="subject" placeholder="How can we help?" required>
              </div>
              <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" [(ngModel)]="message" name="message" rows="5" placeholder="Your message..." required></textarea>
              </div>
              <button type="submit" class="btn-primary" [disabled]="sending" id="contact-submit">
                @if (sending) { <i class="fas fa-spinner fa-spin"></i> Sending... }
                @else { <i class="fas fa-paper-plane"></i> Send Message }
              </button>
            </form>
          </div>

          <div class="contact-info">
            <div class="info-card glass-card">
              <div class="info-icon"><i class="fas fa-map-marker-alt"></i></div>
              <h4>Visit Us</h4>
              <p>123 Fashion Street<br>Mumbai, Maharashtra 400001<br>India</p>
            </div>
            <div class="info-card glass-card">
              <div class="info-icon"><i class="fas fa-phone"></i></div>
              <h4>Call Us</h4>
              <p>+91 98765 43210<br>Mon-Sat, 10AM - 9PM</p>
            </div>
            <div class="info-card glass-card">
              <div class="info-icon"><i class="fas fa-envelope"></i></div>
              <h4>Email Us</h4>
              <p>hello&#64;fashionmart.com<br>support&#64;fashionmart.com</p>
            </div>
            <div class="social-card glass-card">
              <h4>Follow Us</h4>
              <div class="social-links">
                <a href="#"><i class="fab fa-facebook-f"></i></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
                <a href="#"><i class="fab fa-twitter"></i></a>
                <a href="#"><i class="fab fa-youtube"></i></a>
                <a href="#"><i class="fab fa-pinterest-p"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrapper { padding-top: 100px; min-height: 80vh; }
    .contact-grid { display: grid; grid-template-columns: 1fr 380px; gap: 28px; margin-top: 20px; }
    .contact-form {
      padding: 32px;
      h3 { font-size: 1.2rem; margin-bottom: 24px; }
    }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group {
      margin-bottom: 18px;
      label { display: block; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 8px; }
      input, textarea {
        width: 100%; padding: 12px 16px; background: var(--bg-glass);
        border: 1px solid var(--border-glass); border-radius: var(--radius-sm);
        color: var(--text-primary); font-size: 0.95rem; resize: vertical;
        &:focus { border-color: var(--primary); }
        &::placeholder { color: var(--text-muted); }
      }
    }
    .success-msg {
      padding: 12px; margin-bottom: 20px; border-radius: var(--radius-sm);
      background: rgba(34,197,94,0.1); color: #22c55e; font-size: 0.9rem;
    }
    .error-msg {
      padding: 12px; margin-bottom: 20px; border-radius: var(--radius-sm);
      background: rgba(239,68,68,0.1); color: #ef4444; font-size: 0.9rem;
    }
    .contact-info { display: flex; flex-direction: column; gap: 16px; }
    .info-card {
      padding: 24px;
      .info-icon { width: 44px; height: 44px; border-radius: 50%; background: var(--gradient-primary);
        display: flex; align-items: center; justify-content: center; margin-bottom: 14px;
        i { color: white; font-size: 1rem; } }
      h4 { font-size: 1rem; color: var(--text-primary); margin-bottom: 8px; }
      p { color: var(--text-muted); font-size: 0.9rem; line-height: 1.6; }
    }
    .social-card {
      padding: 24px;
      h4 { font-size: 1rem; color: var(--text-primary); margin-bottom: 14px; }
    }
    .social-links {
      display: flex; gap: 12px;
      a {
        width: 42px; height: 42px; border-radius: 50%; background: var(--bg-glass);
        border: 1px solid var(--border-glass); display: flex; align-items: center;
        justify-content: center; color: var(--text-secondary); font-size: 1rem;
        transition: all 0.3s;
        &:hover { background: var(--primary); color: white; border-color: var(--primary);
          transform: translateY(-3px); }
      }
    }
    @media (max-width: 768px) {
      .contact-grid { grid-template-columns: 1fr; }
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
export class ContactComponent {
  name = ''; email = ''; subject = ''; message = '';
  sending = false; success = ''; error = '';
  constructor(private http: HttpClient) {}
  onSubmit() {
    this.sending = true; this.success = ''; this.error = '';
    this.http.post<any>(`${environment.apiUrl}/contact`, {
      name: this.name, email: this.email, subject: this.subject, message: this.message
    }).subscribe({
      next: (res) => { this.sending = false; this.success = res.message;
        this.name = ''; this.email = ''; this.subject = ''; this.message = ''; },
      error: () => { this.sending = false; this.error = 'Failed to send message. Please try again.'; }
    });
  }
}
