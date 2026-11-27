
const tombolBuat = document.getElementById("buatKartu");
const tombolSalin = document.getElementById("salinLink");
const tombolWA = document.getElementById("whatsapp");

const kartu = document.getElementById("kartu");
const isiKartu = document.getElementById("isiKartu");
const status = document.getElementById("status");

let linkKartu = window.location.href;

function tampilkanKartu(data) {
    isiKartu.innerHTML = `
        <div class="envelope">💌</div>
        <h2>${escapeHTML(data.jenis)}</h2>
        <p>Untuk: <strong>${escapeHTML(data.nama)}</strong></p>
        <p>${escapeHTML(data.pesan)}</p>
        <span>Dari: ${escapeHTML(data.pengirim)}</span>
        <span>✨ Made with WishCraft ✨</span>
    `;

    kartu.className = "card " + data.tema;

    kartu.classList.remove("animasi");
    void kartu.offsetWidth;
    kartu.classList.add("animasi");
}

function escapeHTML(teks) {
    return String(teks).replace(/[&<>"']/g, function (karakter) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[karakter];
    });
}

tombolBuat.addEventListener("click", function () {

    const data = {
        nama: document.getElementById("nama").value.trim(),
        pengirim: document.getElementById("pengirim").value.trim(),
        jenis: document.getElementById("jenis").value,
        pesan: document.getElementById("pesan").value.trim(),
        tema: document.getElementById("tema").value
    };

    if (!data.nama || !data.pengirim || !data.pesan) {
        status.textContent = "Lengkapi semua data terlebih dahulu! 💖";
        return;
    }

    tampilkanKartu(data);

    const parameter = new URLSearchParams(data);
    linkKartu = window.location.origin +
        window.location.pathname + "?" + parameter.toString();

    status.textContent = "Yeay! Kartu ucapan berhasil dibuat! 🎉";
});

tombolSalin.addEventListener("click", async function () {

    if (!linkKartu || linkKartu === window.location.href) {
        status.textContent = "Buat kartu terlebih dahulu!";
        return;
    }

    try {
        await navigator.clipboard.writeText(linkKartu);
        status.textContent = "Link berhasil disalin! Bagikan kepada temanmu 💖";
    } catch (error) {
        status.textContent = "Tidak bisa menyalin otomatis. Salin link dari alamat browser.";
    }
});

tombolWA.addEventListener("click", function () {

    if (!linkKartu || linkKartu === window.location.href) {
        status.textContent = "Buat kartu terlebih dahulu!";
        return;
    }

    const teks = "Hai! Aku membuat kartu ucapan spesial untukmu 💖\n\nBuka kartu ini:\n" + linkKartu;

    const urlWA = "https://wa.me/?text=" + encodeURIComponent(teks);

    window.open(urlWA, "_blank");
});

// Membuka kartu jika seseorang mengunjungi link yang dibagikan
const parameterMasuk = new URLSearchParams(window.location.search);

if (parameterMasuk.has("nama")) {

    const data = {
        nama: parameterMasuk.get("nama") || "",
        pengirim: parameterMasuk.get("pengirim") || "",
        jenis: parameterMasuk.get("jenis") || "💌 Salam Spesial!",
        pesan: parameterMasuk.get("pesan") || "",
        tema: ["pink", "purple", "blue", "gold"].includes(parameterMasuk.get("tema"))
            ? parameterMasuk.get("tema")
            : "pink"
    };

    tampilkanKartu(data);
    linkKartu = window.location.href;

    status.textContent = "Kamu menerima kartu ucapan spesial! 💖";
}
