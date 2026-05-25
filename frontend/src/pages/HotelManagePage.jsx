import { useCallback, useEffect, useMemo, useState } from 'react';
import { NavHashLink } from '../context/RouteContext';
import HotelRoomCard from '../components/HotelRoomCard';
import RoomFormPanel from '../components/RoomFormPanel';
import {
  createRoom,
  deleteRoom,
  fetchAllRoomsAdmin,
  getErrorMessage,
  updateRoom,
} from '../api/roomApi';
import { useToastContext } from '../context/ToastContext';

const EMPTY_FORM = {
  roomNumber: '',
  type: 'STANDARD',
  displayName: '',
  description: '',
  imageKey: 'garden',
  active: true,
};

export default function HotelManagePage() {
  const { showToast } = useToastContext();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [editingNumber, setEditingNumber] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState('ALL');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setRooms(await fetchAllRoomsAdmin());
    } catch (err) {
      showToast('error', getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const stats = useMemo(() => {
    const active = rooms.filter((r) => r.active).length;
    return {
      total: rooms.length,
      active,
      inactive: rooms.length - active,
    };
  }, [rooms]);

  const filtered = useMemo(() => {
    if (filter === 'ACTIVE') return rooms.filter((r) => r.active);
    if (filter === 'INACTIVE') return rooms.filter((r) => !r.active);
    return rooms;
  }, [rooms, filter]);

  function openCreate() {
    setEditingNumber(null);
    setForm({ ...EMPTY_FORM });
    setShowForm(true);
  }

  function openEdit(room) {
    setEditingNumber(room.roomNumber);
    setForm({
      roomNumber: room.roomNumber,
      type: room.type,
      displayName: room.displayName,
      description: room.description,
      imageKey: room.imageKey,
      active: room.active,
    });
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingNumber(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingNumber) {
        await updateRoom(editingNumber, form);
        showToast('success', `Habitación ${form.roomNumber} actualizada en el catálogo`);
      } else {
        await createRoom(form);
        showToast('success', `Habitación ${form.roomNumber} publicada para clientes`);
      }
      closeForm();
      load();
    } catch (err) {
      showToast('error', getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(roomNumber) {
    if (!window.confirm(`¿Eliminar habitación ${roomNumber}? Si tiene reservas se desactivará.`)) return;
    try {
      await deleteRoom(roomNumber);
      showToast('success', `Habitación ${roomNumber} eliminada`);
      load();
    } catch (err) {
      showToast('error', getErrorMessage(err));
    }
  }

  async function handleToggleActive(room) {
    try {
      await updateRoom(room.roomNumber, {
        roomNumber: room.roomNumber,
        type: room.type,
        displayName: room.displayName,
        description: room.description,
        imageKey: room.imageKey,
        active: !room.active,
      });
      showToast('success', room.active ? 'Habitación oculta del catálogo' : 'Habitación visible para clientes');
      load();
    } catch (err) {
      showToast('error', getErrorMessage(err));
    }
  }

  return (
    <main className="main-content page page--hotel-manage">
      <header className="hotel-manage-hero">
        <div>
          <p className="section-eyebrow">Área del hotel</p>
          <h1 className="page-title">Gestión de habitaciones</h1>
          <p className="page-desc">
            Agregue, edite o retire habitaciones. Los huéspedes las ven al instante en el catálogo público.
          </p>
        </div>
        <div className="hotel-manage-hero__actions">
          <NavHashLink to="/habitaciones" className="btn btn-secondary">
            Ver catálogo (clientes)
          </NavHashLink>
          <NavHashLink to="/historial" className="btn btn-secondary">Ver reservas de clientes</NavHashLink>
          <button type="button" className="btn btn-decameron-search" onClick={openCreate}>
            + Agregar habitación
          </button>
        </div>
      </header>

      <div className="hotel-manage-stats">
        <div className="hotel-stat">
          <span className="hotel-stat__value">{stats.total}</span>
          <span className="hotel-stat__label">Total registradas</span>
        </div>
        <div className="hotel-stat hotel-stat--on">
          <span className="hotel-stat__value">{stats.active}</span>
          <span className="hotel-stat__label">Visibles para clientes</span>
        </div>
        <div className="hotel-stat hotel-stat--off">
          <span className="hotel-stat__value">{stats.inactive}</span>
          <span className="hotel-stat__label">Ocultas</span>
        </div>
      </div>

      <div className="hotel-manage-toolbar">
        <label>
          Filtrar
          <select className="input" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="ALL">Todas</option>
            <option value="ACTIVE">Publicadas</option>
            <option value="INACTIVE">Ocultas</option>
          </select>
        </label>
        <button type="button" className="btn btn-text" onClick={load} disabled={loading}>
          {loading ? 'Actualizando…' : 'Actualizar lista'}
        </button>
      </div>

      {loading && rooms.length === 0 ? (
        <p className="hotel-manage-loading">Cargando habitaciones del hotel…</p>
      ) : filtered.length === 0 ? (
        <div className="hotel-manage-empty">
          <h2>Sin habitaciones en esta vista</h2>
          <p>Agregue la primera habitación para que sus clientes puedan reservar en línea.</p>
          <button type="button" className="btn btn-decameron-search" onClick={openCreate}>
            + Agregar primera habitación
          </button>
        </div>
      ) : (
        <div className="hotel-manage-grid">
          {filtered.map((room) => (
            <HotelRoomCard
              key={room.roomNumber}
              room={room}
              onEdit={openEdit}
              onDelete={handleDelete}
              onToggleActive={handleToggleActive}
            />
          ))}
        </div>
      )}

      {showForm && (
        <RoomFormPanel
          form={form}
          editingNumber={editingNumber}
          saving={saving}
          onChange={setForm}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      )}
    </main>
  );
}
