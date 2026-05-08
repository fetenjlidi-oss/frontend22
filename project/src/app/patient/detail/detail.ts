import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../patient.service';
import { Patientclass } from '../patientclass';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-detail',
  standalone: false,
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail implements OnInit {
    @Input() patientId: number = 1;

  data: any | null = null;
  loading = true;
  error: string | null = null;
  activeTab: 'overview' | 'traitements' = 'overview';

  // Mock data for development — replace with real API call
  private mockData: any = {
    patient: {
      id: 1,
      email: 'sara@example.com',
      first_name: 'Sara',
      last_name: 'Ahmed',
      age: 30,
      weight_kg: 65.0,
      height_cm: 168.0,
      chronic_diseases: 'Diabetes',
    },
    statistics: {
      total_traitements: 5,
      active_traitements: 2,
      completed_traitements: 2,
      upcoming_traitements: 1,
      total_anys: 5,
      unique_anys: 3,
      repas_breakdown: [
        { instructionRepas: 'Avant repas', count: 3 },
        { instructionRepas: 'Après repas', count: 2 },
      ],
      frequence_breakdown: [
        { frequence: 1, count: 2 },
        { frequence: 2, count: 3 },
      ],
    },
    traitements: [
      {
        traitement_id: 1,
        status: 'active',
        duration_days: 30,
        frequence_per_day: 2,
        instruction_repas: 'Avant repas',
        date_debut: '2024-04-01',
        date_fin: '2024-05-01',
        any: {
          name: 'Metformine',
          dosage_ref: '500mg',
          description: 'Antidiabétique oral de la classe des biguanides',
          unity: 'comprimé',
          quantity_total: 60,
          quantity_limit: 10,
          date_start: '2024-04-01',
          date_end: '2024-05-01',
        },
      },
      {
        traitement_id: 2,
        status: 'completed',
        duration_days: 14,
        frequence_per_day: 1,
        instruction_repas: 'Après repas',
        date_debut: '2024-03-01',
        date_fin: '2024-03-15',
        any: {
          name: 'Amoxicilline',
          dosage_ref: '1g',
          description: 'Antibiotique à large spectre',
          unity: 'gélule',
          quantity_total: 14,
          quantity_limit: 3,
          date_start: '2024-03-01',
          date_end: '2024-03-15',
        },
      },
      {
        traitement_id: 3,
        status: 'upcoming',
        duration_days: 21,
        frequence_per_day: 2,
        instruction_repas: 'Avant repas',
        date_debut: '2024-06-01',
        date_fin: '2024-06-22',
        any: {
          name: 'Lisinopril',
          dosage_ref: '10mg',
          description: "Inhibiteur de l'enzyme de conversion",
          unity: 'comprimé',
          quantity_total: 42,
          quantity_limit: 7,
          date_start: '2024-06-01',
          date_end: '2024-06-22',
        },
      },
    ],
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadData();
    console.log('Patient Detail Component initialized with patientId:', this.data);
  }

  loadData(): void {
    this.loading = true;
    this.error = null;
      this.data = this.mockData;

    // Uncomment to use real API:
    // this.http.get<PatientStatsResponse>(`/api/patients/${this.patientId}/statistics/`)
    //   .subscribe({
    //     next: (res) => { this.data = res; this.loading = false; },
    //     error: (err) => { this.error = 'Failed to load patient data.'; this.loading = false; }
    //   });

    // Using mock data for now:
    setTimeout(() => {
      this.loading = false;
    }, 6);
  }

  get initials(): string {
    if (!this.data?.patient) return '??';
    return `${this.data.patient.first_name[0]}${this.data.patient.last_name[0]}`.toUpperCase();
  }

  get bmi(): string {
    if (!this.data?.patient) return '-';
    const { weight_kg, height_cm } = this.data.patient;
    return (weight_kg / Math.pow(height_cm / 100, 2)).toFixed(1);
  }

  get bmiLabel(): string {
    const val = parseFloat(this.bmi);
    if (val < 18.5) return 'Underweight';
    if (val < 25) return 'Normal';
    if (val < 30) return 'Overweight';
    return 'Obese';
  }

  get activePercent(): number {
    if (!this.data) return 0;
    return Math.round((this.data.statistics.active_traitements / this.data.statistics.total_traitements) * 100);
  }

  get completedPercent(): number {
    if (!this.data) return 0;
    return Math.round((this.data.statistics.completed_traitements / this.data.statistics.total_traitements) * 100);
  }

  get upcomingPercent(): number {
    if (!this.data) return 0;
    return Math.round((this.data.statistics.upcoming_traitements / this.data.statistics.total_traitements) * 100);
  }

  get maxRepasCount(): number {
    if (!this.data) return 1;
    return Math.max(...this.data.statistics.repas_breakdown.map((r: any) => r.count));
  }

  get maxFreqCount(): number {
    if (!this.data) return 1;
    return Math.max(...this.data.statistics.frequence_breakdown.map((f: any) => f.count));
  }

  getRepasPercent(count: number): number {
    return Math.round((count / this.maxRepasCount) * 100);
  }

  getFreqPercent(count: number): number {
    return Math.round((count / this.maxFreqCount) * 100);
  }

  getStockPercent(any: any): number {
    return Math.round(((any.quantity_total - any.quantity_limit) / any.quantity_total) * 100);
  }

  getStockRemaining(any: any): number {
    return any.quantity_total - any.quantity_limit;
  }

  isLowStock(any: any): boolean {
    return this.getStockPercent(any) < 25;
  }

  getStatusConfig(status: string): { label: string; classes: string } {
    const map: Record<string, { label: string; classes: string }> = {
      active: {
        label: 'Actif',
        classes: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
      },
      completed: {
        label: 'Terminé',
        classes: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
      },
      upcoming: {
        label: 'À venir',
        classes: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
      },
    };
    return map[status] ?? { label: status, classes: 'bg-gray-100 text-gray-600' };
  }

  setTab(tab: 'overview' | 'traitements'): void {
    this.activeTab = tab;
  }

  trackByTraitement(index: number, t: any): number {
    return t.traitement_id;
  }
  // patient: Patientclass | null = null;
  // loading = false;

  // constructor(
  //   private route: ActivatedRoute,
  //   private router: Router,
  //   private patientService: PatientService
  // ) {}

  // ngOnInit(): void {
  //   const id = +this.route.snapshot.paramMap.get('id')!;
  //   console.log('Loading patient with ID:', id);
  //   this.loadPatient(id);
  // }

  // loadPatient(id: number): void {
  //   this.loading = true;
  //   this.patientService.getPatient(id).subscribe({
  //     next: (data) => {
  //       this.patient = data;
  //       console.log('Patient loaded successfully:', this.patient);
  //     },
  //     error: (error) => {
  //       console.error('Error loading patient:', error);
  //       alert('Error loading patient details. Please try again.');
  //       this.router.navigate(['/patient']);
  //     },
  //     complete: () => {
  //       this.loading = false;
  //     }
  //   });
  // }

  // editPatient(): void {
  //   if (this.patient?.id) {
  //     this.router.navigate(['/patient/update', this.patient.id]);
  //   }
  // }

  // deletePatient(): void {
  //   if (this.patient?.id && confirm('Are you sure you want to delete this patient?')) {
  //     this.patientService.deletePatient(this.patient.id).subscribe({
  //       next: () => {
  //         alert('Patient deleted successfully!');
  //         this.router.navigate(['/patient']);
  //       },
  //       error: (error) => {
  //         console.error('Error deleting patient:', error);
  //         alert('Error deleting patient. Please try again.');
  //       }
  //     });
  //   }
  // }

  // goBack(): void {
  //   this.router.navigate(['/patient']);
  // }
}
