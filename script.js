document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const nama = document.getElementById('nama').value;
        const nim = document.getElementById('nim').value;
        const angkatan = document.getElementById('angkatan').value;
        const tanggal = document.getElementById('tanggal').value;
        const alamat = document.getElementById('alamat').value;

        const peminatan = document.querySelector('input[name="peminatan"]:checked');
        const peminatanValue = peminatan ? peminatan.nextSibling.textContent.trim() : "Belum dipilih";

        if (!nama || !nim || !angkatan) {
            alert("Harap isi Nama, NIM, dan Angkatan terlebih dahulu!");
            return;
        }

        alert(
            "Pendaftaran Berhasil!\n\n" +
            "Nama: " + nama + "\n" +
            "NIM: " + nim + "\n" +
            "Angkatan: " + angkatan + "\n" +
            "Peminatan: " + peminatanValue + "\n" +
            "Tanggal: " + tanggal + "\n" +
            "Alamat: " + alamat
        );

        form.reset();

        console.log("Data Mahasiswa:", {
            nama, nim, angkatan, peminatanValue, tanggal, alamat
        });

    });
});