import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WeightEntry } from '../models/weight-entry';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private apiUrl = 'http://localhost:8080/api/weights';

    constructor(private http: HttpClient) { }

    getWeights(): Observable<WeightEntry[]> {
        return this.http.get<WeightEntry[]>(this.apiUrl);
    }

    addWeight(entry: WeightEntry): Observable<WeightEntry> {
        return this.http.post<WeightEntry>(this.apiUrl, entry);
    }

    deleteWeight(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
