document.getElementById('kalkulatorForm').addEventListener('submit', function (e) {
  e.preventDefault();

  var usia = parseFloat(document.getElementById('usia').value);
  var jenisKelamin = document.getElementById('jenisKelamin').value;
  var berat = parseFloat(document.getElementById('berat').value);
  var tinggi = parseFloat(document.getElementById('tinggi').value);
  var aktivitas = parseFloat(document.getElementById('aktivitas').value);

  var tinggiM = tinggi / 100;
  var bmi = berat / (tinggiM * tinggiM);

  var kategori;
  if (bmi < 18.5) kategori = 'Kurang (underweight)';
  else if (bmi < 25) kategori = 'Normal';
  else if (bmi < 30) kategori = 'Berlebih (overweight)';
  else kategori = 'Obesitas';

  // Rumus Mifflin-St Jeor
  var bmr = jenisKelamin === 'pria'
    ? 10 * berat + 6.25 * tinggi - 5 * usia + 5
    : 10 * berat + 6.25 * tinggi - 5 * usia - 161;
  var kalori = Math.round(bmr * aktivitas);

  document.getElementById('hasilBmi').textContent = bmi.toFixed(1);
  document.getElementById('hasilKategori').textContent = kategori;
  document.getElementById('hasilKalori').textContent = kalori.toLocaleString('id-ID') + ' kkal/hari';
  document.getElementById('hasilKalkulator').hidden = false;
  document.getElementById('hasilKalkulator').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.getElementById('konsultasiForm').addEventListener('submit', function (e) {
  e.preventDefault();
  alert('Terima kasih! (Ini draf demo, formulir belum terhubung ke sistem apa pun.)');
  e.target.reset();
});
