import { Component, OnInit } from '@angular/core';
import { InternService } from '../../services/intern.service';

@Component({
  selector: 'app-intern-list',
  templateUrl: './intern-list.component.html',
  styleUrls: ['./intern-list.component.css']
})
export class InternListComponent implements OnInit {

  interns: any[] = [];

  constructor(private internService: InternService) { }

  ngOnInit(): void {
    // Load interns
  }

}