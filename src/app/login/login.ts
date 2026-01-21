import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  showPassword: boolean = false;
  email: string = 'testuser@gmail.com';
  password: string = 'testuser';
  loginForm: FormGroup;
  resetForm: FormGroup;
  isSuccessful: string = '';
  timer: number = 0;
  sentLink: boolean = false;
  currentPage: 'login' | 'forgotPassword' | 'resetPassword' = "login"

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.loginForm = this.fb.group({
      email: ['testuser@gmail.com', [Validators.required, Validators.email]],
      password: ['testuser', Validators.required],
      checkbox: [false, Validators.requiredTrue],
    });
    this.resetForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(5), Validators.pattern(/^(?=.*[A-Z])(?=.*\d).+$/)]],
      confirm: ['', Validators.required],
    }, { validators: this.checkPassword });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  // VALIDATION TO DISABLE BUTTON
  get toSubmit() {
    const email = this.loginForm.get('email')?.value;
    const password = this.loginForm.get('password')?.value;
    const remember = this.loginForm.get('checkbox')?.value;
    return !!email && !!password && !!remember;
  }

  // LOGIN SUBMIT FUNCTION
  onSubmit() {
    const { email, password } = this.loginForm.value;
    if (email === this.email && password === this.password) {
      this.isSuccessful = 'login'
      setTimeout(() => {
        this.router.navigate(['/user/settings']);
      }, 400);
    }
    if (email !== this.email) {
      this.loginForm.get('email')?.setErrors({ incorrect: true });
      console.log('Email is incorrect');
    }
    if (password !== this.password) {
      this.loginForm.get('password')?.setErrors({ incorrect: true });
      console.log('Password is incorrect');
    }
  }

  // TOGGLE FORGOT PASSWORD UI
  toggleForgotPassword() {
    this.currentPage = 'forgotPassword';
  }

  // Timer
  counter(time: number) {
    this.timer = time;
    const interval = setInterval(() => {
      this.timer--;
      this.cdr.markForCheck();
      if (this.timer === 0) {
        clearInterval(interval);
      }
    }, 1000);
  }

  onResetPassword() {
    this.sentLink = true;
    this.counter(30);

    // Set a little delay, then navigate to reset UI
    setTimeout(() => {
      this.currentPage = 'resetPassword';
      this.cdr.markForCheck();
    }, 1200);
  }

  //  TOGGLE RESET PASSWORD UI
    toggleResetPassword() {
    this.currentPage = 'resetPassword';
  }

  // PASSWORD VALIDATOR FOR RESET PASSWORD UI
    checkPassword(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirm = control.get('confirm')?.value;

    if (password && confirm && password !== confirm) {
      return { mismatch: true };
    }
    return null;
  }

  // RESET PASSWORD FUNC
  onSubmitReset(){
    this.isSuccessful = 'resetPassword'
    setTimeout(() => {
      this.isSuccessful = ''
      this.currentPage = 'login'
      this.cdr.markForCheck(); // to update view
    }, 400)

  }
}
