import { Subscription } from 'rxjs';
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { InputComponent } from '../../../shared/components/input/input.component';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  registerForm!: FormGroup;
  ngOnInit(): void {
    this.initForm();
  }
  initForm(): void {
    this.registerForm = new FormGroup(
      {
        name: new FormControl(null, [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(20),
        ]),
        email: new FormControl(null, [Validators.required, Validators.email]),
        password: new FormControl(null, [
          Validators.required,
          Validators.pattern(
            /^(?=.*[A-Z])(?=.*[a-z]{3,15})(?=.*\d{1,10})(?=.*[@#$%&])[A-Za-z\d@#$%&]{8,20}$/
          ),
        ]),
        rePassword: new FormControl(null, [Validators.required]),
        phone: new FormControl(null, [
          Validators.required,
          Validators.pattern(/^01[0125][0-9]{8}$/),
        ]),
      },
      { validators: this.confirmPassword }
    );
  }

  errorMsg: string = '';
  isLoading: boolean = false;
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  subscription: Subscription = new Subscription();

  confirmPassword(group: AbstractControl) {
    if (group.get('password')?.value === group.get('rePassword')?.value) {
      return null;
    } else {
      group.get('rePassword')?.setErrors({ mismatch: true });
      return { mismatch: true };
    }
  }

  submitForm(): void {
    if (this.registerForm.valid) {
      this.subscription.unsubscribe();
      this.isLoading = true;
      console.log(this.registerForm.value);
      this.subscription = this.authService
        .registerForm(this.registerForm.value)
        .subscribe({
          next: (res) => {
            console.log(res);
            if (res.message === 'success') {
              this.errorMsg = '';

              setTimeout(() => {
                this.router.navigate(['/login']);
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
    } else {
      this.registerForm.setErrors({ mismatch: true });
      this.registerForm.markAllAsTouched();
    }
  }
}
