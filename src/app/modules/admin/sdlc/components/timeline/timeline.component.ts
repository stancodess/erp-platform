import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { SDLC_STAGES, SdlcStage } from '../../models/sdlc.types';

@Component({
    selector: 'app-sdlc-timeline',
    standalone: true,
    imports: [CommonModule, MatIconModule],
    templateUrl: './timeline.component.html',
    styles: [`
        .timeline-container {
            display: flex;
            flex-direction: column;
            gap: 0;
            position: relative;
            padding-left: 24px;
        }
        .timeline-line {
            position: absolute;
            left: 11px;
            top: 0;
            bottom: 0;
            width: 2px;
            background: #e2e8f0;
            z-index: 0;
        }
        .dark .timeline-line {
            background: #334155;
        }
        .timeline-item {
            position: relative;
            padding-bottom: 24px;
            display: flex;
            align-items: flex-start;
            gap: 16px;
        }
        .timeline-dot {
            position: absolute;
            left: -20px;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: white;
            border: 2px solid #cbd5e1;
            z-index: 1;
            top: 4px;
        }
        .dark .timeline-dot {
            background: #1e293b;
            border-color: #475569;
        }
        .timeline-item.active .timeline-dot {
            background: #3b82f6;
            border-color: #3b82f6;
            box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.2);
        }
        .timeline-item.completed .timeline-dot {
            background: #22c55e;
            border-color: #22c55e;
        }
        .timeline-content {
            flex: 1;
        }
    `]
})
export class SdlcTimelineComponent implements OnInit {
    @Input() currentStage!: SdlcStage;
    @Input() progressByStage: Record<SdlcStage, number> = {} as any;

    stages = SDLC_STAGES;

    ngOnInit(): void {}

    isCompleted(stageId: SdlcStage): boolean {
        const stage = this.stages.find(s => s.id === stageId);
        const current = this.stages.find(s => s.id === this.currentStage);
        return stage && current && stage.order < current.order;
    }

    isActive(stageId: SdlcStage): boolean {
        return stageId === this.currentStage;
    }

    getStageProgress(stageId: SdlcStage): number {
        if (!this.progressByStage) {
            return 0;
        }
        return this.progressByStage[stageId] || 0;
    }
}
