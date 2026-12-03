import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatStepper, MatStep, MatStepLabel, MatStepperNext, MatStepperPrevious } from '@angular/material/stepper';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatAutocompleteTrigger, MatAutocomplete } from '@angular/material/autocomplete';
import { MatOption } from '@angular/material/select';
import { MatIconButton } from '@angular/material/button';
import { MatTooltip } from '@angular/material/tooltip';
import { MatIcon } from '@angular/material/icon';

type Department = {
  id: number;
  name: string;
};

@Component({
  selector: 'app-message-new',
  templateUrl: './message-new.component.html',
  styleUrls: ['./message-new.component.scss'],
  imports: [
    MatStepper,
    MatStep,
    FormsModule,
    ReactiveFormsModule,
    MatStepLabel,
    MatFormField,
    MatInput,
    MatAutocompleteTrigger,
    MatAutocomplete,
    MatOption,
    MatIconButton,
    MatStepperNext,
    MatTooltip,
    MatIcon,
    MatStepperPrevious,
  ],
})
export class MessageNewComponent implements OnInit {
  private formBuilder = inject(FormBuilder);

  firstFormGroup!: FormGroup;
  secondFormGroup!: FormGroup;
  priorities: string[] = ['High', 'Medium', 'Low'];
  departments: Department[] = [
    {
      id: 1,
      name: 'Complaints',
    },
    {
      id: 2,
      name: 'Loyalty',
    },
    {
      id: 3,
      name: 'Promotions',
    },
  ];

  ngOnInit(): void {
    this.firstFormGroup = this.formBuilder.group({
      emailCtrl: ['', Validators.required],
      priorityCtrl: ['', Validators.required],
      departmentCtrl: ['', Validators.required],
    });
    this.secondFormGroup = this.formBuilder.group({
      messageCtrl: ['', Validators.required],
    });
  }

  getDepartmentName(department: Department) {
    return department ? department['name'] : '';
  }
}
