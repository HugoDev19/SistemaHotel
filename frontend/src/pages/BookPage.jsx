import { useEffect } from 'react';
import MainBooking from '../components/MainBooking';
import AvailabilityChecker from '../components/AvailabilityChecker';
import DemoModeSection from '../components/DemoModeSection';
import SelectedRoomBanner from '../components/SelectedRoomBanner';
import { useBooking } from '../context/BookingContext';
import { useToastContext } from '../context/ToastContext';

export default function BookPage() {
  const {
    selectedRoom,
    selectedRoomInfo,
    setSelectedRoomInfo,
    catalogRooms,
    searchDates,
    focusBookingForm,
    setFocusBookingForm,
  } = useBooking();
  const { showToast } = useToastContext();

  useEffect(() => {
    if (selectedRoomInfo || !selectedRoom || catalogRooms.length === 0) return;
    const match = catalogRooms.find((r) => r.roomNumber === selectedRoom);
    if (match) setSelectedRoomInfo(match);
  }, [selectedRoom, selectedRoomInfo, catalogRooms, setSelectedRoomInfo]);

  useEffect(() => {
    if (!focusBookingForm) return undefined;
    setFocusBookingForm(false);
    const t = window.setTimeout(() => {
      document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(t);
  }, [focusBookingForm, setFocusBookingForm]);

  return (
    <main className="main-content page page--book">
      <header className="page-hero page-hero--slim">
        <p className="section-eyebrow">Reserva en línea</p>
        <h1 className="page-title">Confirme su estadía</h1>
        <p className="page-desc">
          Proceso seguro con confirmación inmediata. Precios en pesos colombianos (COP) con IVA del 19%.
        </p>
      </header>

      <SelectedRoomBanner room={selectedRoomInfo} />

      <MainBooking
        selectedRoom={selectedRoom}
        selectedRoomInfo={selectedRoomInfo}
        catalogRooms={catalogRooms}
        searchDates={searchDates}
        onSuccess={(r) =>
          showToast('success', `¡Listo! Reserva #${r.reservationId} confirmada. Revise su correo.`)
        }
        onError={(msg) => showToast('error', msg)}
      />

      <AvailabilityChecker
        selectedRoom={selectedRoom}
        catalogRooms={catalogRooms}
        searchDates={searchDates}
        onSuccess={() => showToast('success', 'Disponibilidad consultada correctamente')}
        onError={(msg) => showToast('error', msg)}
      />

      <DemoModeSection selectedRoom={selectedRoom} showToast={showToast} />
    </main>
  );
}
