const STEPS = [
  { id: 1, label: 'Habitación' },
  { id: 2, label: 'Datos' },
  { id: 3, label: 'Confirmación' },
];

export default function BookingSteps({ current = 2 }) {
  return (
    <ol className="booking-steps" aria-label="Pasos de reserva">
      {STEPS.map((step) => {
        const state =
          step.id < current ? 'done' : step.id === current ? 'active' : 'pending';
        return (
          <li key={step.id} className={`booking-step booking-step--${state}`}>
            <span className="booking-step-num" aria-hidden="true">
              {step.id < current ? '✓' : step.id}
            </span>
            <span className="booking-step-label">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
