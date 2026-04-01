import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { SdlcEvidence, SDLC_STAGES } from '../../models/sdlc.types';
import { SdlcRequirementService } from '../../services/sdlc-requirement.service';

@Component({
    selector: 'app-sdlc-evidence-viewer',
    standalone: true,
    imports: [CommonModule, MatIconModule, MatButtonModule, MatTableModule],
    templateUrl: './evidence-viewer.component.html',
    styles: [`
        .evidence-table {
            width: 100%;
        }
        .type-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            border-radius: 8px;
        }
        .type-document { background: #dbeafe; color: #3b82f6; }
        .type-image { background: #fef08a; color: #a16207; }
        .type-log { background: #f1f5f9; color: #475569; }
        .type-link { background: #dcfce7; color: #16a34a; }
        .type-comment { background: #fae8ff; color: #a21caf; }
    `]
})
export class EvidenceViewerComponent implements OnInit {
    @Input() projectId?: string;
    @Input() requirementId?: string;

    private _requirementService = inject(SdlcRequirementService);

    evidence: SdlcEvidence[] = [];
    displayedColumns: string[] = ['type', 'details', 'stage', 'user', 'date', 'actions'];

    ngOnInit(): void {
        this.loadEvidence();
    }

    loadEvidence(): void {
        if (this.requirementId) {
            this._requirementService.getEvidenceForRequirement(this.requirementId).subscribe(e => this.evidence = e);
        } else if (this.projectId) {
            this._requirementService.getEvidenceForProject(this.projectId).subscribe(e => this.evidence = e);
        }
    }

    getStageName(stageId: string): string {
        return SDLC_STAGES.find(s => s.id === stageId)?.name || stageId;
    }

    getTypeIcon(type: string): string {
        const icons: any = {
            document: 'heroicons_outline:document-text',
            image: 'heroicons_outline:photo',
            log: 'heroicons_outline:command-line',
            link: 'heroicons_outline:link',
            comment: 'heroicons_outline:chat-bubble-bottom-center-text'
        };
        return icons[type] || 'heroicons_outline:paper-clip';
    }

    getTypeClass(type: string): string {
        return `type-${type}`;
    }
}
