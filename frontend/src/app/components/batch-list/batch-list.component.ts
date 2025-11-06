import { Component, OnInit } from '@angular/core';
import { BatchService } from '../../services/batch.service';

@Component({
  selector: 'app-batch-list',
  templateUrl: './batch-list.component.html',
  styleUrls: ['./batch-list.component.css']
})
export class BatchListComponent implements OnInit {

  batches: any[] = [];

  constructor(private batchService: BatchService) { }

  ngOnInit(): void {
    // Load batches
  }

}