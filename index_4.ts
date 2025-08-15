import promptSync from 'prompt-sync';
import bands from './bandsDiff.json';

type MusicBand = {
  name: string;
  genre: string;
  members: BandMember[];
  originCountry: string;
  foundedYear: number;
  isStillActive: boolean;
  albums: Album[];
};

type BandMember = {
  name: string;
  instrument: string;
  birthYear: number;
  joinedYear: number;
  leftYear?: number; 
};

type Album = {
  title: string;
  releaseYear: number;
  tracks: Track[];
};

type Track = {
  title: string;
  durationInSeconds: number;
};


//1
 /*
const trackCount = bands.reduce((sum, track) => sum + (track.trackCount || 0), 0);
console.log('All balance: ' + trackCount);*/

//3
const bandsPeople = bands.flatMap(band => band.members || []);
console.log('Об’єкти учасників гуртів:', bandsPeople);

//4
const membersBornAfter1960 = bands.flatMap(band => band.members || [])
  .filter(member => member.birthYear > 1960 && member.name && member.name.trim() !== '')
  .map(member => member.name);

console.log('Імена учасників, які народились після 1960:', membersBornAfter1960);

// TASK #6
const activeBandNames = bands.filter(band => band.isStillActive)
.map(band => band.name);
console.log('Назви активних гуртів:', activeBandNames);




//TASK #7
let minTrackBand = bands[0];

for (let i = 1; i < bands.length; i++) {
  if (bands[i].trackCount < minTrackBand.trackCount) {
    minTrackBand = bands[i];
  }
}
console.log(`Ім'я: ${minTrackBand.name}`);
console.log(`Кількість треків: ${minTrackBand.trackCount}`);


//TASK #9
enum Genre {
  Rock = 'Rock',
  Pop = 'Pop',
  Jazz = 'Jazz',
  Metal = 'Metal',
  Classical = 'Classical',
  HipHop = 'HipHop',
  Electronic = 'Electronic',
}


enum Instrument {
  Guitar = 'Guitar',
  Bass = 'Bass',
  Drums = 'Drums',
  Vocals = 'Vocals',
  Keyboard = 'Keyboard',
  Trumpet = 'Trumpet',
  Saxophone = 'Saxophone',
}

function stringToGenre(str: string): string | null {
  if (str === 'Rock') return 'Rock';
  if (str === 'Pop') return 'Pop';
  if (str === 'Jazz') return 'Jazz';
  if (str === 'Metal') return 'Metal';
  if (str === 'Classical') return 'Classical';

  return null;
}

console.log(stringToGenre('Rock'));      
console.log(stringToGenre('Pop'));       
console.log(stringToGenre('Classical')); 


// TASK #10
const longTracks = bands
  .flatMap(band => band.albums || [])
  .flatMap(album => album.tracks || [])
  .filter(track => track && track.durationInSeconds > 300);

console.log('Пісні тривалістю більше 300 секунд:', longTracks);


// TASK #11
const longTrackTitles = bands
  .flatMap(band => band.albums ?? [])
  .flatMap(album => album.tracks ?? [])
  .filter(track => track?.title && track.durationInSeconds! > 180)
  .map(track => track.title as string);

console.log("Назви треків з тривалістю більше трьох хвилин", longTrackTitles);


// TASK #12
const tracksAfter1991 = bands
  .flatMap(band => band.albums || [])
  .flatMap(album => album.tracks || [])
  .filter(track => track && track.releaseYear > 1991 && track.title);

console.log('Треки після 1991 року:', tracksAfter1991);


//TASK #13
const originCountry = [...new Set(bands.map(band => band.originCountry).filter(Boolean))];
console.log('Унікальні країни походження:', originCountry);



//TASK #14
const albsInfo = bands.flatMap(band => (band.albums ?? []).map(album => ({
  bandName: band.name,
  albumTitle: album.title,
  trackCount: (album.tracks ?? []).filter(track => track && track.title).length
})));

console.log("Інформація про альбоми:", albsInfo);





//TASK #15
const tracks = (bands ?? []).flatMap(band =>
  (band.albums ?? []).flatMap(album =>
    (album.tracks ?? []).filter(track => track && track.durationInSeconds)
  )
);
const sortedTracks = tracks.slice().sort((trackA, trackB) => trackB.durationInSeconds - trackA.durationInSeconds);
console.log("Відсортовані треки за тривалістю:", sortedTracks);



// TASK #16
const activeMusicians = bands
  .flatMap(band => band.members || [])
  .filter(member => member && member.leftYear === undefined && member.name)
  .map(member => member.name);

console.log('Музиканти, які ще в гурті:', activeMusicians);



//TASK #18
const songsWithRoad = bands
  .flatMap(band => band.albums || [])
  .flatMap(album => album.tracks || [])
  .filter(track => track.title && track.title.includes && track.title.includes('Road'))
  .map(track => track.title);

console.log(songsWithRoad);




//TASK #19
const bandTrackCounts: { [bandName: string]: number } = {};

for (const band of bands) {
  if (band.name && typeof band.trackCount === 'number') {
    bandTrackCounts[band.name] = band.trackCount;
  }
}
console.log(bandTrackCounts);



 //TASK #21
const bandsCopy = bands.slice();  
const reversedBands = bandsCopy.reverse();  
const lastRockBand = reversedBands.find(band => band.genre === "Rock");
console.log('Останній гурт у жанрі Rock:', lastRockBand?.name);