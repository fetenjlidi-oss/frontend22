import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-result',
  standalone: false,
  templateUrl: './result.html',
  styleUrl: './result.css',
})
export class Result implements OnInit {
 @Input('searchResults') searchResults: any[] = [];
  resultCount: number=0;
 ngOnInit(): void {
  console.log("this.searchResults",this.searchResults)
  this.resultCount = this.searchResults.length;
  }
  // Tracks which patient cards are expanded
  // Set stores patient ids that are currently open
  expandedIds = new Set<number>();
 
  // ── EXPAND / COLLAPSE ──────────────────────────────────────
 
  /**
   * Opens a card if closed, closes it if open.
   * Multiple cards can be open at the same time.
   */
  toggleExpand(id: number): void {
    if (this.expandedIds.has(id)) {
      this.expandedIds.delete(id); // already open → close
    } else {
      this.expandedIds.add(id);    // closed → open
    }
  }
 
  /**
   * Returns true if the card for this patient id is open.
   * Used in template: @if (isExpanded(patient.id))
   */
  isExpanded(id: number): boolean {
    return this.expandedIds.has(id);
  }
 
  // ── DISPLAY HELPERS ────────────────────────────────────────
 
  /**
   * Returns uppercase initials from first + last name.
   * Example: "Sami Mansouri" → "SM"
   */
  getInitials(p: any): string {
    return `${p.first_name?.[0] ?? ''}${p.last_name?.[0] ?? ''}`.toUpperCase();
  }
 
  /**
   * Returns true if the patient has a non-empty chronic_diseases field.
   * Used to show amber badge vs green badge in the card header.
   * "" / " " / null → false
   * "Diabetes"      → true
   */
  hasChronicDiseases(p: any): boolean {
    return !!p.chronic_diseases && p.chronic_diseases.trim().length > 0;
  }
 
  // ── BMI ────────────────────────────────────────────────────
 
  /**
   * Calculates BMI from weight (kg) and height (cm).
   * Formula: weight / (height_in_meters)²
   * Returns '-' if weight or height is missing.
   * Example: 68kg / (1.72m)² = 23.0
   */
  getBmi(p: any): string {
    if (!p.weight || !p.height) return '-';
    return (p.weight / Math.pow(p.height / 100, 2)).toFixed(1);
  }
 
  /**
   * Returns a French WHO label based on BMI value.
   * < 18.5  → 'Insuffisant'
   * < 25    → 'Normal'
   * < 30    → 'Surpoids'
   * >= 30   → 'Obèse'
   */
  getBmiLabel(p: any): string {
    const val = parseFloat(this.getBmi(p));
    if (isNaN(val))  return '';
    if (val < 18.5)  return 'Insuffisant';
    if (val < 25)    return 'Normal';
    if (val < 30)    return 'Surpoids';
    return 'Obèse';
  }
 
  /**
   * Returns a Tailwind text color class based on BMI value.
   * No data  → text-gray-400  (gray)
   * < 18.5   → text-blue-500  (blue)
   * < 25     → text-emerald-500 (green)
   * < 30     → text-amber-500  (orange)
   * >= 30    → text-red-500    (red)
   */
  getBmiColor(p: any): string {
    const val = parseFloat(this.getBmi(p));
    if (isNaN(val))  return 'text-gray-400';
    if (val < 18.5)  return 'text-blue-500';
    if (val < 25)    return 'text-emerald-500';
    if (val < 30)    return 'text-amber-500';
    return 'text-red-500';
  }
 
  // ── TRACK BY ───────────────────────────────────────────────
 
  /**
   * Used in @for to efficiently track patients by id.
   * Prevents Angular from re-rendering unchanged cards.
   */
  trackByPatient(index: number, p: any): number {
    return p.id;
  }
}