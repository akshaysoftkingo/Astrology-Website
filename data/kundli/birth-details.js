export const CITY_DATABASE = [
  { city: "New Delhi, Delhi, India", coords: "28.6139° N, 77.2090° E (IST +5:30)" },
  { city: "Mumbai, Maharashtra, India", coords: "19.0760° N, 72.8777° E (IST +5:30)" },
  { city: "Bengaluru, Karnataka, India", coords: "12.9716° N, 77.5946° E (IST +5:30)" },
  { city: "Kolkata, West Bengal, India", coords: "22.5726° N, 88.3639° E (IST +5:30)" },
  { city: "Chennai, Tamil Nadu, India", coords: "13.0827° N, 80.2707° E (IST +5:30)" },
  { city: "Varanasi, Uttar Pradesh, India", coords: "25.3176° N, 82.9739° E (IST +5:30)" },
  { city: "Jaipur, Rajasthan, India", coords: "26.9124° N, 75.7873° E (IST +5:30)" },
  { city: "Pune, Maharashtra, India", coords: "18.5204° N, 73.8567° E (IST +5:30)" },
  { city: "Ahmedabad, Gujarat, India", coords: "23.0225° N, 72.5714° E (IST +5:30)" },
  { city: "London, Greater London, United Kingdom", coords: "51.5074° N, 0.1278° W (GMT +0:00)" },
  { city: "New York, NY, United States", coords: "40.7128° N, 74.0060° W (EST -5:00)" },
];

export const MONTHS = [
  { value: "01", label: "January" },
  { value: "02", label: "February" },
  { value: "03", label: "March" },
  { value: "04", label: "April" },
  { value: "05", label: "May" },
  { value: "06", label: "June" },
  { value: "07", label: "July" },
  { value: "08", label: "August" },
  { value: "09", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" },
];

export const DAYS = Array.from({ length: 31 }, (_, i) =>
  String(i + 1).padStart(2, "0"),
);

export const currentYear = new Date().getFullYear();
export const YEARS = Array.from({ length: 85 }, (_, i) =>
  String(currentYear - i),
);
