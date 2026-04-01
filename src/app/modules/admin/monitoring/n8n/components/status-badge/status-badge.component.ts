import { Component, Input, OnChanges } from '@angular/core';
import { NgClass } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { InstanceStatus } from '../../models/n8n-monitoring.types';

interface BadgeConfig {
    label: string;
    icon: string;
    classes: string;
}

@Component({
    selector: 'app-n8n-status-badge',
    standalone: true,
    imports: [NgClass, MatIconModule],
    template: `
        <span
            class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium"
            [ngClass]="config.classes"
        >
            <mat-icon class="icon-size-3" [svgIcon]="config.icon"></mat-icon>
            {{ config.label }}
        </span>
    `,
})
export class N8nStatusBadgeComponent implements OnChanges {
    @Input() status: InstanceStatus = 'offline';

    config: BadgeConfig = this._getConfig('offline');

    ngOnChanges(): void {
        this.config = this._getConfig(this.status);
    }

    private _getConfig(status: InstanceStatus): BadgeConfig {
        const map: Record<InstanceStatus, BadgeConfig> = {
            online: {
                label: 'Online',
                icon: 'heroicons_solid:check-circle',
                classes: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
            },
            offline: {
                label: 'Offline',
                icon: 'heroicons_solid:x-circle',
                classes: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
            },
            warning: {
                label: 'Advertencia',
                icon: 'heroicons_solid:exclamation-triangle',
                classes: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
            },
            'out-of-sync': {
                label: 'Sin sincronizar',
                icon: 'heroicons_solid:arrow-path',
                classes: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
            },
        };
        return map[status] ?? map['offline'];
    }
}
