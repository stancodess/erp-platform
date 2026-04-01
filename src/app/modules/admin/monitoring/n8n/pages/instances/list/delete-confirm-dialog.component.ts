import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-n8n-delete-confirm-dialog',
    standalone: true,
    imports: [MatButtonModule, MatDialogModule, MatIconModule],
    template: `
        <div class="p-6">
            <div class="flex items-center gap-3">
                <div class="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
                    <mat-icon class="text-red-600 dark:text-red-400" [svgIcon]="'heroicons_outline:exclamation-triangle'"></mat-icon>
                </div>
                <h2 class="text-lg font-semibold">Eliminar instancia</h2>
            </div>
            <p class="text-secondary mt-4 text-sm">
                ¿Estás seguro de que deseas eliminar la instancia <strong class="text-default">{{ data.name }}</strong>?
                Esta acción no se puede deshacer.
            </p>
            <div class="mt-6 flex justify-end gap-3">
                <button mat-stroked-button [mat-dialog-close]="false">Cancelar</button>
                <button mat-flat-button color="warn" [mat-dialog-close]="true">Eliminar</button>
            </div>
        </div>
    `,
})
export class N8nDeleteConfirmDialogComponent {
    constructor(
        public dialogRef: MatDialogRef<N8nDeleteConfirmDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: { name: string }
    ) {}
}
