import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BatchService } from '../../services/batch.service';

@Component({
  selector: 'app-batch-form',
  templateUrl: './batch-form.component.html',
  styleUrls: ['./batch-form.component.css']
})
export class BatchFormComponent implements OnInit {

  batchForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private batchService: BatchService,
    private router: Router
  ) {
    this.batchForm = this.fb.group({
      startDate: ['', Validators.required]
    });
  }

  ngOnInit(): void {
  }

  onSubmit(): void {
    if (this.batchForm.valid) {
      this.batchService.createBatch(this.batchForm.value).subscribe(() => {
        this.router.navigate(['/batches']);
      });
    }
  }

}