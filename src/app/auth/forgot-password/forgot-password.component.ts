import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { ForgotPasswordRequest } from '../models/forgot-password-request.model';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
})
export class ForgotPasswordComponent {
  forgotPasswordForm: FormGroup;
  message: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onSubmit(): void {
    if (this.forgotPasswordForm.valid) {
      const request: ForgotPasswordRequest = this.forgotPasswordForm.value;
      this.authService.forgotPassword(request).subscribe({
        next: () => {
          this.message =
            'If the email exists, a password reset link has been sent.';
          this.errorMessage = '';
        },
        error: (err) => {
          this.errorMessage = 'An error occurred. Please try again.';
          this.message = '';
          console.error('Forgot password error:', err);
        },
      });
    }
  }
}
