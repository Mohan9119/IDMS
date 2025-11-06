import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InternService {

  private baseUrl = 'http://localhost:8080/api/interns';

  constructor(private http: HttpClient) { }

  addIntern(intern: any): Observable<any> {
    return this.http.post(this.baseUrl, intern);
  }

  // Other CRUD operations for interns
}