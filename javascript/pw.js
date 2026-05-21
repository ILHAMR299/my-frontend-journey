let password;
let percobaan = 0;
const maxPercobaan = 3;

do {
  password = prompt('Masukkan password:');
  percobaan++;

  if (password === 'SUBIANT0') {
    console.log('Login berhasil!');
    break;
  } else {
    console.log('Password salah!');
  }
} while (percobaan < maxPercobaan);

if (password !== 'SUBIANTO') {
  console.log('Kesempatan habis. Akses ditolak.');
}
