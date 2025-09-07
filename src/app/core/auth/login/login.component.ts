import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { InputComponent } from '../../../shared/components/input/input.component';
import { Subscription } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cookieService = inject(CookieService);
  isLoading: boolean = false;
  errorMsg: string = '';
  supscreption: Subscription = new Subscription();
  loginForm!: FormGroup;
  ngOnInit(): void {
    this.initFormLogin();
  }
  initFormLogin(): void {
    this.loginForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [
        null,
        [
          Validators.required,
          Validators.pattern(
            /^(?=.*[A-Z])(?=.*[a-z]{3,15})(?=.*\d{1,10})(?=.*[@#$%&])[A-Za-z\d@#$%&]{8,20}$/
          ),
        ],
      ],
    });
  }
  submit() {
    if (this.loginForm.valid) {
      this.supscreption.unsubscribe();
      this.isLoading = true;
      console.log(this.loginForm.value);
      this.supscreption = this.authService
        .loginForm(this.loginForm.value)
        .subscribe({
          next: (res) => {
            console.log(res);
            if (res.message === 'success') {
              this.errorMsg = '';
              this.cookieService.set('token', res.token);
              console.log(this.authService.decodeToken());

              setTimeout(() => {
                this.router.navigate(['/home']);
              }, 1500);

              this.isLoading = false;
            }
          },
          error: (err) => {
            console.log(err);
            this.errorMsg = err.error.message;
            this.isLoading = false;
          },
        });
    }
  }
}
