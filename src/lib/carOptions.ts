export const MAKES = [
  'Alfa Romeo', 'Aston Martin', 'Austin-Healey', 'Bentley', 'BMW', 'Buick',
  'Cadillac', 'Chevrolet', 'Chrysler', 'Citroën', 'Datsun', 'DeSoto', 'Dodge',
  'Ferrari', 'Fiat', 'Ford', 'Hudson', 'Jaguar', 'Jeep', 'Lamborghini',
  'Lancia', 'Lincoln', 'Maserati', 'Mercedes-Benz', 'MG', 'Morgan', 'Nash',
  'Oldsmobile', 'Packard', 'Plymouth', 'Pontiac', 'Porsche', 'Renault',
  'Rolls-Royce', 'Studebaker', 'Triumph', 'Volkswagen', 'Volvo'
];

export const BODY_STYLES = [
  'Convertible', 'Coupe', 'Sedan', 'Wagon', 'Roadster', 'Cabriolet',
  'Hardtop', 'Pickup Truck', 'Limousine', 'Sport Coupe', 'Targa', 'Phaeton'
];

export const TRANSMISSIONS = [
  '3-Speed Manual', '4-Speed Manual', '5-Speed Manual', '6-Speed Manual',
  '2-Speed Automatic', '3-Speed Automatic', '4-Speed Automatic'
];

export const DRIVETRAINS = ['RWD', 'FWD', 'AWD', '4WD'];

export const FUEL_TYPES = ['Gasoline', 'Diesel', 'Electric', 'Hybrid'];

export const CYLINDERS = ['4', '6', '8', '12', '16'];

export const CONDITIONS = ['Concours', 'Excellent', 'Good', 'Fair', 'Project Car', 'Restored', 'Original'];

export const TITLE_STATUSES = ['Clean', 'Salvage', 'Rebuilt', 'Bill of Sale', 'Antique', 'Historic'];

export const FEATURES = [
  'Original Engine', 'Matching Numbers', 'Restored', 'Documented History',
  'Leather Interior', 'Wood Dashboard', 'Chrome Bumpers', 'Whitewall Tires',
  'Wire Wheels', 'Radio Delete', 'Original Radio', 'Power Windows',
  'Power Steering', 'Power Brakes', 'A/C', 'Heater', 'Convertible Top',
  'Hardtop Included', 'Service Records', 'Owner\u2019s Manual', 'Tool Kit'
];

export const YEARS: number[] = (() => {
  const arr: number[] = [];
  for (let y = 1995; y >= 1900; y--) arr.push(y);
  return arr;
})();
