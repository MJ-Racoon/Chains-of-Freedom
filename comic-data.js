// =====================================
// 📚 CHAPTER DATENBANK
// =====================================

console.log("comic-data.js loaded");


const COMIC_INFO = {

  latestChapter: 3,
  latestEpisode: 17,

  latestArc: 1

};

window.COMIC_INFO = COMIC_INFO;



const CHAPTERS = {

  "1": {
  titleEN: "A Dangerous Prayer",
  titleDE: "Ein gefährliches Gebet",

  arc: 1,

  folderEN: "Arc 1/Chapter 1",

  folderDE: "Arc 1/Chapter 1",

  previous: "prologue",
  next: 2,



    episodes: [
      { number: 1, startPage: 1, endPage: 7 },
      { number: 2, startPage: 8, endPage: 11 },
      { number: 3, startPage: 12, endPage: 17 },
      { number: 4, startPage: 18, endPage: 20 },
      { number: 5, startPage: 21, endPage: 23 },
      { number: 6, startPage: 24, endPage: 25 },
      { number: 7, startPage: 26, endPage: 28 },
    ]
  },


   "2": {
  titleEN: "Irresistable Envalope",
  titleDE: "Ein betörender Brief",

  arc: 1,

  folderEN: "Arc 1/Chapter 2",

  folderDE: "Arc 1/Chapter 2",

  previous: 1,
  next: 3,


    episodes: [
      { number: 8, startPage: 1, endPage: 2 },
      { number: 9, startPage: 3, endPage: 5 },
      { number: 10, startPage: 6, endPage: 7 },
      { number: 11, startPage: 8, endPage: 10 },
      { number: 12, startPage: 11, endPage: 14 },
      { number: 13, startPage: 15, endPage: 19 },
      { number: 14, startPage: 20, endPage: 23 },
    ]
  },


  
   "3": {
  titleEN: "Black sheep at family dinner",
  titleDE: "Das schwarze Schaf beim Familienessen",

  arc: 1,

  folderEN: "Arc 1/Chapter 3",

  folderDE: "Arc 1/Chapter 3",

  previous: 2,
  next: 3,

  latestEpisode: 17,

    episodes: [
      { number: 15, startPage: 1, endPage: 6 },
      { number: 16, startPage: 7, endPage: 13 },
      { number: 17, startPage: 14, endPage: 20 },
    ]
  },

};
