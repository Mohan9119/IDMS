import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BatchService {

  private baseUrl = 'http://localhost:8080/api/batches';

  constructor(private http: HttpClient) { }

  createBatch(batch: any): Observable<any> {
    return this.http.post(this.baseUrl, batch);
  }

  // Other CRUD operations for batches
}