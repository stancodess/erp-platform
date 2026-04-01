import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SdlcRequirement, RequirementStatus } from '../../models/sdlc.types';
import { SdlcRequirementService } from '../../services/sdlc-requirement.service';

@Component({
    selector: 'app-sdlc-kanban-board',
    standalone: true,
    imports: [CommonModule, DragDropModule, MatIconModule, MatButtonModule, MatTooltipModule, MatSnackBarModule],
    templateUrl: './kanban-board.component.html',
    styles: [`
        .kanban-container {
            display: flex;
            height: 100%;
            overflow-x: auto;
            gap: 16px;
            padding: 16px;
        }
        .kanban-column {
            flex: 0 0 300px;
            background: #f1f5f9;
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            max-height: 100%;
        }
        .dark .kanban-column {
            background: #1e293b;
        }
        .kanban-header {
            padding: 12px 16px;
            font-weight: 600;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .kanban-list {
            flex: 1;
            padding: 8px;
            overflow-y: auto;
        }
        .kanban-card {
            background: white;
            border-radius: 8px;
            padding: 12px;
            margin-bottom: 8px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .dark .kanban-card {
            background: #334155;
            color: #f1f5f9;
        }
        .kanban-card:hover {
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transform: translateY(-2px);
        }
        .cdk-drag-preview {
            box-sizing: border-box;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
        }
        .cdk-drag-placeholder {
            opacity: 0;
        }
        .priority-badge {
            font-size: 10px;
            font-weight: 700;
            padding: 2px 6px;
            border-radius: 4px;
            text-transform: uppercase;
        }
        .priority-critical { background: #fee2e2; color: #ef4444; }
        .priority-high { background: #ffedd5; color: #f97316; }
        .priority-medium { background: #dcfce7; color: #22c55e; }
        .priority-low { background: #f1f5f9; color: #64748b; }
        
        .role-badge {
            font-size: 9px;
            font-weight: 800;
            padding: 1px 5px;
            border-radius: 9999px;
            text-transform: uppercase;
        }
        .role-analyst { background: #e0f2fe; color: #0369a1; }
        .role-developer { background: #f0f9ff; color: #075985; border: 1px solid #bae6fd; }
        .role-qa { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }

        ::ng-deep .error-snackbar {
            background-color: #ef4444 !important;
            color: white !important;
        }
        ::ng-deep .warning-snackbar {
            background-color: #f97316 !important;
            color: white !important;
        }
    `]
})
export class KanbanBoardComponent implements OnInit {
    @Input() projectId!: string;

    private _requirementService = inject(SdlcRequirementService);
    private _snackBar = inject(MatSnackBar);

    columns = [
        { id: 'pending' as RequirementStatus, title: 'Pendientes', items: [] as SdlcRequirement[] },
        { id: 'in-progress' as RequirementStatus, title: 'En Progreso', items: [] as SdlcRequirement[] },
        { id: 'in-review' as RequirementStatus, title: 'En Revisión', items: [] as SdlcRequirement[] },
        { id: 'approved' as RequirementStatus, title: 'Completado', items: [] as SdlcRequirement[] }
    ];

    ngOnInit(): void {
        this.loadRequirements();
    }

    loadRequirements(): void {
        this._requirementService.getRequirementsByProject(this.projectId).subscribe(requirements => {
            this.columns.forEach(col => {
                col.items = requirements.filter(r => r.status === col.id);
            });
        });
    }

    drop(event: CdkDragDrop<SdlcRequirement[]>, columnId: RequirementStatus): void {
        if (event.previousContainer === event.container) {
            moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
        } else {
            const requirement = event.previousContainer.data[event.previousIndex];
            
            // Check for dependencies before moving
            this._requirementService.validateStatusChange(requirement.id, columnId).subscribe(result => {
                if (!result.allowed) {
                    // Blocked movement
                    this._snackBar.open(result.message || 'Movimiento bloqueado', 'Cerrar', {
                        duration: 5000,
                        panelClass: ['error-snackbar']
                    });
                    return;
                }

                if (result.message && result.type === 'warning') {
                    // Warning but allowed
                    this._snackBar.open(result.message, 'Entendido', {
                        duration: 4000,
                        panelClass: ['warning-snackbar']
                    });
                }

                // Move item visually
                transferArrayItem(
                    event.previousContainer.data,
                    event.container.data,
                    event.previousIndex,
                    event.currentIndex
                );

                // Update on server
                this._requirementService.updateRequirement(requirement.id, { status: columnId }).subscribe();
            });
        }
    }

    getPriorityClass(priority: string): string {
        return `priority-${priority}`;
    }

    getPriorityLabel(priority: string): string {
        const labels: any = {
            critical: 'Crítica',
            high: 'Alta',
            medium: 'Media',
            low: 'Baja'
        };
        return labels[priority] || priority;
    }

    getRoleClass(role: string): string {
        return `role-${role || 'developer'}`;
    }

    getRoleLabel(role: string): string {
        const labels: any = {
            analyst: 'Analista',
            developer: 'Dev',
            qa: 'QA'
        };
        return labels[role] || role;
    }
}
