import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-n8n-metric-card',
    standalone: true,
    imports: [NgClass, MatIconModule],
    template: `
        <div class="bg-card flex flex-col rounded-2xl p-6 shadow">
            <div class="flex items-start justify-between">
                <div class="flex flex-col">
                    <div class="text-secondary text-sm font-medium leading-none">{{ label }}</div>
                    <div class="mt-2 text-3xl font-bold leading-none tracking-tight">{{ value }}</div>
                    @if (subtitle) {
                        <div class="text-secondary mt-1 text-sm">{{ subtitle }}</div>
                    }
                </div>
                <div
                    class="flex h-10 w-10 items-center justify-center rounded-full"
                    [ngClass]="iconBgClass"
                >
                    <mat-icon class="icon-size-5" [svgIcon]="icon" [ngClass]="iconColorClass"></mat-icon>
                </div>
            </div>
        </div>
    `,
})
export class N8nMetricCardComponent {
    @Input() label: string = '';
    @Input() value: string | number = 0;
    @Input() subtitle: string = '';
    @Input() icon: string = 'heroicons_outline:chart-bar';
    @Input() iconBgClass: string = 'bg-primary-100 dark:bg-primary-900';
    @Input() iconColorClass: string = 'text-primary dark:text-primary-300';
}
