import servicePorter from '../assets/service-porter.webp';
import serviceFood from '../assets/service-food.webp';
import serviceGrocery from '../assets/service-grocery.webp';
import serviceWheelchair from '../assets/service-wheelchair.webp';
import serviceMedicine from '../assets/service-medicine.webp';
import serviceParcelDelivery from '../assets/service-parcel-delivery.webp';

export const SERVICE_IMAGES = {
  'coolie-porter-booking': {
    src: servicePorter,
    alt: 'Indian railway porter pushing a loaded luggage trolley past waiting passengers beside a blue coach',
    position: 'object-[50%_22%]',
  },
  'food-on-seat': {
    src: serviceFood,
    alt: 'Fresh Indian meal tray served inside a railway passenger coach beside the window',
    position: 'object-center',
  },
  'grocery-travel-essentials': {
    src: serviceGrocery,
    alt: 'Daily-use travel essentials packed neatly on a train window tray table',
    position: 'object-center',
  },
  'wheelchair-assistance': {
    src: serviceWheelchair,
    alt: 'Station attendant gently assisting a smiling senior Indian passenger in a wheelchair along a sunlit platform',
    position: 'object-[50%_20%]',
  },
  'medicine-request': {
    src: serviceMedicine,
    alt: 'Minimalist cream and green travel care pouch beside a steel water bottle on a sunlit train tray table',
    position: 'object-center',
  },
  'parcel-pickup-and-drop': {
    src: serviceParcelDelivery,
    alt: 'Delivery associate handing a sealed cardboard parcel box to a smiling recipient at an Indian home doorstep',
    position: 'object-[50%_22%]',
  },
};
