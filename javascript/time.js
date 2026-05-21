// 1. Data mentah (State)
let sisaDetik = 1500; 
let timerId = null;

// 2. Mesin pengubah format (Logika murni)
function updateTampilan() {
    const menit = Math.floor(sisaDetik / 60);
    const detik = sisaDetik % 60;

    const m = menit.toString().padStart(2, '0');
    const d = detik.toString().padStart(2, '0');

    console.log(`Waktu saat ini: ${m}:${d}`);
}

// 3. Mesin hitung mundur
function mulaiHitung() {
    timerId = setInterval(() => {
        sisaDetik--; 
        updateTampilan(); 

        if (sisaDetik <= 0) {
            clearInterval(timerId);
            console.log("udah boleh istirahat");
        }
    }, 1000);
}

// Jalankan mesinnya
mulaiHitung();