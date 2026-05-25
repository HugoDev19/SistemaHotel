import { BookingProvider } from './context/BookingContext';
import { ToastProvider } from './context/ToastContext';
import { RouteProvider, useRoute } from './context/RouteContext';
import Layout from './layout/Layout';
import HomePage from './pages/HomePage';
import RoomsPage from './pages/RoomsPage';
import BookPage from './pages/BookPage';
import ContactPage from './pages/ContactPage';
import HotelManagePage from './pages/HotelManagePage';
import ClientReservationsPage from './pages/ClientReservationsPage';



function PageRouter() {
  const { path } = useRoute();

  let page;
  switch (path) {
    case '/habitaciones':
      page = <RoomsPage />;
      break;
    case '/admin/habitaciones':
    case '/gestion/habitaciones':
      page = <HotelManagePage />;
      break;
    case '/reservar':
      page = <BookPage />;
      break;
    case '/contacto':
      page = <ContactPage />;
      break;
    case '/historial':
      page = <ClientReservationsPage />;
      break;
    default:
      page = <HomePage />;


  }

  return (
    <div key={path} className="page-transition">
      {page}
    </div>
  );
}

export default function App() {
  return (
    <BookingProvider>
      <ToastProvider>
        <RouteProvider>
          <Layout>
            <PageRouter />
          </Layout>
        </RouteProvider>
      </ToastProvider>
    </BookingProvider>
  );
}
