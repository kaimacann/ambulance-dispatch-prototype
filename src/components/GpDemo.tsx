/**
 * src/components/GpDemo.tsx
 * Interactive GP triage form and its local referral timer demo.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { useEffect, useState } from 'react';
import { clearLegacyPatientQueue, createPatientRecord, persistPatient } from '../lib/patients';
import { symptomScore } from '../lib/symptoms';

// COMPONENTS
import { Label } from '@terra-symposium/styling/ui';
import { Button, Input, Select, Surface, ToggleButton } from './ui/controls';

// DATA
import { EMPTY_PATIENT_DETAILS } from '../lib/patients';
import { SYMPTOMS } from '../lib/symptoms';

// TYPES
import type { PatientDetails } from '../lib/patients';

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

const GRID_GAP_1_CLASS = 'grid gap-1';
const TEXT_SM_FONT_MEDIUM_LEADING_NONE_TEXT_PRIMARY_11_CLASS = 'text-sm font-medium leading-none text-primary-11';

/**
 * Renders the interactive GP triage form and its local referral timer demo.
 *
 * @returns The triage interface after client hydration, or `null` during server rendering.
 */
export default function GpDemo(): React.JSX.Element | null {
	const [isMounted, setIsMounted] = useState(false);
	const [selSymptoms, setSelSymptoms] = useState<string[]>([]);
	const [seconds, setSeconds] = useState(0);
	const [formData, setFormData] = useState<PatientDetails>(EMPTY_PATIENT_DETAILS);

	useEffect(() => {
		clearLegacyPatientQueue(() => window.localStorage);
		setIsMounted(true);
	}, []);

	useEffect(() => {
		// hygiene-ignore single-use -- Keep the interval handle for cleanup when this effect unmounts.
		const timer = setInterval(() => {
			setSeconds(curr => curr + 1);
		}, 1000);
		return () => clearInterval(timer);
	}, []);

	const handleFormChange = (key: keyof PatientDetails, val: string) => {
		setFormData(prev => ({ ...prev, [key]: val }));
	};

	const toggleSymptom = (id: string) => {
		setSelSymptoms(prev => (prev.includes(id) ? prev.filter(symptom => symptom !== id) : [...prev, id]));
	};

	if (!isMounted) return null;

	return (
		<div className='mx-auto flex w-full max-w-3xl flex-col'>
			<Surface variant='secondary-tonal' className='mb-6 flex items-start gap-3 rounded-lg p-4'>
				<svg className='mt-0.5 size-5 shrink-0' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' aria-hidden='true'>
					<circle cx='12' cy='12' r='9' />
					<path d='M12 11v5m0-8h.01' strokeLinecap='round' />
				</svg>
				<p className='text-sm font-medium'>For patients in critical condition, transfer the patient information to emergency services for prompt service.</p>
			</Surface>
			<Surface variant='primary-tonal' className='flex flex-col overflow-auto rounded-xl shadow-sm'>
				<div className='flex flex-col space-y-1.5 p-6 pb-0 pt-4'>
					<h1 className='m-0 text-base font-semibold leading-none tracking-tight'>Patient Info</h1>
				</div>
				<div className='space-y-8 p-6 text-base'>
					<div className='grid grid-cols-2 gap-2'>
						{(
							[
								['First Name', 'firstName', 'text', 'Jane'],
								['Last Name', 'lastName', 'text', 'Doe'],
								['Phone Number', 'phone', 'tel', '(555) 123-4567'],
								['Location', 'location', 'text', '123 Main St'],
							] as const
						).map(([desc, fieldKey, fieldType, fieldPlaceholder]) => (
							<div key={fieldKey} className={GRID_GAP_1_CLASS}>
								<Label className={TEXT_SM_FONT_MEDIUM_LEADING_NONE_TEXT_PRIMARY_11_CLASS} htmlFor={`field-${fieldKey}`}>
									{desc}
								</Label>
								<Input id={`field-${fieldKey}`} type={fieldType} placeholder={fieldPlaceholder} value={formData[fieldKey]} onChange={event => handleFormChange(fieldKey, event.currentTarget.value)} />
							</div>
						))}
						<div className={GRID_GAP_1_CLASS}>
							<Label className={TEXT_SM_FONT_MEDIUM_LEADING_NONE_TEXT_PRIMARY_11_CLASS} htmlFor='field-gender'>
								Gender
							</Label>
							<Select id='field-gender' value={formData.gender} onChange={event => handleFormChange('gender', event.currentTarget.value)}>
								<option value=''>Select...</option>
								<option value='Male'>Male</option>
								<option value='Female'>Female</option>
								<option value='Other'>Other</option>
								<option value='Prefer not to specify'>Prefer not to specify</option>
							</Select>
						</div>
						<div className={GRID_GAP_1_CLASS}>
							<Label className={TEXT_SM_FONT_MEDIUM_LEADING_NONE_TEXT_PRIMARY_11_CLASS} htmlFor='field-age'>
								Age
							</Label>
							<Input id='field-age' type='number' placeholder='52' value={formData.age} onChange={event => handleFormChange('age', event.currentTarget.value)} />
						</div>
					</div>

					<div className='space-y-3 pt-2'>
						<p className='text-sm font-medium text-current/80'>Reported Symptoms (Select 1 or more)</p>
						<div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
							{SYMPTOMS.map(symptom => (
								<ToggleButton
									key={symptom.id}
									aria-pressed={selSymptoms.includes(symptom.id)}
									onClick={() => toggleSymptom(symptom.id)}
									variant='primary-tonal'
									size='sm'
									className='w-full flex-col items-start space-y-1'
								>
									<span className='font-medium'>{symptom.gpLabel}</span>
								</ToggleButton>
							))}
						</div>
					</div>

					<div className='pt-2'>
						<Button
							onClick={() => {
								persistPatient(() => window.sessionStorage, createPatientRecord(crypto.randomUUID(), formData, symptomScore(selSymptoms), seconds));
								alert('Patient information transferred to Emergency Dispatch.');
							}}
							variant='destructive'
							size='lg'
							className='w-full'
						>
							Refer to Ambulance Dispatch
						</Button>
					</div>
				</div>
			</Surface>
		</div>
	);
}
