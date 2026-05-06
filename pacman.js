const canvas = document.getElementById('pacMan');
const kim = canvas.getContext('2d');

const s = 5;

function actwo(x, y, w, h, color) {
  kim.fillStyle = color; //Set the State[cite: 1]
  kim.fillRect(x * s, y * s, w * s, h * s);
}

//ROW 0-1: Top of head
actwo(6, 0, 8, 2, 'red');

//ROW 2-3: Head widens
actwo(4, 2, 12, 2, 'red');

//ROW 4-5: Full width body starts
actwo(2, 4, 16, 2, 'red');

//ROW 4-5: Eyes
actwo(3, 4, 3, 3, 'black');   // left eye
actwo(10, 4, 3, 3, 'black');  // right eye

//ROW 4-5: Eye whites
actwo(5, 5, 1, 1, 'white');   // left shine
actwo(12, 5, 1, 1, 'white');  // right shine

// ROW 6-7: Lower body
actwo(2, 6, 16, 2, 'red');

//ROW 8-9: Waist
actwo(2, 8, 16, 2, 'red');

//ROW 10-11: Bottom body
actwo(2, 10, 16, 2, 'red');

//ROW 12-13: Feet row
actwo(2, 12, 4, 3, 'red');    // left foot
actwo(8, 12, 4, 3, 'red');    // middle foot
actwo(14, 12, 4, 3, 'red');   // right foot