
let uploadForm = document.getElementById("uploadForm");
let daftarHasil = document.getElementById("daftarHasil");
let searchInput = document.getElementById("searchInput");
let fileInput = document.getElementById("file");
let fileName = document.getElementById("fileName");

// Menampilkan nama file
fileInput.addEventListener("change", function() {
    if (fileInput.files.length > 0) {
        fileName.textContent = fileInput.files[0].name;
    } else {
        fileName.textContent = "Klik untuk memilih berkas";
    }
});

// Menghitung jumlah karya
function hitungKarya() {
    let jumlah = daftarHasil.querySelectorAll(".hasil:not([hidden])").length;
    let total = daftarHasil.querySelectorAll(".hasil").length;

    document.getElementById("totalKarya").textContent =
        total + " Karya";
}

// Menambahkan karya
uploadForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let nama = document.getElementById("nama").value.trim();
    let kelas = document.getElementById("kelas").value.trim();
    let mapel = document.getElementById("mapel").value;
    let judul = document.getElementById("judul").value.trim();
    let catatan = document.getElementById("catatan").value.trim();

    let file = fileInput.files[0];

    if (!nama || !kelas || !mapel || !judul || !catatan) {
        alert("Mohon lengkapi semua data!");
        return;
    }

    let kartu = document.createElement("article");
    kartu.className = "hasil";

    let label = document.createElement("span");
    label.className = "mapel";
    label.textContent = mapel;

    let title = document.createElement("h3");
    title.textContent = judul;

    let info = document.createElement("small");
    info.textContent = "Oleh: " + nama + " | Kelas: " + kelas;

    let description = document.createElement("p");
    description.textContent = catatan;

    let footer = document.createElement("div");
    footer.className = "card-footer";

    let status = document.createElement("span");
    status.textContent = "✿ Hasil Belajar";

    let hapus = document.createElement("button");
    hapus.className = "delete-btn";
    hapus.textContent = "Hapus";

    hapus.addEventListener("click", function() {
        if (confirm("Yakin ingin menghapus karya ini?")) {
            kartu.remove();
            hitungKarya();
            filterKarya();
        }
    });

    footer.appendChild(status);

    if (file) {
        let fileInfo = document.createElement("p");
        fileInfo.textContent = "📎 Berkas: " + file.name;
        footer.appendChild(fileInfo);
    }

    footer.appendChild(hapus);

    kartu.appendChild(label);
    kartu.appendChild(title);
    kartu.appendChild(info);
    kartu.appendChild(description);
    kartu.appendChild(footer);

    daftarHasil.prepend(kartu);

    uploadForm.reset();
    fileName.textContent = "Klik untuk memilih berkas";

    hitungKarya();
    filterKarya();

    alert("Yeay! Hasil belajar berhasil ditambahkan 🌱");
});

// Fitur pencarian
function filterKarya() {
    let keyword = searchInput.value.toLowerCase();

    let semuaKarya = document.querySelectorAll(".hasil");

    semuaKarya.forEach(function(karya) {
        let isi = karya.textContent.toLowerCase();

        if (isi.includes(keyword)) {
            karya.hidden = false;
        } else {
            karya.hidden = true;
        }
    });

    let ditemukan = Array.from(semuaKarya).some(function(karya) {
        return !karya.hidden;
    });

    document.getElementById("emptyMessage").hidden = ditemukan;
}

searchInput.addEventListener("input", filterKarya);

// Inisialisasi
hitungKarya();
