// Helper kecil dipakai beberapa halaman.
function rkQuery(name) {
  return new URLSearchParams(location.search).get(name);
}
