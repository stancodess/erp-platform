import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SdlcRequirement, SdlcStage } from '../../models/sdlc.types';
import { SdlcRequirementService } from '../../services/sdlc-requirement.service';
import { DateTime } from 'luxon';

@Component({
    selector: 'app-sdlc-schedule',
    standalone: true,
    imports: [CommonModule, MatIconModule, MatTooltipModule],
    templateUrl: './schedule.component.html',
    styles: [`
        .schedule-container {
            display: flex;
            flex-direction: column;
            width: 100%;
            overflow-x: auto;
            background: white;
            border-radius: 12px;
            padding: 24px;
        }
        .dark .schedule-container {
            background: #1e293b;
        }
        .timeline-header {
            display: flex;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 12px;
            margin-bottom: 12px;
        }
        .dark .timeline-header {
            border-color: #334155;
        }
        .timeline-grid {
            position: relative;
            min-height: 400px;
        }
        .day-column {
            flex: 1;
            min-width: 40px;
            text-align: center;
            font-size: 10px;
            color: #94a3b8;
            border-right: 1px dashed #f1f5f9;
        }
        .dark .day-column {
            border-color: #1e293b;
        }
        .activity-row {
            display: flex;
            align-items: center;
            height: 48px;
            position: relative;
            border-bottom: 1px solid #f8fafc;
        }
        .dark .activity-row {
            border-color: #1e293b;
        }
        .activity-label {
            width: 200px;
            flex-shrink: 0;
            font-size: 12px;
            font-weight: 500;
            padding-right: 16px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .activity-bar-container {
            flex: 1;
            position: relative;
            height: 100%;
        }
        .activity-bar {
            position: absolute;
            height: 12px;
            border-radius: 6px;
            top: 50%;
            transform: translateY(-50%);
            min-width: 8px;
            transition: all 0.3s ease;
            cursor: pointer;
        }
        .activity-bar:hover {
            height: 16px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .stage-analysis { background-color: #bae6fd; border: 1px solid #7dd3fc; }
        .stage-design { background-color: #c7d2fe; border: 1px solid #a5b4fc; }
        .stage-development { background-color: #bbf7d0; border: 1px solid #86efac; }
        .stage-qa { background-color: #fecaca; border: 1px solid #fca5a5; }
    `]
})
export class SdlcScheduleComponent implements OnInit {
    @Input() projectId!: string;

    private _requirementService = inject(SdlcRequirementService);

    activities: SdlcRequirement[] = [];
    startDate!: DateTime;
    endDate!: DateTime;
    daysCount: number = 0;
    days: string[] = [];

    ngOnInit(): void {
        this.loadActivities();
    }

    loadActivities(): void {
        this._requirementService.getRequirementsByProject(this.projectId).subscribe(reqs => {
            // Filter only those with dates
            this.activities = reqs.filter(r => r.startDate).sort((a, b) => 
                DateTime.fromISO(a.startDate!).toMillis() - DateTime.fromISO(b.startDate!).toMillis()
            );

            if (this.activities.length > 0) {
                this._calculateTimeRange();
            }
        });
    }

    private _calculateTimeRange(): void {
        const startDates = this.activities.map(a => DateTime.fromISO(a.startDate!));
        const endDates = this.activities.map(a => a.endDate ? DateTime.fromISO(a.endDate) : DateTime.fromISO(a.startDate!).plus({ days: 1 }));

        this.startDate = DateTime.min(...startDates).minus({ days: 2 });
        this.endDate = DateTime.max(...endDates).plus({ days: 5 });

        this.daysCount = Math.ceil(this.endDate.diff(this.startDate, 'days').days);
        
        this.days = [];
        for (let i = 0; i <= this.daysCount; i++) {
            this.days.push(this.startDate.plus({ days: i }).toFormat('dd/MM'));
        }
    }

    getBarPosition(activity: SdlcRequirement): any {
        const start = DateTime.fromISO(activity.startDate!);
        const end = activity.endDate ? DateTime.fromISO(activity.endDate) : start.plus({ days: 1 });

        const leftOffset = Math.max(0, start.diff(this.startDate, 'days').days);
        const duration = Math.max(0.5, end.diff(start, 'days').days);

        const leftPercent = (leftOffset / this.daysCount) * 100;
        const widthPercent = (duration / this.daysCount) * 100;

        return {
            'left.%': leftPercent,
            'width.%': widthPercent
        };
    }

    getStageClass(stage: SdlcStage): string {
        return `stage-${stage}`;
    }
}
