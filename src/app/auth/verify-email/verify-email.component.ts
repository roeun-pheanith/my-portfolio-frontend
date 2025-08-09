import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-verify-email',
  standalone: false,
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.scss'],
})
export class VerifyEmailComponent implements OnInit {
  verificationStatus: 'verifying' | 'success' | 'error' = 'verifying';
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const token = params['token'];
      if (token) {
        this.authService.verifyEmail(token).subscribe({
          next: () => {
            this.verificationStatus = 'success';
          },
          error: (err) => {
            this.verificationStatus = 'error';
            this.errorMessage =
              'Email verification failed. The token may be invalid or expired.';
            console.error('Email verification error:', err);
          },
        });
      } else {
        this.verificationStatus = 'error';
        this.errorMessage = 'Invalid or missing verification token.';
      }
    });
  }
}
