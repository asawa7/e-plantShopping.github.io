import snakePlantImg from '../assets/plants/snake-plant.svg';
import spiderPlantImg from '../assets/plants/spider-plant.svg';
import lavenderImg from '../assets/plants/lavender.svg';
import jasmineImg from '../assets/plants/jasmine.svg';
import aloeVeraImg from '../assets/plants/aloe-vera.svg';
import peaceLilyImg from '../assets/plants/peace-lily.svg';

export const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: snakePlantImg,
        description: 'Produces oxygen at night and filters indoor air pollutants effortlessly.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image: spiderPlantImg,
        description: 'Resilient trailing foliage that removes formaldehyde and xylene from rooms.',
        cost: '$12',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image: lavenderImg,
        description: 'Calming floral aroma ideal for sunny windowsills and restful spaces.',
        cost: '$20',
      },
      {
        name: 'Jasmine',
        image: jasmineImg,
        description: 'Sweet-scented white blossoms that bring natural fragrance indoors.',
        cost: '$18',
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        name: 'Aloe Vera',
        image: aloeVeraImg,
        description: 'Drought-tolerant succulent known for its soothing gel and easy care.',
        cost: '$14',
      },
      {
        name: 'Peace Lily',
        image: peaceLilyImg,
        description: 'Thrives in low light with elegant white blooms and glossy leaves.',
        cost: '$22',
      },
    ],
  },
];
