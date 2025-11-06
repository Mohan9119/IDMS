import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { InternService } from '../../services/intern.service';

@Component({
  selector: 'app-intern-form',
  templateUrl: './intern-form.component.html',
  styleUrls: ['./intern-form.component.css']
})
export class InternFormComponent implements OnInit {

  internForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private internService: InternService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.internForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobileNumber: ['', Validators.required],
      idCardType: ['Free', Validators.required],
      dateOfJoining: ['', Validators.required],
      batch: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    // Load intern for editing if id is present
  }

  onSubmit(): void {
    if (this.internForm.valid) {
      this.internService.addIntern(this.internForm.value).subscribe(() => {
        this.router.navigate(['/interns']);
      });
    }
  }

}