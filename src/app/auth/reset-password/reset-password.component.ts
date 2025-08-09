import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { ResetPasswordRequest } from '../models/reset-password-request.model';

@Component({
  selector: 'app-reset-password',
  standalone: false,
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
})
export class ResetPasswordComponent implements OnInit {
  resetPasswordForm: FormGroup;
  token: string = '';
  message: string = '';
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {
    this.resetPasswordForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.token = params['token'];
      if (!this.token) {
        this.errorMessage = 'Invalid or missing token.';
      }
    });
  }

  onSubmit(): void {
    if (this.resetPasswordForm.valid && this.token) {
      const request: ResetPasswordRequest = {
        token: this.token,
        newPassword: this.resetPasswordForm.get('newPassword')?.value,
      };

      this.authService.resetPassword(request).subscribe({
        next: () => {
          this.message =
            'Your password has been reset successfully. Redirecting to login...';
          this.errorMessage = '';
          setTimeout(() => {
            this.router.navigate(['/auth/login']);
          }, 3000);
        },
        error: (err) => {
          this.errorMessage =
            'Password reset failed. Please check your token or try again.';
          this.message = '';
          console.error('Reset password error:', err);
        },
      });
    }
  }
}
