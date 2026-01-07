import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // For ngFor, ngIf, date pipe
import { FormsModule } from '@angular/forms'; // For ngModel
import { ApiService } from '../../services/api.service';
import { WeightEntry } from '../../models/weight-entry';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
    weights: WeightEntry[] = [];
    newWeight: number | null = null;
    newDate: string = new Date().toISOString().split('T')[0];

    constructor(private apiService: ApiService) { }

    ngOnInit(): void {
        this.loadWeights();
    }

    loadWeights(): void {
        this.apiService.getWeights().subscribe(data => {
            this.weights = data;
        });
    }

    addWeight(): void {
        if (this.newWeight) {
            const entry: WeightEntry = {
                date: this.newDate,
                weight: this.newWeight
            };
            this.apiService.addWeight(entry).subscribe(() => {
                this.loadWeights();
                this.newWeight = null;
            });
        }
    }

    deleteWeight(id: number | undefined): void {
        if (id) {
            this.apiService.deleteWeight(id).subscribe(() => {
                this.loadWeights();
            });
        }
    }
}
