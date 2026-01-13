function beliProduk(nama) {
  document.getElementById("popup-text").innerText =
    nama + " berhasil ditambahkan ke keranjang 🛍️💖";
  document.getElementById("popup").style.display = "flex";
}

function tutupPopup() {
  document.getElementById("popup").style.display = "none";
}
