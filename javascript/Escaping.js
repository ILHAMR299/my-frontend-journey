// yang biasa
let nama = "ilham";
console.log(nama);

// ini escapping string
let ilhamR = 'Ilham berkata "hari ini saya akan lawannn!!"';
console.log(ilhamR);



/* terdapat perbedaan disini mengapa pake \ adalah karena berhubungan dengan cara kerja JS itu sendiri
dia membaca kode mulai dari kiri ke kanan jadi ketika didalam "" yang menandakan kalo isi didalamnya adalah string
tapi didalam terdapat "" juga maka dia akan menjadi ambigu dan menangap bahwa itu adalah tutup dari string tersebut
maka cara mengakalinya adalah dengan menggunakan \ atau backslash, jadi dengan memakai itu, itu memberi tahu JS
bahwa "" setelahnya tidak usah ditafsirkan atau dibaca  contoh: "Ilham berkata \"jarvis tolong codingkan\"";
dan dia hanya akan mempengaruhi satu karakter setelahnya seperti \" <- maka kutip tidak akan dibaca normal
*/

let ilhamSigma = "Ilham berkata \"jarvis tolong codingkan\"";
console.log(ilhamSigma);

// \n disini artinya new line atau membuat baris baru
let jokowi = "Hari ini di jogja \nSaya akan lawan!!!!";
console.log(jokowi);


//literal string
let namaDepan = "ilham";
let namaBelakang = "Romadhon";
let umur = 19;
let namaLengkap = `${namaDepan} ${namaBelakang} ${umur}`;
console.log(namaLengkap);