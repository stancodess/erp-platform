import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-sdlc-metric-widget',
    standalone: true,
    imports: [CommonModule, MatIconModule],
    template: `
        <div class="bg-card flex flex-col rounded-2xl p-6 shadow-sm overflow-hidden relative">
            <!-- Icon Background -->
            <div 
                class="absolute -right-4 -top-4 h-24 w-24 opacity-10 rounded-full"
                [ngClass]="iconBgClass"
            ></div>

            <div class="flex items-center justify-between">
                <div class="flex flex-col">
                    <span class="text-sm font-medium text-secondary uppercase tracking-wider">{{ label }}</span>
                    <span class="mt-2 text-3xl font-bold leading-none">{{ value }}</span>
                </div>
                
                <div 
                    class="flex h-12 w-12 items-center justify-center rounded-xl"
                    [ngClass]="iconBgClass"
                >
                    <mat-icon [ngClass]="iconColorClass" [svgIcon]="icon"></mat-icon>
                </div>
            </div>

            @if (trend) {
                <div class="mt-4 flex items-center gap-1 text-xs font-semibold">
                    <mat-icon 
                        class="icon-size-3" 
                        [ngClass]="trend > 0 ? 'text-green-600' : 'text-red-600'"
                        [svgIcon]="trend > 0 ? 'heroicons_mini:arrow-trending-up' : 'heroicons_mini:arrow-trending-down'"
                    ></mat-icon>
                    <span [ngClass]="trend > 0 ? 'text-green-600' : 'text-red-600'">{{ trend > 0 ? '+' : '' }}{{ trend }}%</span>
                    <span class="text-hint font-normal ml-1">v.s. periodo anterior</span>
                </div>
            }
        </div>
    `,
})
export class MetricWidgetComponent {
    @Input() label!: string;
    @Input() value!: string | number;
    @Input() icon!: string;
    @Input() iconBgClass: string = 'bg-blue-100 dark:bg-blue-900/30';
    @Input() iconColorClass: string = 'text-blue-600 dark:text-blue-400';
    @Input() trend?: number;
}
