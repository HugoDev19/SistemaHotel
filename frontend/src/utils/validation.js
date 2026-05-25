export function validateBookingForm(form) {
  const errors = {};

  if (!form.guestName?.trim() || form.guestName.trim().length < 3) {
    errors.guestName = 'Ingrese su nombre completo (mínimo 3 caracteres)';
  }

  const email = form.guestEmail?.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.guestEmail = 'Ingrese un correo electrónico válido';
  }

  if (!form.checkIn || !form.checkOut) {
    errors.dates = 'Seleccione fechas de entrada y salida';
  } else if (form.checkOut <= form.checkIn) {
    errors.dates = 'La salida debe ser posterior a la entrada';
  }

  return errors;
}
