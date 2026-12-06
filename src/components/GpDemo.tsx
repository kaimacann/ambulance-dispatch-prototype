/**
 * src/components/GpDemo.tsx
 *
 * Demonstrates patient intake and local referral timing in the GP interface.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

import { useEffect, useState } from 'react';
import { clearLegacyPatientQueue, createPatientRecord, EMPTY_PATIENT_DETAILS, persistPatient, type PatientDetails } from '../lib/patients';
import { SYMPTOMS, symptomScore } from '../lib/symptoms';
import { Button, Input, Select, Surface, ToggleButton } from './ui/controls';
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
		const timer = setInterval(() => {
			setSeconds(current => current + 1);
		}, 1000);
		return () => clearInterval(timer);
	}, []);

	const handleFormChange = (key: keyof PatientDetails, value: string) => {
		setFormData(previous => ({ ...previous, [key]: value }));
	};

	const toggleSymptom = (id: string) => {
		setSelSymptoms(previous => (previous.includes(id) ? previous.filter(symptom => symptom !== id) : [...previous, id]));
	};

	const calcdScore = symptomScore(selSymptoms);

	const savePatient = () => {
		persistPatient(() => window.sessionStorage, createPatientRecord(crypto.randomUUID(), formData, calcdScore, seconds));
	};

	if (!isMounted) return null;

	const handleGpReferral = () => {
		savePatient();
		alert('Patient information transferred to Emergency Dispatch.');
	};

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
						).map(([description, fieldKey, fieldType, fieldPlaceholder]) => (
							<div key={fieldKey} className={GRID_GAP_1_CLASS}>
								<label className={TEXT_SM_FONT_MEDIUM_LEADING_NONE_TEXT_PRIMARY_11_CLASS} htmlFor={`field-${fieldKey}`}>
									{description}
								</label>
								<Input id={`field-${fieldKey}`} type={fieldType} placeholder={fieldPlaceholder} value={formData[fieldKey]} onChange={event => handleFormChange(fieldKey, event.currentTarget.value)} />
							</div>
						))}
						<div className={GRID_GAP_1_CLASS}>
							<label className={TEXT_SM_FONT_MEDIUM_LEADING_NONE_TEXT_PRIMARY_11_CLASS} htmlFor='field-gender'>
								Gender
							</label>
							<Select id='field-gender' value={formData.gender} onChange={event => handleFormChange('gender', event.currentTarget.value)}>
								<option value=''>Select...</option>
								<option value='Male'>Male</option>
								<option value='Female'>Female</option>
								<option value='Other'>Other</option>
								<option value='Prefer not to specify'>Prefer not to specify</option>
							</Select>
						</div>
						<div className={GRID_GAP_1_CLASS}>
							<label className={TEXT_SM_FONT_MEDIUM_LEADING_NONE_TEXT_PRIMARY_11_CLASS} htmlFor='field-age'>
								Age
							</label>
							<Input id='field-age' type='number' placeholder='52' value={formData.age} onChange={event => handleFormChange('age', event.currentTarget.value)} />
						</div>
					</div>

					<div className='space-y-3 pt-2'>
						<p className='text-sm font-medium text-current/80'>Reported Symptoms (Select 1 or more)</p>
						<div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
							{SYMPTOMS.map(symptom => {
								const selected = selSymptoms.includes(symptom.id);
								return (
									<ToggleButton key={symptom.id} aria-pressed={selected} onClick={() => toggleSymptom(symptom.id)} variant='primary-tonal' size='sm' className='w-full flex-col items-start space-y-1'>
										<span className='font-medium'>{symptom.gpLabel}</span>
									</ToggleButton>
								);
							})}
						</div>
					</div>

					<div className='pt-2'>
						<Button onClick={handleGpReferral} variant='destructive' size='lg' className='w-full'>
							Refer to Ambulance Dispatch
						</Button>
					</div>
				</div>
			</Surface>
		</div>
	);
}
