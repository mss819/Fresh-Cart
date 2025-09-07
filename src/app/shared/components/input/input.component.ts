import { Component, Input } from '@angular/core';
import {
  ReactiveFormsModule,
  ɵInternalFormsSharedModule,
} from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class InputComponent {
  @Input() control: any;
  @Input() tybeInput!: string;
  @Input() idInput!: string;
  @Input() labelInput!: string;
  flag: boolean = true;
}
