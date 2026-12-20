// Semua konten di sini adalah DATA DEMO. Ganti dengan informasi terverifikasi.
export const site = {
  name: "KKN Internasional Malaysia UMM 2027",
  place: "Penang, Malaysia",
  partner: "Sanggar Bimbingan Permai",
  departureDate: null as string | null, // contoh: "2027-07-01T08:00:00+07:00". null = belum dikonfirmasi
  email: "", whatsapp: "", instagram: "",
  intro: "Mahasiswa Universitas Muhammadiyah Malang belajar dan mengabdi bersama komunitas Sanggar Bimbingan Permai di Penang.",
};
export type Status = "Direncanakan" | "Berlangsung" | "Selesai";
export const programs: {slug:string;name:string;desc:string;objectives:string;target:string;activities:string;outcomes:string;docs:string;status:Status}[] = [
 {slug:"literasi",name:"Literasi dan Numerasi Dasar",desc:"Pendampingan membaca, menulis, dan berhitung melalui kegiatan yang dekat dengan keseharian anak.",objectives:"Memperkuat kemampuan dasar peserta didik.",target:"Anak-anak binaan sanggar",activities:"Kelas kecil, permainan kata, soal cerita bergambar.",outcomes:"Modul kegiatan dan catatan perkembangan peserta.",docs:"Belum tersedia",status:"Direncanakan"},
 {slug:"bahasa-inggris",name:"Bahasa Inggris Percakapan",desc:"Sesi percakapan ringan untuk membangun rasa percaya diri berbahasa Inggris.",objectives:"Meningkatkan keberanian berbicara.",target:"Peserta didik usia sekolah",activities:"Role play, lagu, kuis kosakata.",outcomes:"Kartu kosakata dan rekaman kemajuan.",docs:"Belum tersedia",status:"Direncanakan"},
 {slug:"literasi-digital",name:"Literasi Digital",desc:"Pengenalan penggunaan teknologi yang aman dan produktif.",objectives:"Membekali keterampilan digital dasar.",target:"Peserta didik dan pengelola sanggar",activities:"Pelatihan perangkat, keamanan daring, pembuatan konten sederhana.",outcomes:"Panduan singkat untuk pengelola sanggar.",docs:"Belum tersedia",status:"Direncanakan"},
 {slug:"pertukaran-budaya",name:"Pertukaran Budaya Indonesia-Malaysia",desc:"Pekan budaya berisi permainan tradisional, kuliner, dan seni dari kedua negara.",objectives:"Menumbuhkan saling pengertian lintas budaya.",target:"Komunitas sanggar dan warga sekitar",activities:"Pentas seni, lokakarya, pameran.",outcomes:"Dokumentasi acara dan laporan kegiatan.",docs:"Belum tersedia",status:"Direncanakan"},
 {slug:"media-belajar",name:"Permainan dan Media Belajar",desc:"Pembuatan alat peraga dan permainan edukatif yang dapat dipakai terus oleh sanggar.",objectives:"Meninggalkan perangkat belajar yang berkelanjutan.",target:"Pengajar dan peserta didik",activities:"Produksi media, uji coba, serah terima.",outcomes:"Satu set media belajar untuk sanggar.",docs:"Belum tersedia",status:"Direncanakan"},
];
export const team = [
 {role:"Koordinator",division:"Pengarah kegiatan"},{role:"Sekretaris",division:"Administrasi"},{role:"Bendahara",division:"Keuangan"},
 {role:"Divisi Program",division:"Perancangan kegiatan"},{role:"Divisi Publikasi",division:"Media dan dokumentasi"},{role:"Divisi Logistik",division:"Perlengkapan dan perjalanan"},
].map(t=>({...t,name:"Nama peserta (belum diisi)",university:"Universitas Muhammadiyah Malang",study:"Program studi (belum diisi)",bio:"Profil singkat akan ditambahkan setelah data peserta terverifikasi.",social:""}));
export const timeline = [
 {phase:"Persiapan dan orientasi",date:"Tanggal menyusul",text:"Pembekalan, pengurusan administrasi, dan penyusunan rencana kerja."},
 {phase:"Observasi dan asesmen komunitas",date:"Tanggal menyusul",text:"Mengenal sanggar, peserta didik, dan kebutuhan belajar mereka."},
 {phase:"Perancangan dan pelaksanaan program",date:"Tanggal menyusul",text:"Menyusun dan menjalankan program bersama pihak sanggar."},
 {phase:"Pertukaran budaya dan kegiatan komunitas",date:"Tanggal menyusul",text:"Kegiatan bersama yang melibatkan warga sekitar."},
 {phase:"Evaluasi dan serah terima",date:"Tanggal menyusul",text:"Menilai hasil dan menyerahkan produk kegiatan kepada mitra."},
 {phase:"Pelaporan dan tindak lanjut",date:"Tanggal menyusul",text:"Laporan akhir, publikasi, dan rencana keberlanjutan."},
];
export const articles = [
 {slug:"contoh-persiapan",title:"Contoh: Tim memulai persiapan keberangkatan",cat:"Persiapan",date:"2026-12-20",excerpt:"Artikel contoh untuk memperlihatkan tampilan jurnal.",body:["Ini adalah artikel contoh. Ganti dengan berita kegiatan yang sebenarnya.","Setiap artikel dapat memiliki kategori, tanggal terbit, dan beberapa paragraf isi."]},
 {slug:"contoh-sanggar",title:"Contoh: Mengenal Sanggar Bimbingan Permai",cat:"Mitra",date:"2026-12-21",excerpt:"Contoh profil singkat mitra komunitas.",body:["Artikel contoh. Isi profil mitra hanya setelah informasinya dikonfirmasi pihak sanggar."]},
 {slug:"contoh-budaya",title:"Contoh: Rencana pekan pertukaran budaya",cat:"Program",date:"2026-12-22",excerpt:"Contoh laporan rencana kegiatan budaya.",body:["Artikel contoh tentang rencana kegiatan. Ini belum merupakan komitmen resmi."]},
];
export const gallery = [
 {id:1,cat:"Persiapan",cap:"Placeholder: foto pembekalan",h:260},{id:2,cat:"Penang",cap:"Placeholder: George Town",h:340},{id:3,cat:"Kegiatan",cap:"Placeholder: kelas bersama",h:220},
 {id:4,cat:"Budaya",cap:"Placeholder: pentas budaya",h:300},{id:5,cat:"Penang",cap:"Placeholder: pesisir Penang",h:240},{id:6,cat:"Kegiatan",cap:"Placeholder: permainan edukatif",h:320},
];
export const outputs = ["Logbook kegiatan","Laporan akhir","Artikel berita","Video dokumenter","Poster","Produk inovasi","Publikasi ilmiah / HKI","Laporan dampak komunitas","Dokumentasi tindak lanjut mitra"].map(n=>({name:n,status:"Belum dimulai",desc:"Deskripsi menyusul.",link:""}));
