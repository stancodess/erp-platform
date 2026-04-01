import { Component, OnInit, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MonitoringSettings, ModuleHealthSummary } from '../../models/n8n-monitoring.types';
import { MonitoringSettingsService } from '../../services/monitoring-settings.service';

@Component({
    selector: 'app-n8n-settings',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatButtonModule,
        MatDividerModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatProgressSpinnerModule,
        MatSlideToggleModule,
        MatSnackBarModule,
    ],
    templateUrl: './settings.component.html',
})
export class N8nSettingsComponent implements OnInit {
    private _settingsSvc = inject(MonitoringSettingsService);
    private _snackBar = inject(MatSnackBar);
    private _fb = inject(FormBuilder);

    isLoading = true;
    isSaving = false;
    summary: ModuleHealthSummary | null = null;

    form = this._fb.group({
        autoSync: [true],
        defaultSyncIntervalMinutes: [10, [Validators.required, Validators.min(1)]],
        visualAlerts: [true],
        emailAlerts: [false],
        emailRecipients: [''],
        telegramAlerts: [false],
        telegramChatId: [''],
        alertOnWorkflowError: [true],
        alertOnInstanceOffline: [true],
        alertOnSyncFailure: [true],
        retentionDays: [30, [Validators.required, Validators.min(1)]],
        moduleEnabled: [true],
    });

    ngOnInit(): void {
        this._settingsSvc.getSettings().subscribe({
            next: (s) => {
                this.isLoading = false;
                this._patchForm(s);
            },
        });
        this._settingsSvc.getHealthSummary().subscribe(s => (this.summary = s));
    }

    private _patchForm(s: MonitoringSettings): void {
        this.form.patchValue({
            autoSync: s.autoSync,
            defaultSyncIntervalMinutes: s.defaultSyncIntervalMinutes,
            visualAlerts: s.visualAlerts,
            emailAlerts: s.emailAlerts,
            emailRecipients: s.emailRecipients.join(', '),
            telegramAlerts: s.telegramAlerts,
            telegramChatId: s.telegramChatId,
            alertOnWorkflowError: s.alertOnWorkflowError,
            alertOnInstanceOffline: s.alertOnInstanceOffline,
            alertOnSyncFailure: s.alertOnSyncFailure,
            retentionDays: s.retentionDays,
            moduleEnabled: s.moduleEnabled,
        });
    }

    onSubmit(): void {
        if (this.form.invalid) { this.form.markAllAsTouched(); return; }
        this.isSaving = true;
        const v = this.form.value as any;
        const payload: Partial<MonitoringSettings> = {
            ...v,
            emailRecipients: (v.emailRecipients as string).split(',').map((e: string) => e.trim()).filter(Boolean),
        };
        this._settingsSvc.updateSettings(payload).subscribe({
            next: () => {
                this.isSaving = false;
                this._snackBar.open('Configuración guardada correctamente.', 'Cerrar', { duration: 3000 });
            },
            error: () => {
                this.isSaving = false;
                this._snackBar.open('Error al guardar la configuración.', 'Cerrar', { duration: 3000 });
            },
        });
    }
}
