import { Component, OnInit, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
    AbstractControl,
    FormBuilder,
    ReactiveFormsModule,
    ValidationErrors,
    Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ConnectionTestResult, MonitoringInstance } from '../../../models/n8n-monitoring.types';
import { MonitoringInstanceService } from '../../../services/monitoring-instance.service';

@Component({
    selector: 'app-n8n-instance-form',
    standalone: true,
    imports: [
        NgClass,
        RouterLink,
        ReactiveFormsModule,
        MatButtonModule,
        MatCheckboxModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatSlideToggleModule,
        MatSnackBarModule,
        MatTooltipModule,
    ],
    templateUrl: './instance-form.component.html',
})
export class N8nInstanceFormComponent implements OnInit {
    private _fb = inject(FormBuilder);
    private _instanceSvc = inject(MonitoringInstanceService);
    private _snackBar = inject(MatSnackBar);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);

    isEdit = false;
    instanceId: string | null = null;
    isSaving = false;
    isTesting = false;
    testResult: ConnectionTestResult | null = null;
    showApiKey = false;

    form = this._fb.group({
        name: ['', [Validators.required, Validators.minLength(3)]],
        baseUrl: ['', [Validators.required, this._urlValidator]],
        apiKey: ['', [Validators.required]],
        environment: ['production', Validators.required],
        description: [''],
        isActive: [true],
        autoSync: [true],
        syncIntervalMinutes: [10, [Validators.required, Validators.min(1), Validators.max(1440)]],
    });

    ngOnInit(): void {
        this.instanceId = this._route.snapshot.paramMap.get('id');
        this.isEdit = !!this.instanceId && this._route.snapshot.data['mode'] === 'edit';

        if (this.isEdit && this.instanceId) {
            this._instanceSvc.getInstance(this.instanceId).subscribe({
                next: (instance) => this._patchForm(instance),
                error: () => this._snackBar.open('Error al cargar la instancia.', 'Cerrar', { duration: 3000 }),
            });
        }
    }

    private _patchForm(instance: MonitoringInstance): void {
        this.form.patchValue({
            name: instance.name,
            baseUrl: instance.baseUrl,
            apiKey: instance.apiKey,
            environment: instance.environment,
            description: instance.description,
            isActive: instance.isActive,
            autoSync: instance.autoSync,
            syncIntervalMinutes: instance.syncIntervalMinutes,
        });
    }

    onSubmit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.isSaving = true;
        const value = this.form.value as any;

        const operation = this.isEdit && this.instanceId
            ? this._instanceSvc.updateInstance(this.instanceId, value)
            : this._instanceSvc.createInstance(value);

        operation.subscribe({
            next: (saved) => {
                this.isSaving = false;
                const msg = this.isEdit ? 'Instancia actualizada correctamente.' : 'Instancia creada correctamente.';
                this._snackBar.open(msg, 'Cerrar', { duration: 3000 });
                this._router.navigate(['/monitoring/n8n/instances', saved.id]);
            },
            error: (err) => {
                this.isSaving = false;
                this._snackBar.open(err.message ?? 'Error al guardar la instancia.', 'Cerrar', { duration: 5000 });
            },
        });
    }

    testConnection(): void {
        if (!this.instanceId && !this.form.value.baseUrl) {
            this._snackBar.open('Ingresa la URL base primero.', 'Cerrar', { duration: 3000 });
            return;
        }
        this.isTesting = true;
        this.testResult = null;
        const id = this.instanceId ?? 'preview';
        this._instanceSvc.testConnection(id).subscribe({
            next: (result) => {
                this.isTesting = false;
                this.testResult = result;
            },
            error: () => {
                this.isTesting = false;
                this._snackBar.open('Error al probar la conexión.', 'Cerrar', { duration: 3000 });
            },
        });
    }

    private _urlValidator(control: AbstractControl): ValidationErrors | null {
        const val = control.value as string;
        if (!val) return null;
        try {
            new URL(val);
            return null;
        } catch {
            return { invalidUrl: true };
        }
    }
}
