import FormField from './FormField';

export const ROOM_OPTIONS = [
  { id: '101', label: '101 · Estándar', type: 'STANDARD' },
  { id: '102', label: '102 · Estándar', type: 'STANDARD' },
  { id: '201', label: '201 · Deluxe', type: 'DELUXE' },
  { id: '301', label: '301 · Suite', type: 'SUITE' },
];

export function getRoomType(roomNumber, catalogRooms = []) {
  const fromCatalog = catalogRooms.find((r) => r.roomNumber === roomNumber);
  if (fromCatalog?.type) return fromCatalog.type;
  return ROOM_OPTIONS.find((r) => r.id === roomNumber)?.type ?? 'STANDARD';
}

function buildRoomOptions(catalogRooms) {
  if (catalogRooms?.length > 0) {
    return catalogRooms.map((r) => ({
      id: r.roomNumber,
      label: `${r.roomNumber} · ${r.displayName}`,
      type: r.type,
    }));
  }
  return ROOM_OPTIONS;
}

export default function BookingForm({
  form,
  onChange,
  disabled,
  formId,
  errors = {},
  catalogRooms = [],
}) {
  const roomOptions = buildRoomOptions(catalogRooms);
  return (
    <div className="booking-form-grid">
      <FormField id={`${formId}-room`} label="Habitación" required>
        <select
          id={`${formId}-room`}
          name="roomNumber"
          className={`input${errors.roomNumber ? ' input--error' : ''}`}
          value={form.roomNumber}
          onChange={onChange}
          disabled={disabled}
          aria-invalid={!!errors.roomNumber}
        >
          {roomOptions.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id={`${formId}-guest`} label="Nombre del huésped" required>
        <input
          id={`${formId}-guest`}
          type="text"
          name="guestName"
          className={`input${errors.guestName ? ' input--error' : ''}`}
          value={form.guestName}
          onChange={onChange}
          disabled={disabled}
          placeholder="Ej. María Fernanda López"
          autoComplete="name"
          aria-invalid={!!errors.guestName}
        />
        {errors.guestName && <p className="field-error">{errors.guestName}</p>}
      </FormField>

      <FormField
        id={`${formId}-email`}
        label="Correo electrónico"
        hint="Enviaremos la confirmación a este correo"
        required
      >
        <input
          id={`${formId}-email`}
          type="email"
          name="guestEmail"
          className={`input${errors.guestEmail ? ' input--error' : ''}`}
          value={form.guestEmail}
          onChange={onChange}
          disabled={disabled}
          placeholder="nombre@ejemplo.co"
          autoComplete="email"
          aria-invalid={!!errors.guestEmail}
        />
        {errors.guestEmail && <p className="field-error">{errors.guestEmail}</p>}
      </FormField>

      <div className="date-row">
        <FormField id={`${formId}-in`} label="Check-in" required>
          <input
            id={`${formId}-in`}
            type="date"
            name="checkIn"
            className={`input${errors.dates ? ' input--error' : ''}`}
            value={form.checkIn}
            onChange={onChange}
            disabled={disabled}
            aria-invalid={!!errors.dates}
          />
        </FormField>
        <FormField id={`${formId}-out`} label="Check-out" required>
          <input
            id={`${formId}-out`}
            type="date"
            name="checkOut"
            className={`input${errors.dates ? ' input--error' : ''}`}
            value={form.checkOut}
            onChange={onChange}
            disabled={disabled}
            aria-invalid={!!errors.dates}
          />
        </FormField>
      </div>
      {errors.dates && <p className="field-error field-error--block">{errors.dates}</p>}
    </div>
  );
}
