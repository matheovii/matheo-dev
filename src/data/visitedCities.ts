export type VisitedCity = {
  id: string;
  name: string;
  coordinates: [number, number];
  visits: number;
  isHome?: boolean;
};

export const visitedCities: VisitedCity[] = [
  {
    id: "poznan",
    name: "Poznań",
    coordinates: [52.4064, 16.9252],
    visits: 0,
    isHome: true,
  },
  {
    id: "warszawa",
    name: "Warszawa",
    coordinates: [52.2297, 21.0122],
    visits: 6,
  },
  {
    id: "wroclaw",
    name: "Wrocław",
    coordinates: [51.1079, 17.0385],
    visits: 3,
  },
  {
    id: "katowice",
    name: "Katowice",
    coordinates: [50.2649, 19.0238],
    visits: 2,
  },
  {
    id: "szczecin",
    name: "Szczecin",
    coordinates: [53.4285, 14.5528],
    visits: 1,
  },
  {
    id: "torun",
    name: "Toruń",
    coordinates: [53.0138, 18.5984],
    visits: 4,
  },
  {
    id: "lublin",
    name: "Lublin",
    coordinates: [51.2465, 22.5684],
    visits: 1,
  },
  {
    id: "zielona-gora",
    name: "Zielona Góra",
    coordinates: [51.9356, 15.5062],
    visits: 1,
  },
  {
    id: "gdynia",
    name: "Gdynia",
    coordinates: [54.5189, 18.5305],
    visits: 1,
  },
];

export const totalCities = visitedCities.filter(
  (city) => !city.isHome
).length;

export const totalTrips = visitedCities.reduce(
  (total, city) => total + city.visits,
  0
);
