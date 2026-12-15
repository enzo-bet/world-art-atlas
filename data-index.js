// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  painting: { n: "Famous paintings", count: 600, min: 0, person: 0, f: ["Artist", "Museum", "Movement", "Made of"] },
  sculpture: { n: "Famous sculptures", count: 516, min: 8, person: 0, f: ["Artist", "Location", "Made of"] },
  photo: { n: "Famous photographs", count: 91, min: 5, person: 0, f: ["Photographer"] },
  movement: { n: "Art movements and styles", count: 326, min: 8, person: 0, f: ["Key artists", "Followed by"] },
  museum: { n: "Art museums and galleries", count: 422, min: 15, person: 0, f: ["Located in", "Director"] },
  painter: { n: "Painters", count: 486, min: 40, person: 1, f: ["Movement", "Notable work"] },
  sculptor: { n: "Sculptors", count: 213, min: 25, person: 1, f: ["Movement", "Notable work"] },
  photographer: { n: "Photographers", count: 109, min: 25, person: 1, f: ["Notable work"] }
};
