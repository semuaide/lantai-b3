export interface BookChapter {
  title: string;
  body: string;
}

export interface HorrorBook {
  id: string;
  title: string;
  author: string;
  year: number;
  subgenre: string;
  cover: string;
  summary: string;
  chapters: BookChapter[];
}

export const BOOKS: HorrorBook[] = [
  {
    id: "01",
    title: "Coma",
    author: "Robin Cook",
    year: 1977,
    subgenre: "Thriller Medis",
    cover: "covers/01.jpg",
    summary: "Susan Wheeler, mahasiswi kedokteran di Boston Memorial Hospital, curiga saat pasien muda dan sehat tiba-tiba jatuh koma usai operasi ringan. Penyelidikannya menyingkap jaringan rahasia di balik pintu terkunci Ruang Operasi 8.",
    chapters: [
      { title: "Bab 1 · Operasi yang Terlalu Biasa", body: "Di koridor bedah Boston Memorial, operasi ringan seharusnya berakhir dengan pemulihan cepat. Namun catatan medis menunjukkan pola ganjil: pasien sehat dengan usia muda tidak pernah bangun dari anestesi. Susan menolak menganggapnya sekadar kebetulan statistik." },
      { title: "Bab 2 · Ruang Operasi 8", body: "Setiap kali Susan memeriksa arsip, satu nomor ruangan muncul berulang kali: Ruang Operasi 8. Saat ia mencoba menelusuri instalasi gas medis di balik dinding, para dokter senior justru memintanya berhenti mencampuri urusan administrasi." },
      { title: "Bab 3 · Peringatan di Lorong Gelap", body: "Ketegangan meningkat ketika rekan Susan mulai menjauh dan laporan patologi mendadak hilang dari sistem. Di rumah sakit sebesar itu, lorong paling berbahaya bukan ruang isolasi, melainkan koridor sepi tempat rahasia besar dijaga rapat." },
      { title: "Bab 4 · Institut Jefferson", body: "Jejak para pasien koma membawa Susan ke fasilitas perawatan jangka panjang bernama Institut Jefferson. Dari luar tampak modern dan tenang, tetapi tata ruangnya lebih mirip gudang dingin tempat tubuh manusia digantung dengan kabel pemantau." },
      { title: "Bab 5 · Pasar Gelap Organ", body: "Susan menyadari bahwa koma bukanlah kecelakaan medis, melainkan prosedur terencana dengan suplai karbon monoksida tersembunyi. Para korban dipertahankan tetap hidup secara biologis sambil menunggu pembeli organ berharga tinggi." },
      { title: "Bab 6 · Pacu Waktu di Meja Bedah", body: "Ketika rahasia itu terbongkar, Susan sendiri dijebak sebagai pasien berikutnya di Ruang Operasi 8. Dengan bantuan dokter bedah yang akhirnya percaya padanya, ia berjuang membuktikan kebenaran sebelum kesadarannya dipadamkan selamanya." },
    ],
  },
  {
    id: "02",
    title: "The Silence of the Lambs",
    author: "Thomas Harris",
    year: 1988,
    subgenre: "Thriller Psikologis",
    cover: "covers/02.jpg",
    summary: "Clarice Starling, taruna muda FBI, dikirim menemui psikiater kanibal brilian Dr. Hannibal Lecter di sel bawah tanah demi menangkap pembunuh berantai berjuluk Buffalo Bill sebelum korban berikutnya hilang.",
    chapters: [
      { title: "Bab 1 · Sel Bawah Tanah Baltimore", body: "Clarice menuruni koridor berlapis besi menuju sel kaca tempat Dr. Hannibal Lecter ditahan. Setiap langkah terasa diawasi; Lecter tidak mengancam dengan otot, melainkan dengan ketajaman pengamatan yang langsung menelanjangi rasa takut tamunya." },
      { title: "Bab 2 · Pertukaran Quid Pro Quo", body: "Lecter bersedia memberi petunjuk tentang pola pikir Buffalo Bill, tetapi dengan satu syarat: Clarice harus menyerahkan kenangan paling menyakitkan dari masa kecilnya. Permainan psikologis pun dimulai di antara kaca tebal dan bisikan dingin." },
      { title: "Bab 3 · Ngengat Kepala Tengkorak", body: "Dari otopsi korban, ditemukan kepompong ngengat langka yang sengaja ditempatkan sebagai simbol transformasi. Clarice belajar bahwa pelaku bukan sekadar mencari korban acak, melainkan terobsesi mengubah identitas dirinya sendiri." },
      { title: "Bab 4 · Pelarian Sang Doktor", body: "Saat dipindahkan ke Memphis, kejeniusan Lecter melampaui semua protokol pengamanan. Dalam kekacauan singkat namun mengerikan, ia meloloskan diri dan meninggalkan Clarice sendirian dengan potongan teka-teki terakhir." },
      { title: "Bab 5 · Rumah Gelap di Belvedere", body: "Mengikuti jejak korban pertama alih-alih petunjuk yang menyesatkan, Clarice tiba di rumah tua yang tampak sepi. Begitu melihat ngengat beterbangan di ruang tamu, ia sadar bahwa dirinya berdiri tepat di sarang Buffalo Bill." },
      { title: "Bab 6 · Sunyinya Domba", body: "Di ruang bawah tanah yang gelap total, Clarice hanya mengandalkan pendengaran melawan pelaku berkacamata penglihatan malam. Satu bunyi kokang senjata menjadi penentu hidup dan mati, sekaligus menenangkan jeritan masa lalunya." },
    ],
  },
  {
    id: "03",
    title: "Red Dragon",
    author: "Thomas Harris",
    year: 1981,
    subgenre: "Thriller Kriminal",
    cover: "covers/03.jpg",
    summary: "Will Graham, mantan profiler FBI dengan empati ekstrem, terpaksa kembali bertugas memburu pembunuh berantai 'The Tooth Fairy' yang menyerang keluarga di malam bulan purnama, sambil berkonsultasi dengan Hannibal Lecter.",
    chapters: [
      { title: "Bab 1 · Bekas Luka yang Belum Sembuh", body: "Will Graham mundur dari FBI setelah hampir tewas saat menangkap Hannibal Lecter. Kemampuannya membaca pola pikir pembunuh bukan anugerah yang nyaman; setiap kasus meninggalkan bayangan gelap di kepalanya sendiri." },
      { title: "Bab 2 · Rumah yang Hening di Bulan Purnama", body: "Dua keluarga di kota berbeda diserang dengan pola ritual yang identik: pecahan cermin, waktu serangan tepat saat purnama, dan bekas gigitan khas. Will masuk ke lokasi kejadian untuk merasakan ulang detik-detik terakhir sang pelaku." },
      { title: "Bab 3 · Kunjungan ke Sel Lecter", body: "Meski enggan, Will menemui Lecter untuk memeriksa titik buta penyelidikan. Di balik sopan santunnya, Lecter diam-diam membuka jalur komunikasi rahasia lewat kolom iklan surat kabar dengan sang pembunuh." },
      { title: "Bab 4 · Bayangan Naga Merah", body: "Di balik julukan kejam itu berdiri Francis Dolarhyde, teknisi laboratorium film yang tersiksa trauma masa kecil dan terobsesi pada lukisan 'The Great Red Dragon' karya William Blake. Ia merasa sedang 'berubah' menjadi entitas agung." },
      { title: "Bab 5 · Reba dan Celah Kemanusiaan", body: "Pertemuan Dolarhyde dengan Reba McClane, rekan kerja tunanetra yang memperlakukannya tanpa prasangka, mengguncang sisi gelapnya. Untuk sesaat, muncul pergulatan batin antara cinta yang tulus dan suara naga di kepalanya." },
      { title: "Bab 6 · Api di Akhir Perburuan", body: "Saat jati dirinya hampir terungkap, Dolarhyde memalsukan kematiannya dalam kebakaran rumah sebelum memburu keluarga Will di Florida. Pertarungan terakhir membuktikan betapa tipisnya garis antara pemburu dan yang diburu." },
    ],
  },
  {
    id: "04",
    title: "Misery",
    author: "Stephen King",
    year: 1987,
    subgenre: "Horor Klaustrofobia",
    cover: "covers/04.jpg",
    summary: "Novel Paul Sheldon terdampar akibat badai salju di Colorado dan 'diselamatkan' oleh Annie Wilkes, mantan perawat yang mengaku penggemar nomor satunya — namun berubah menjadi sipir kejam saat tokoh kesayangannya dimatikan.",
    chapters: [
      { title: "Bab 1 · Terbangun di Kamar Terkunci", body: "Paul Sheldon siuman dengan kedua kaki patah di kamar rumah terpencil yang tertutup salju. Annie Wilkes merawatnya dengan obat pereda nyeri dosis tinggi, tetapi tidak pernah menelepon rumah sakit atau polisi." },
      { title: "Bab 2 · Penggemar Nomor Satu", body: "Saat Annie membaca novel terbaru Paul dan mendapati tokoh Misery Chastain meninggal, senyum ramahnya runtuh seketika. Obsesi berubah menjadi amarah dingin yang membuat Paul sadar dirinya bukan pasien, melainkan tawanan." },
      { title: "Bab 3 · Mesin Tik Royal", body: "Annie membakar naskah baru Paul dan memberinya mesin tik tua dengan tombol 'N' yang rusak. Ia menuntut Paul menulis ulang sejarah: menghidupkan kembali Misery secara meyakinkan, tanpa trik murahan." },
      { title: "Bab 4 · Buku Kliping Kelam", body: "Saat Annie keluar rumah, Paul menyeret kursi rodanya menjelajahi ruang tamu dan menemukan album kliping koran lama. Di sanalah tersimpan rekam jejak kematian misterius di rumah sakit tempat Annie pernah bekerja." },
      { title: "Bab 5 · Hukuman di Tengah Badai", body: "Menyadari Paul pernah keluar dari kamar, Annie menjatuhkan hukuman brutal agar Paul tak pernah lagi melarikan diri. Rasa sakit fisik berpadu dengan teror psikologis bahwa setiap halaman naskah adalah perpanjangan nyawanya." },
      { title: "Bab 6 · Naskah Terakhir", body: "Paul menggunakan kecerdikannya sebagai pendongeng untuk memancing Annie ke momen lengah saat naskah selesai. Dalam perkelahian putus asa di kamar sempit, ia akhirnya merebut kebebasannya — meski bayangan Annie menghantuinya lama sesudahnya." },
    ],
  },
  {
    id: "05",
    title: "The Shining",
    author: "Stephen King",
    year: 1977,
    subgenre: "Horor Gotik Modern",
    cover: "covers/05.jpg",
    summary: "Jack Torrance menerima pekerjaan sebagai penjaga musim dingin di Hotel Overlook yang terisolasi salju. Bersama istrinya Wendy dan putranya Danny yang memiliki kemampuan 'shining', mereka menghadapi hotel yang perlahan membangkitkan kegilaan.",
    chapters: [
      { title: "Bab 1 · Pintu Musim Dingin", body: "Hotel Overlook berdiri megah di pegunungan Colorado, tetapi selalu ditutup total saat badai salju memutus akses jalan. Bagi Jack Torrance, pekerjaan penjaga ini adalah kesempatan terakhir memperbaiki hidup dan menulis naskah dramanya." },
      { title: "Bab 2 · Cahaya di Kepala Danny", body: "Danny, bocah lima tahun dengan kepekaan psikis bernama 'shining', bertemu koki Dick Hallorann yang memiliki bakat serupa. Hallorann memperingatkan Danny bahwa beberapa tempat menyimpan jejak buruk, terutama Kamar 217." },
      { title: "Bab 3 · Salju Menutup Jalan Pulang", body: "Begitu salju menimbun jalur pegunungan dan sambungan telepon putus, keheningan hotel berubah menekan. Semak topiary di taman tampak bergeser setiap kali tak dilihat, dan lift tua kadang bergerak sendiri di tengah malam." },
      { title: "Bab 4 · Pesta Tanpa Tamu", body: "Hotel Overlook mengincar kelemahan terbesar Jack: rasa bersalah, amarah, dan kecanduan lama. Di ruang dansa kosong, Jack mulai bercakap dengan bartender dan penjaga lama yang membisikinya untuk 'mendisiplinkan' keluarganya." },
      { title: "Bab 5 · Kamar 217 dan Palu Kroket", body: "Wendy menyadari suaminya bukan lagi orang yang sama. Ketika ketel uap hotel diabaikan dan Jack mulai memburu mereka di lorong gelap, Danny mengirim panggilan batin terakhir kepada Hallorann yang jauh di Florida." },
      { title: "Bab 6 · Tekanan Ketel yang Terlupa", body: "Di puncak kejar-kejaran, Danny menghadapi entitas yang menguasai tubuh ayahnya dan mengingatkan bahwa ketel uap di ruang bawah tanah telah melampaui batas. Overlook runtuh dalam kobaran api, membiarkan Wendy dan Danny lolos bersama Hallorann." },
    ],
  },
  {
    id: "06",
    title: "Doctor Sleep",
    author: "Stephen King",
    year: 2013,
    subgenre: "Horor Supranatural",
    cover: "covers/06.jpg",
    summary: "Dan Torrance dewasa bekerja di rumah perawatan lansia sambil menenangkan pasien menjelang ajal berkat kemampuan 'shining'-nya, hingga ia menerima panggilan batin dari gadis muda Abra Stone yang diburu kelompok abadi True Knot.",
    chapters: [
      { title: "Bab 1 · Kotak Terkunci di Ingatan", body: "Bertahun-tahun setelah tragedi Hotel Overlook, Dan Torrance masih dihantui arwah masa lalu. Dengan bantuan ajaran Dick Hallorann, ia belajar mengunci kenangan mengerikan itu di dalam kotak-kotak mental." },
      { title: "Bab 2 · Rumah Perawatan dan Kucing Azzie", body: "Di kota kecil New Hampshire, Dan menemukan ketenangan bekerja di rumah perawatan. Bersama seekor kucing yang tahu kapan ajal tiba, ia membantu para lansia pergi dengan damai hingga dijuluki 'Doctor Sleep'." },
      { title: "Bab 3 · Pesan di Papan Tulis", body: "Di dinding kamar Dan muncul tulisan kapur yang tidak ditulis siapa pun. Itu adalah pesan telepati dari Abra Stone, seorang anak dengan kekuatan 'shining' jauh lebih terang daripada siapa pun yang pernah dikenal Dan." },
      { title: "Bab 4 · Kafilah True Knot", body: "Kelompok pengembara yang menyebut diri True Knot hidup ratusan tahun dengan menghisap 'uap' dari anak-anak berbakat psikis. Pemimpin mereka, Rose the Hat, merasakan sinar luar biasa Abra dan langsung mengarahkan perburuan." },
      { title: "Bab 5 · Jebakan di Alam Pikiran", body: "Alih-alih melarikan diri terus-menerus, Dan dan Abra membalik keadaan dengan memasang jebakan telepati. Mereka menemukan bahwa True Knot mulai melemah oleh penyakit yang tak mampu mereka sembuhkan sendiri." },
      { title: "Bab 6 · Kembali ke Reruntuhan Overlook", body: "Pertempuran terakhir membawa mereka kembali ke tanah bekas Hotel Overlook. Dan membuka kembali kotak-kotak ingatan yang paling ia takuti, mengubah trauma masa kecilnya menjadi senjata terakhir untuk menyelamatkan Abra." },
    ],
  },
  {
    id: "07",
    title: "It",
    author: "Stephen King",
    year: 1986,
    subgenre: "Horor Kosmik & Psikologis",
    cover: "covers/07.jpg",
    summary: "Di kota kecil Derry, Maine, tujuh anak yang menyebut diri Losers' Club menghadapi entitas purba pengubah wujud yang bangkit setiap 27 tahun dalam rupa badut Pennywise — dan harus kembali sebagai orang dewasa untuk menuntaskan janji.",
    chapters: [
      { title: "Bab 1 · Perahu Kertas di Selokan Hujan", body: "Hujan deras mengalirkan perahu kertas milik Georgie Denbrough ke saluran air gelap. Dari balik jeruji besi, sepasang mata kuning dan senyum badut Pennywise menawarkan balon — mengawali siklus teror 27 tahun kota Derry." },
      { title: "Bab 2 · Pertemuan Para Pecundang", body: "Tujuh anak yang sering disisihkan di sekolah bersatu setelah masing-masing mengalami penampakan ketakutan terdalam mereka. Mereka sadar bahwa entitas itu memanfaatkan rasa takut anak-anak sementara orang dewasa memilih berpaling." },
      { title: "Bab 3 · Sejarah Kelam Derry", body: "Melalui catatan sejarah perpustakaan, Mike Hanlon menemukan bahwa setiap 27 tahun Derry selalu dilanda tragedi besar yang cepat dilupakan warganya. Kota itu sendiri seolah terikat pada tidur panjang sang monster." },
      { title: "Bab 4 · Terowongan Bawah Tanah", body: "Di musim panas 1958, ketujuh anak itu turun ke jaringan saluran pembuangan bawah tanah Derry. Dengan keberanian kolektif dan kekuatan imajinasi, mereka melukai entitas tersebut dan bersumpah akan kembali jika ia bangkit lagi." },
      { title: "Bab 5 · Panggilan Telepon 27 Tahun Kemudian", body: "Ketika pembunuhan aneh kembali terjadi pada 1985, Mike menelepon teman-teman lamanya yang telah sukses dan melupakan sebagian besar masa kecil mereka. Begitu mendengar suara Mike, ingatan kelam itu kembali mengalir." },
      { title: "Bab 6 · Ritual Chüd", body: "Kembali ke kedalaman saluran air sebagai orang dewasa, para anggota Losers' Club menghadapi wujud sejati Pennywise. Kali ini, persahabatan dan tekad mengalahkan ketakutan mengakhiri kutukan Derry untuk selamanya." },
    ],
  },
  {
    id: "08",
    title: "Carrie",
    author: "Stephen King",
    year: 1974,
    subgenre: "Horor Psikologis",
    cover: "covers/08.jpg",
    summary: "Carrie White, remaja pemalu yang dirundung di sekolah dan dikekang ibunya yang fanatik, menemukan bahwa dirinya memiliki kekuatan telekinesis — yang meledak menjadi malapetaka pada malam pesta dansa sekolah.",
    chapters: [
      { title: "Bab 1 · Ruang Ganti yang Kejam", body: "Carrie White tumbuh tanpa pernah diajari hal-hal dasar tentang kedewasaan oleh ibunya. Ejekan brutal teman-teman sekelasnya di ruang ganti sekolah memicu retakan pertama: lampu-lampu kaca pecah tanpa tersentuh." },
      { title: "Bab 2 · Lemari Doa", body: "Di rumah, Margaret White menghukum setiap hal yang dianggapnya dosa dengan mengurung Carrie di lemari gelap. Namun tekanan bertahun-tahun justru membangunkan bakat telekinesis yang selama ini tertidur di dalam diri Carrie." },
      { title: "Bab 3 · Latihan di Tengah Kesunyian", body: "Carrie mulai mempelajari kekuatannya secara diam-diam dengan menggerakkan benda-benda kecil di kamarnya. Untuk pertama kalinya dalam hidup, ia merasakan kendali atas dunia yang selalu menindasnya." },
      { title: "Bab 4 · Undangan Pesta Dansa", body: "Merasa bersalah atas perundungan sebelumnya, Sue Snell meminta kekasihnya Tommy Ross mengajak Carrie ke pesta prom. Carrie melihat malam itu sebagai kesempatan langka untuk diterima seperti remaja lainnya." },
      { title: "Bab 5 · Mahkota dan Ember di Atas Panggung", body: "Tepat ketika Carrie tersenyum mengenakan mahkota ratu pesta, rencana jahat Chris Hargensen menjatuhkan ember darah babi ke atas kepalanya. Tawa yang terdengar di aula menghancurkan sisa kepercayaan Carrie pada manusia." },
      { title: "Bab 6 · Kota yang Terbakar", body: "Pintu aula terkunci sendiri dan arus listrik meledak saat amarah Carrie meluap tak terkendali. Malam itu berakhir sebagai tragedi yang tercatat dalam laporan saksi mata tentang bahaya perundungan dan pengabaian." },
    ],
  },
  {
    id: "09",
    title: "The Green Mile",
    author: "Stephen King",
    year: 1996,
    subgenre: "Drama Supranatural Gelap",
    cover: "covers/09.jpg",
    summary: "Paul Edgecomb, kepala sipir blok hukuman mati Cold Mountain pada 1932, bertemu narapidana bertubuh raksasa John Coffey yang dituduh melakukan kejahatan keji — namun justru memiliki karunia menyembuhkan penderitaan manusia.",
    chapters: [
      { title: "Bab 1 · Lorong Linoleum Hijau", body: "Di Blok E Penjara Cold Mountain, lorong menuju ruang eksekusi berlapis linoleum hijau pudar sehingga dijuluki 'The Green Mile'. Paul Edgecomb memimpin para sipir dengan ketegasan sekaligus empati agar ketenangan tetap terjaga." },
      { title: "Bab 2 · Kedatangan John Coffey", body: "John Coffey tiba dengan tubuh menjulang tetapi suara lembut dan ketakutan akan gelap. Ia divonis bersalah atas pembunuhan dua gadis kecil, namun sikapnya yang polos membuat Paul mulai meragukan berkas pengadilan." },
      { title: "Bab 3 · Keajaiban di Balik Jeruji", body: "Ketika Paul menderita infeksi menyakitkan, Coffey menyentuhnya dan menyerap rasa sakit itu lalu mengembuskannya sebagai awan serangga hitam yang lenyap di udara. Keajaiban serupa terjadi saat tikus kecil Mr. Jingles dihidupkan kembali." },
      { title: "Bab 4 · Sipir yang Kejam dan Penghuni Baru", body: "Ketegangan di Blok E memuncak oleh ulah sipir sadis Percy Wetmore dan narapidana liar William Wharton. Paul menyadari bahwa kejahatan sejati kadang mengenakan seragam resmi dan bersembunyi di balik kekuasaan." },
      { title: "Bab 5 · Kebenaran dari Sentuhan", body: "Melalui sentuhan batin Coffey, Paul menyaksikan sendiri siapa pelaku sebenarnya dari tragedi dua gadis kecil tersebut. Namun tanpa bukti hukum yang diterima pengadilan tahun 1930-an, waktu eksekusi terus mendekat." },
      { title: "Bab 6 · Jalan Panjang Paul Edgecomb", body: "Coffey memilih menerima takdirnya karena lelah merasakan kepedihan dunia yang terus mengalir ke kepalanya. Karunia yang ia bagikan kepada Paul justru meninggalkan umur sangat panjang yang penuh perenungan." },
    ],
  },
  {
    id: "10",
    title: "11/22/63",
    author: "Stephen King",
    year: 2011,
    subgenre: "Thriller Misteri Waktu",
    cover: "covers/10.jpg",
    summary: "Guru bahasa Inggris Jake Epping menemukan celah waktu di ruang penyimpanan kedai tua yang selalu mengantarnya ke tahun 1958, dan menerima misi mengubah sejarah dengan mencegah pembunuhan Presiden JFK.",
    chapters: [
      { title: "Bab 1 · Lubang Kelinci di Kedai Al", body: "Pemilik kedai Al Templeton memperlihatkan rahasia mustahil di balik lemari dapurnya: anak tangga tak kasatmata yang membawa siapa pun ke 9 September 1958, dan setiap perjalanan hanya memakan dua menit di masa kini." },
      { title: "Bab 2 · Masa Lalu yang Melawan", body: "Jake belajar aturan terpenting dari Al: masa lalu bersifat keras kepala. Semakin besar perubahan yang coba kau buat, semakin kuat pula rangkaian kecelakaan aneh dan halangan yang muncul untuk menghentikanmu." },
      { title: "Bab 3 · Ujian di Kota Derry", body: "Sebelum menjalankan misi utama di Dallas, Jake menguji apakah sejarah benar-benar bisa diubah dengan menyelamatkan keluarga salah satu muridnya di Derry pada 1958. Keberhasilan kecil itu memberinya keyakinan sekaligus luka." },
      { title: "Bab 4 · Hidup Baru di Jodie, Texas", body: "Sambil menunggu tahun 1963 tiba, Jake mengajar di kota kecil Jodie dan jatuh cinta pada pustakawati Sadie Dunhill. Masa lalu yang awalnya sekadar medan misi berubah menjadi rumah yang berat ia tinggalkan." },
      { title: "Bab 5 · Mengintai Lee Harvey Oswald", body: "Jake menyadap apartemen Oswald untuk memastikan apakah ia bertindak sendirian. Namun semakin dekat ke tanggal 22 November 1963, rangkaian bencana pribadi menghantam Jake seolah waktu sendiri mencoba menjatuhkannya." },
      { title: "Bab 6 · Harga dari Sejarah yang Berubah", body: "Setelah pertarungan menegangkan di gedung penyimpanan buku Dallas, Jake kembali ke masa kini dan mendapati dunia yang justru porak-poranda oleh efek kupu-kupu. Ia pun harus memilih antara sejarah dan cinta." },
    ],
  },
  {
    id: "11",
    title: "One Flew Over the Cuckoo's Nest",
    author: "Ken Kesey",
    year: 1962,
    subgenre: "Thriller Psikologis RSJ",
    cover: "covers/11.jpg",
    summary: "Dari sudut pandang Chief Bromden, pasien pendiam di bangsal psikiatri Oregon, kehadiran pemberontak Randle McMurphy mengguncang kekuasaan dingin Suster Ratched yang mengendalikan seluruh pasien dengan rasa takut.",
    chapters: [
      { title: "Bab 1 · Kabut di Bangsal Psikiatri", body: "Chief Bromden berpura-pura tuli dan bisu agar tak dianggap ancaman. Baginya, rumah sakit jiwa itu adalah mesin raksasa bernama 'The Combine' yang menyemprotkan kabut untuk memadamkan keberanian para pasien." },
      { title: "Bab 2 · Tawa Randle McMurphy", body: "Segalanya berubah ketika Randle McMurphy dipindahkan dari penjara kerja ke bangsal. Dengan tawa lantang dan sikap cuek, ia menantang rutinitas kaku yang selama ini dipatuhi tanpa suara oleh pasien lain." },
      { title: "Bab 3 · Kekuasaan Suster Ratched", body: "Suster Ratched jarang berteriak; ia mengendalikan bangsal lewat sesi terapi kelompok yang mempermalukan kelemahan pasien, jadwal obat yang ketat, serta ancaman ruang terapi kejut listrik." },
      { title: "Bab 4 · Pelayaran di Luar Tembok", body: "McMurphy diam-diam membawa para pasien keluar untuk memancing di laut lepas. Untuk pertama kalinya dalam bertahun-tahun, mereka merasakan kebebasan, kepercayaan diri, dan martabat sebagai manusia utuh." },
      { title: "Bab 5 · Harga Sebuah Pemberontakan", body: "Saat mengetahui sebagian besar pasien sebenarnya masuk secara sukarela namun takut pada dunia luar, McMurphy mendorong mereka berdiri tegak. Bentrokan terbuka dengan Suster Ratched pun tak terhindarkan." },
      { title: "Bab 6 · Menembus Jendela Bangsal", body: "Meski sistem rumah sakit akhirnya membungkam McMurphy dengan prosedur medis kejam, api yang ia nyalakan tak padam. Chief Bromden mengangkat panel berat ruang hidroterapi, memecahkan jendela, dan berlari menuju kebebasan." },
    ],
  },
  {
    id: "12",
    title: "The Bell Jar",
    author: "Sylvia Plath",
    year: 1963,
    subgenre: "Fiksi Psikologis Gelap",
    cover: "covers/12.jpg",
    summary: "Esther Greenwood, mahasiswi cerdas yang meraih magang majalah bergengsi di New York, perlahan merasakan hidupnya terperangkap di bawah 'sungkup kaca' depresi yang mencekik hingga menjalani perawatan psikiatri.",
    chapters: [
      { title: "Bab 1 · Musim Panas di New York", body: "Di tengah gemerlap pesta, hadiah pakaian, dan wawancara redaksi, Esther seharusnya merasa berada di puncak dunia. Namun semakin ramai kota di sekelilingnya, semakin hampa dan terasing perasaannya sendiri." },
      { title: "Bab 2 · Pohon Ara Pilihan Hidup", body: "Esther membayangkan masa depannya seperti pohon ara dengan banyak cabang: penulis, akademisi, petualang, ibu rumah tangga. Ketakutan memilih satu dan kehilangan sisanya membuatnya membeku melihat semua buah gugur." },
      { title: "Bab 3 · Pulang Tanpa Arah", body: "Kembali ke rumah ibunya di pinggiran Boston setelah ditolak kelas menulis musim panas, waktu Esther mulai runtuh. Ia tak lagi mampu membaca, menulis, maupun tidur nyenyak." },
      { title: "Bab 4 · Di Bawah Sungkup Kaca", body: "Esther menggambarkan depresinya seperti duduk terkurung di bawah sungkup kaca laboratorium: di mana pun ia pergi, udara pengap yang sama ikut menyelimuti dan memisahkan dirinya dari dunia nyata." },
      { title: "Bab 5 · Dokter Nolan dan Bangsal Baru", body: "Setelah pengalaman terapi yang traumatis, Esther dipindahkan ke rumah sakit perawatan di bawah bimbingan Dr. Nolan. Pendekatan yang jujur, hangat, dan terukur perlahan membuka celah udara di bawah sungkup kacanya." },
      { title: "Bab 6 · Melangkah Keluar dari Kabut", body: "Menjelang wawancara evaluasi untuk kembali ke kampus, Esther tahu bahwa sungkup kaca itu mungkin sewaktu-waktu dapat turun lagi — tetapi kini ia mengenali tanda-tandanya dan siap menghadapinya." },
    ],
  },
  {
    id: "13",
    title: "The Collector",
    author: "John Fowles",
    year: 1963,
    subgenre: "Thriller Psikologis Klaustrofobia",
    cover: "covers/13.jpg",
    summary: "Frederick Clegg, pegawai kesepian pengoleksi kupu-kupu yang memenangkan lotre, membeli rumah tua terpencil dan menculik mahasiswi seni Miranda Grey untuk 'dikoleksi' di ruang bawah tanah.",
    chapters: [
      { title: "Bab 1 · Pengamatan dari Jauh", body: "Clegg terbiasa mengawetkan kupu-kupu indah di balik kaca. Ketika uang lotre memberinya kebebasan finansial, obsesinya beralih pada Miranda Grey yang selama ini hanya ia ikuti dari seberang jalan." },
      { title: "Bab 2 · Ruang Bawah Tanah yang Disiapkan", body: "Clegg membeli rumah pedesaan dengan ruang bawah tanah kedap suara yang ia isi buku seni, piringan hitam, dan pakaian mahal. Dalam khayalannya yang menyimpang, Miranda akan jatuh cinta jika diberi waktu cukup." },
      { title: "Bab 3 · Catatan Harian Miranda", body: "Sudut pandang bergeser ke buku harian Miranda. Bagi Miranda, sang penculik bukanlah kekasih romantis melainkan sosok hampa tanpa empati yang memperlakukan keindahan sebagai benda mati untuk dimiliki." },
      { title: "Bab 4 · Usaha Melarikan Diri", body: "Miranda mencoba segala cara: membujuk dengan logika, menyelipkan pesan rahasia, hingga berusaha melumpuhkan Clegg saat kesempatan datang. Setiap kegagalan membuat ruangan sempit itu terasa makin mencekik." },
      { title: "Bab 5 · Benturan Dua Dunia", body: "Ketegangan memuncak antara jiwa seni Miranda yang merindukan kebebasan dan pola pikir kaku Clegg yang menolak disalahkan. Ketika Miranda jatuh sakit parah, rasa takut tertangkap membuat Clegg menunda memanggil dokter." },
      { title: "Bab 6 · Koleksi Berikutnya", body: "Akhir kisah meninggalkan rasa dingin yang lama membekas: tanpa penyesalan sejati, Clegg mulai melihat sosok baru di kota dan berpikir bahwa kali ini ia hanya perlu 'belajar dari kesalahan' sebelumnya." },
    ],
  },
  {
    id: "14",
    title: "Perfume",
    author: "Patrick Süskind",
    year: 1985,
    subgenre: "Thriller Gotik Historis",
    cover: "covers/14.jpg",
    summary: "Lahir di pasar ikan Paris abad ke-18 tanpa bau tubuh sendiri tetapi dengan indra penciuman superhuman, Jean-Baptiste Grenouille terobsesi menciptakan parfum paling memikat di dunia dengan cara yang mengerikan.",
    chapters: [
      { title: "Bab 1 · Kelahiran di Pasar Ikan", body: "Di tengah bau paling busuk di Paris tahun 1738, Grenouille selamat dari nasib yang seharusnya merenggutnya. Para perawat merasa ngeri karena bayi itu tidak memiliki aroma tubuh sama sekali, namun hidungnya mampu memetakan seluruh kota." },
      { title: "Bab 2 · Bengkel Parfum Baldini", body: "Grenouille magang pada peracik parfum tua Giuseppe Baldini dan dalam sekejap menciptakan wewangian yang mengguncang bangsawan Paris. Namun tujuannya bukan kekayaan, melainkan belajar teknik penyulingan aroma." },
      { title: "Bab 3 · Kesunyian di Puncak Gunung", body: "Muak dengan bau manusia, Grenouille mengasingkan diri selama tujuh tahun di gua gunung berapi. Di sana ia menyadari kekosongan terbesarnya: ia tidak punya aroma sendiri sehingga tak pernah benar-benar 'ada' bagi orang lain." },
      { title: "Bab 4 · Kota Parfum Grasse", body: "Grenouille menuju Grasse untuk menguasai metode enfleurage — teknik menangkap sari bunga halus dengan lemak dingin. Di kota inilah obsesinya berubah menjadi perburuan rahasia demi mengumpulkan aroma paling murni." },
      { title: "Bab 5 · Aroma Terakhir", body: "Seluruh kota Grasse dicekam ketakutan saat seorang ayah bangsawan berusaha melindungi putrinya, Laure, dari pemburu tak terlihat. Namun ketajaman penciuman Grenouille mampu melacak targetnya dari jarak bermil-mil." },
      { title: "Bab 6 · Satu Tetes yang Menguasai Massa", body: "Saat tertangkap dan dibawa ke tiang eksekusi, Grenouille meneteskan parfum ciptaannya. Ribuan orang seketika jatuh dalam pesona buta — namun ia akhirnya sadar bahwa cinta yang dipaksakan tetap tak mampu mengisi kehampaan dirinya." },
    ],
  },
  {
    id: "15",
    title: "The Talented Mr. Ripley",
    author: "Patricia Highsmith",
    year: 1955,
    subgenre: "Thriller Psikologis",
    cover: "covers/15.jpg",
    summary: "Tom Ripley, pemuda cerdas nan lihai meniru tanda tangan dan suara orang lain, dikirim ke Italia untuk membujuk pewaris kaya Dickie Greenleaf pulang — tetapi malah terobsesi mengambil alih seluruh kehidupan Dickie.",
    chapters: [
      { title: "Bab 1 · Tawaran dari New York", body: "Hidup dari tipu daya kecil di Manhattan, Tom Ripley dikira teman akrab Dickie Greenleaf oleh ayah Dickie yang kaya raya. Tom langsung menerima tiket kapal menuju Italia dengan rencana yang belum sepenuhnya ia sadari." },
      { title: "Bab 2 · Matahari Mongibello", body: "Di desa pesisir Italia yang indah, Tom terpesona oleh gaya hidup santai, kekayaan, dan karisma Dickie. Ia cepat meniru selera pakaian, gestur, serta aksen sang pewaris hingga terasa seperti bayangannya." },
      { title: "Bab 3 · Retaknya Persahabatan", body: "Ketika Dickie mulai bosan dan mencurigai obsesi Tom, ketegangan meledak di atas perahu sewaan di San Remo. Dalam satu keputusan dingin, Tom menyingkirkan Dickie dan memilih mengenakan identitasnya." },
      { title: "Bab 4 · Dua Paspor, Satu Wajah", body: "Tom belajar memalsukan tanda tangan, membalas surat keluarga Greenleaf, dan berpindah kota antara Roma dan Venesia. Setiap pertanyaan dari teman Dickie ia jawab dengan ketenangan yang mengerikan." },
      { title: "Bab 5 · Kunjungan Freddie Miles", body: "Saat Freddie Miles datang ke apartemen Roma dan langsung menyadari ada kejanggalan, Tom bertindak cepat tanpa panik. Permainan kucing-kucingan dengan detektif Italia menguji kecerdikannya sampai batas akhir." },
      { title: "Bab 6 · Berlayar ke Yunani", body: "Lewat surat wasiat palsu yang disusun rapi, Tom lolos dari jeratan hukum dan berlayar menuju Yunani. Namun di balik kemenangan itu, ia tahu setiap pelabuhan baru akan selalu menyimpan bayangan polisi yang menunggunya." },
    ],
  },
  {
    id: "16",
    title: "Psycho",
    author: "Robert Bloch",
    year: 1959,
    subgenre: "Horor Psikologis Klasik",
    cover: "covers/16.jpg",
    summary: "Mary Crane melarikan diri membawa uang curian dan singgah di Motel Bates yang sepi di tengah hujan badai, tempat pemiliknya yang pemalu, Norman Bates, hidup di bawah bayang-bayang ibunya di rumah tua atas bukit.",
    chapters: [
      { title: "Bab 1 · Motel di Pinggir Jalan Lama", body: "Sejak jalan tol baru dibangun, Motel Bates hampir tak pernah disinggahi tamu. Di malam hujan deras, Mary Crane melihat papan neon redup dan memutuskan berhenti untuk beristirahat." },
      { title: "Bab 2 · Makan Malam Bersama Norman", body: "Norman Bates menyambutnya dengan ramah namun gugup. Di ruang belakang yang dipenuhi burung awetan, ia bercerita tentang betapa kesepiannya ia mengurus ibu yang pemarah di rumah tua belakang motel." },
      { title: "Bab 3 · Tirai Kamar Mandi", body: "Setelah memutuskan akan mengembalikan uang curian esok pagi, Mary masuk ke kamar mandi untuk menenangkan diri. Di balik derasnya air hangat, siluet tak terduga mengakhiri pelariannya dalam hitungan detik." },
      { title: "Bab 4 · Penyelidikan Detektif Arbogast", body: "Hilangnya Mary menarik perhatian detektif swasta Milton Arbogast. Kecurigaannya pada buku tamu motel dan rumah tua di atas bukit membawanya terlalu dekat pada rahasia keluarga Bates." },
      { title: "Bab 5 · Lila dan Sam di Rumah Bukit", body: "Adik Mary, Lila, bersama Sam Loomis mendatangi kota kecil itu setelah Arbogast ikut lenyap. Mereka mendapati fakta mengejutkan dari sheriff setempat: Nyonya Bates telah meninggal bertahun-tahun silam." },
      { title: "Bab 6 · Ruang Bawah Tanah Motel Bates", body: "Di ruang bawah tanah yang dingin, Lila menemukan kebenaran mengerikan tentang kepribadian terbelah Norman. Rumah itu tidak pernah dihuni dua orang — hanya satu pikiran yang menolak membiarkan sang ibu pergi." },
    ],
  },
  {
    id: "17",
    title: "The Stepford Wives",
    author: "Ira Levin",
    year: 1972,
    subgenre: "Thriller Paranoia",
    cover: "covers/17.jpg",
    summary: "Fotografer Joanna Eberhart pindah ke kota pinggiran indah Stepford dan mulai curiga mengapa semua istri di sana mendadak berubah menjadi sosok yang terlampau patuh, tanpa ambisi, dan terobsesi pekerjaan rumah.",
    chapters: [
      { title: "Bab 1 · Kota Pinggiran yang Terlalu Rapi", body: "Stepford tampak seperti impian keluarga modern: jalanan bersih, halaman terawat, dan tetangga sopan. Namun Joanna merasa aneh melihat para istri tidak punya minat lain selain membersihkan rumah." },
      { title: "Bab 2 · Perkumpulan Pria Stepford", body: "Semua suami bergabung dalam Asosiasi Pria di rumah besar atas bukit, dipimpin mantan insinyur taman hiburan yang ahli animatronik. Istri-istri dilarang masuk dan tidak pernah tahu apa yang dibahas di sana." },
      { title: "Bab 3 · Persahabatan dengan Bobbie dan Charmaine", body: "Joanna merasa lega menemukan dua tetangga baru yang cerdas dan mandiri seperti dirinya. Namun satu per satu, setelah akhir pekan romantis bersama suami mereka, kepribadian mereka berubah total dalam semalam." },
      { title: "Bab 4 · Arsip Koran Lama", body: "Mencurigai pencemaran kimia air minum, Joanna memeriksa arsip perpustakaan dan menemukan bahwa banyak istri Stepford dahulu adalah aktivis, jurnalis, dan profesional berprestasi sebelum tiba-tiba menghilang dari dunia publik." },
      { title: "Bab 5 · Perubahan Bobbie", body: "Ketika Bobbie yang tadinya paling vokal mendadak berdandan rapi, berbicara datar, dan tak lagi peduli pada persahabatan mereka, paranoia Joanna berubah menjadi kepastian yang mencekam." },
      { title: "Bab 6 · Malam Hujan di Rumah Besar", body: "Saat Joanna berusaha melarikan diri bersama anak-anaknya, ia menyadari seluruh kota bekerja sama menahannya. Babak akhir di supermarket Stepford memperlihatkan senyum sempurna yang terasa jauh lebih mengerikan daripada jeritan." },
    ],
  },
  {
    id: "18",
    title: "No Country for Old Men",
    author: "Cormac McCarthy",
    year: 2005,
    subgenre: "Thriller Neo-Noir",
    cover: "covers/18.jpg",
    summary: "Di gurun perbatasan Texas tahun 1980, pemburu Llewelyn Moss menemukan tas berisi dua juta dolar di lokasi transaksi narkoba yang gagal — memicu pengejaran tanpa ampun dari pembunuh berdarah dingin Anton Chigurh.",
    chapters: [
      { title: "Bab 1 · Tas di Tengah Gurun", body: "Saat berburu antelop, Llewelyn Moss menemukan deretan mobil penuh lubang peluru dan sebuah koper kulit berisi uang tunai dua juta dolar. Keputusan untuk mengambilnya mengubah hidupnya menjadi pelarian tanpa jeda." },
      { title: "Bab 2 · Pemburu dengan Tabung Udara", body: "Anton Chigurh disewa untuk merebut kembali uang tersebut. Ia tidak bernegosiasi dan tidak mengenal belas kasihan; baginya nasib manusia bisa ditentukan lewat satu lemparan koin di meja kasir." },
      { title: "Bab 3 · Pemancar di Balik Lembaran Uang", body: "Moss mengira dirinya sudah selangkah lebih maju saat berpindah motel. Namun di dalam tumpukan uang tersembunyi pemancar sinyal kecil yang menuntun Chigurh tepat ke depan pintu kamarnya." },
      { title: "Bab 4 · Baku Tembak di Jalanan Kota Perbatasan", body: "Di tengah malam kota Eagle Pass, Moss dan Chigurh saling melukai dalam baku tembak brutal. Ketegangan memuncak ketika Moss berusaha melindungi istrinya, Carla Jean, agar tidak terseret ke dalam perburuan." },
      { title: "Bab 5 · Renungan Sheriff Ed Tom Bell", body: "Sheriff tua Ed Tom Bell selalu datang satu langkah terlambat di setiap lokasi kejadian. Ia merasakan bahwa gelombang kekerasan baru ini melampaui hukum dan moralitas lama yang ia kenal sepanjang hidupnya." },
      { title: "Bab 6 · Dua Mimpi di Akhir Masa Tugas", body: "Setelah tragedi tak terhindarkan menutup perburuan, Sheriff Bell memilih pensiun. Dalam penutup yang tenang namun menghantui, ia mengingat mimpi tentang ayahnya yang membawa api kecil melintasi dingin dan gelapnya pegunungan." },
    ],
  },
];

const VAULT_KEY = "lantaib3-pustaka-v1";

export function getUnlockedIds(): string[] {
  try {
    const raw = localStorage.getItem(VAULT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.filter((x) => typeof x === "string");
  } catch {}
  return [];
}

export function saveUnlockedIds(ids: string[]): void {
  try {
    const uniq = Array.from(new Set(ids));
    localStorage.setItem(VAULT_KEY, JSON.stringify(uniq));
  } catch {}
}

export function unlockBooks(count: number): HorrorBook[] {
  const current = new Set(getUnlockedIds());
  const locked = BOOKS.filter((b) => !current.has(b.id));
  const picked: HorrorBook[] = [];
  for (let i = 0; i < count && locked.length > 0; i++) {
    const idx = Math.floor(Math.random() * locked.length);
    const [b] = locked.splice(idx, 1);
    current.add(b.id);
    picked.push(b);
  }
  // If all already unlocked, return random books for display
  if (picked.length === 0 && count > 0) {
    for (let i = 0; i < Math.min(count, BOOKS.length); i++) {
      picked.push(BOOKS[Math.floor(Math.random() * BOOKS.length)]);
    }
  }
  saveUnlockedIds(Array.from(current));
  return picked;
}

export function unlockAllBooks(): void {
  saveUnlockedIds(BOOKS.map((b) => b.id));
}
