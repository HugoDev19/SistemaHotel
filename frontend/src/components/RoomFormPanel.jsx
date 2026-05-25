import { IMAGE_KEYS } from '../data/imageKeys';
import { ROOM_TYPES, formatTypePrice } from '../data/roomTypes';
import RoomImage from './RoomImage';

export default function RoomFormPanel({
  form,
  editingNumber,
  saving,
  onChange,
  onSubmit,
  onCancel,
}) {
  function setField(name, value) {
    onChange({ ...form, [name]: value });
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setField(name, type === 'checkbox' ? checked : value);
  }

  return (
    <div className="room-form-panel" role="dialog" aria-labelledby="room-form-title">
      <div className="room-form-panel__backdrop" onClick={onCancel} aria-hidden="true" />
      <section className="room-form-panel__sheet">
        <header className="room-form-panel__head">
          <div>
            <p className="section-eyebrow">Gestión del hotel</p>
            <h2 id="room-form-title">{editingNumber ? `Editar habitación ${editingNumber}` : 'Agregar nueva habitación'}</h2>
            <p className="room-form-panel__sub">
              La habitación aparecerá al instante en el catálogo para sus huéspedes.
            </p>
          </div>
          <button type="button" className="room-form-panel__close" onClick={onCancel} aria-label="Cerrar">
            ×
          </button>
        </header>

        <form className="room-form-panel__form" onSubmit={onSubmit}>
          <fieldset className="room-form-fieldset">
            <legend>Tipo y tarifa (COP / noche)</legend>
            <div className="room-type-picker">
              {ROOM_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`room-type-option${form.type === t.id ? ' room-type-option--on' : ''}`}
                  onClick={() => setField('type', t.id)}
                >
                  <span className="room-type-option__label">{t.label}</span>
                  <span className="room-type-option__price">{formatTypePrice(t.id)}</span>
                  <span className="room-type-option__hint">{t.hint}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="room-form-grid">
            <label>
              Número de habitación *
              <input
                name="roomNumber"
                className="input"
                placeholder="Ej. 502"
                value={form.roomNumber}
                onChange={handleChange}
                required
                readOnly={!!editingNumber}
                disabled={!!editingNumber}
              />
            </label>
            <label className="room-form-grid--wide">
              Nombre para el huésped *
              <input
                name="displayName"
                className="input"
                placeholder="Ej. Suite Deluxe Vista Cordillera"
                value={form.displayName}
                onChange={handleChange}
                required
              />
            </label>
            <label className="room-form-grid--wide">
              Descripción *
              <textarea
                name="description"
                className="input input--area"
                rows={3}
                placeholder="Describa la habitación como la verá el cliente…"
                value={form.description}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <fieldset className="room-form-fieldset">
            <legend>Foto del catálogo</legend>
            <div className="image-key-picker">
              {IMAGE_KEYS.map((k) => (
                <button
                  key={k.id}
                  type="button"
                  className={`image-key-option${form.imageKey === k.id ? ' image-key-option--on' : ''}`}
                  onClick={() => setField('imageKey', k.id)}
                >
                  <RoomImage imageKey={k.id} displayName={k.label} variant="thumb" />
                  <span>{k.label}</span>
                </button>
              ))}
            </div>
            <div className="room-form-preview">
              <span>Vista previa — catálogo público</span>
              <RoomImage
                imageKey={form.imageKey}
                displayName={form.displayName || 'Nueva habitación'}
                roomNumber={form.roomNumber || '—'}
                variant="preview"
              />
            </div>
          </fieldset>

          <label className="room-form-active">
            <input type="checkbox" name="active" checked={form.active} onChange={handleChange} />
            Publicar en catálogo (visible para clientes)
          </label>

          <div className="room-form-actions">
            <button type="submit" className="btn btn-primary btn-primary--facade" disabled={saving}>
              {saving ? 'Guardando…' : editingNumber ? 'Guardar cambios' : 'Publicar habitación'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancelar
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
