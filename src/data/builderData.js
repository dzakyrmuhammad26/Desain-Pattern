function findMatchingLines(code, predicate) {
  return code
    .replace(/\n$/, '')
    .split('\n')
    .reduce((acc, line, idx) => {
      if (predicate(line, idx + 1)) acc.push(idx + 1)
      return acc
    }, [])
}

const builderLatihan2Director = `class Director {
    public void constructSportsCar(Builder builder) {
        builder.reset();
        builder.setType("SPORTS_CAR");
        builder.setSeats(2);
        builder.setEngineVolume(3.0);
        builder.setTransmission("SEMI_AUTOMATIC");
        builder.setTripComputer(true);
        builder.setGpsNavigator(true);
    }

    public void constructSUV(Builder builder) {
        builder.reset();
        builder.setType("SUV");
        builder.setSeats(4);
        builder.setEngineVolume(2.5);
        builder.setTransmission("MANUAL");
        builder.setGpsNavigator(true);
    }

    public void constructCityCar(Builder builder) {
        builder.reset();
        builder.setType("CITY_CAR");
        builder.setSeats(2);
        builder.setEngineVolume(1.2);
        builder.setTransmission("AUTOMATIC");
        builder.setTripComputer(true);
        builder.setGpsNavigator(true);
    }
}`

const builderLatihan2Green = findMatchingLines(builderLatihan2Director, (_, ln) => ln >= 21 && ln <= 29)

export const builderDoc = {
  id: 'builder',
  category: 'Creational Pattern • Studi Kasus Java',
  title: 'Builder',
  subtitle:
    'Modul belajar mandiri. Studi kasus perakitan mobil (Car) dan buku panduan (Manual) dalam bahasa Java.',
  sections: [
    {
      id: 'bld-sebelum-mulai',
      navLabel: 'Sebelum Mulai',
      title: 'Sebelum Mulai',
      blocks: [
        {
          type: 'text',
          text: `Modul ini mengasumsikan kamu sudah memahami \`class\` dan \`object\`, \`interface\`, \`implements\`, serta gagasan dasar pemisahan pembuatan objek dari modul **Factory Method** dan **Abstract Factory**.`,
        },
        {
          type: 'text',
          text: `Kalau Factory Method dan Abstract Factory fokus menjawab *"objek atau keluarga apa yang dibuat"*, **Builder** fokus menjawab masalah lain: *"bagaimana merakit satu objek kompleks secara bertahap (step-by-step), dan bagaimana proses perakitan yang sama bisa menghasilkan bentuk produk yang berbeda."* **Baca berurutan dan jangan melompat**, karena setiap bagian memakai kesimpulan bagian sebelumnya.`,
        },
        {
          type: 'callout',
          calloutType: 'info',
          title: 'CATATAN',
          text: `Pada slide kampus, contoh \`Car\` dipecah menjadi 12 file di beberapa package agar mendekati proyek nyata. Di modul ini kita ringkas menjadi program 1 file yang utuh dan sudah dikompilasi serta dijalankan dengan JDK, supaya perhatianmu tertuju ke pola Builder tanpa tersesat di urusan import package.`,
        },
        {
          type: 'callout',
          calloutType: 'perhatian',
          title: 'PERHATIAN',
          text: `Simpan dua program utama (**Kode 1** dan **Kode 2**) di **folder yang berbeda**. Keduanya memakai nama class yang sama, seperti \`Car\` dan \`Manual\`, dengan isi yang berbeda. Jika digabung dalam satu folder, hasil kompilasi saling menimpa.`,
        },
        {
          type: 'text',
          text: `Sebaiknya ketik ulang kodenya sendiri, jangan copy-paste, supaya kamu memperhatikan detail yang mudah terlewat saat hanya membaca.`,
        },
      ],
    },
    {
      id: 'bld-pengertian-struktur',
      navLabel: '1. Pengertian, Struktur & Kapan Digunakan',
      title: '1. Pengertian, Struktur, dan Kapan Digunakan',
      subsections: [
        { id: 'bld-definisi-awal', title: 'Definisi' },
        { id: 'bld-struktur-umum', title: 'Gambar Struktur Umum' },
        { id: 'bld-kapan-digunakan', title: 'Kapan Digunakan' },
      ],
      blocks: [
        {
          type: 'heading',
          id: 'bld-definisi-awal',
          text: 'Definisi',
        },
        {
          type: 'callout',
          calloutType: 'definisi',
          title: 'DEFINISI',
          text: `**Builder** adalah pola desain kreasi objek (*creational design pattern*) yang memisahkan proses konstruksi suatu objek kompleks dari representasinya, sehingga langkah perakitan yang sama dapat menghasilkan representasi objek yang berbeda.`,
        },
        {
          type: 'text',
          text: `Gagasan intinya adalah merakit objek kompleks secara bertahap lewat langkah-langkah kecil yang jelas, alih-alih memadatkan seluruh parameter ke dalam satu constructor raksasa atau membuat terlalu banyak subclass.`,
        },
        {
          type: 'heading',
          id: 'bld-struktur-umum',
          text: 'Gambar Struktur Umum',
        },
        {
          type: 'text',
          text: `Berikut peta hubungan antar-peran pada pola Builder secara umum sebelum masuk ke studi kasus:`,
        },
        {
          type: 'uml',
          diagram: 'builder-generic',
        },
        {
          type: 'heading',
          id: 'bld-kapan-digunakan',
          text: 'Kapan Digunakan',
        },
        {
          type: 'text',
          text: `- Ketika objek membutuhkan banyak konfigurasi opsional sehingga constructor-nya mulai terlalu panjang (*Telescoping Constructor*) penuh argumen \`true\`/\`false\`/\`null\`.\n- Ketika algoritma pembuatan objek harus independen dari komponen penyusunnya dan dapat dipakai untuk menghasilkan **beragam representasi berbeda** (misal objek \`Car\` dan dokumen \`Manual\`).\n- Ketika proses perakitan memerlukan kontrol bertahap sebelum objek akhir siap dipakai.`,
        },
      ],
    },
    {
      id: 'bld-latar-belakang',
      navLabel: '2. Latar Belakang Masalah',
      title: '2. Latar Belakang Masalah',
      blocks: [
        {
          type: 'text',
          text: `Bayangkan kamu membangun sistem pabrik perakitan mobil. Setiap mobil memiliki banyak pilihan komponen: tipe (\`SPORTS_CAR\`, \`CITY_CAR\`, \`SUV\`), jumlah kursi (\`seats\`), kapasitas mesin (\`engineVolume\`), jenis transmisi (\`transmission\`), fitur \`TripComputer\`, dan fitur \`GPSNavigator\`.`,
        },
        {
          type: 'text',
          text: `Selain membuat objek mobil (**\`Car\`**), pabrik juga harus mencetak **buku panduan (\`Manual\`)** yang menjelaskan fitur sesuai mobil yang dirakit—misalnya SUV tidak punya Trip Computer, sedangkan Sports Car punya semuanya. Kedua hasil itu berasal dari spesifikasi yang sama, tetapi wujudnya berbeda: yang satu objek mobil, yang satu teks panduan.`,
        },
        {
          type: 'text',
          text: `Pada pendekatan awal tanpa pattern (**Kode 1**), class \`Car\` dan \`Manual\` langsung menerima seluruh parameter konfigurasi lewat **satu constructor panjang**. Untuk membuat \`SportsCar\` beserta panduannya, client mengisi seluruh argumen tersebut dua kali di \`main\`.`,
        },
        {
          type: 'code',
          label: 'Kode 1',
          title: 'TanpaBuilderApp.java',
          code: `// Kode 1: Tanpa Builder (Telescoping Constructor & duplikasi perakitan)
class Car {
    private final String type;
    private final int seats;
    private final double engineVolume;
    private final String transmission;
    private final boolean hasTripComputer;
    private final boolean hasGps;

    public Car(String type, int seats, double engineVolume,
               String transmission, boolean hasTripComputer, boolean hasGps) {
        this.type = type;
        this.seats = seats;
        this.engineVolume = engineVolume;
        this.transmission = transmission;
        this.hasTripComputer = hasTripComputer;
        this.hasGps = hasGps;
    }

    public String info() {
        return "Mobil " + type + " | Kursi: " + seats
            + " | Mesin: " + engineVolume + "L | Transmisi: " + transmission
            + " | TripComputer: " + (hasTripComputer ? "Ya" : "Tidak")
            + " | GPS: " + (hasGps ? "Ya" : "Tidak");
    }
}

class Manual {
    private final String type;
    private final int seats;
    private final double engineVolume;
    private final String transmission;
    private final boolean hasTripComputer;
    private final boolean hasGps;

    public Manual(String type, int seats, double engineVolume,
                  String transmission, boolean hasTripComputer, boolean hasGps) {
        this.type = type;
        this.seats = seats;
        this.engineVolume = engineVolume;
        this.transmission = transmission;
        this.hasTripComputer = hasTripComputer;
        this.hasGps = hasGps;
    }

    public String print() {
        return "=== Panduan " + type + " ===\\n"
            + "Kursi: " + seats + ", Mesin: " + engineVolume + "L, Transmisi: " + transmission + "\\n"
            + "Trip Computer: " + (hasTripComputer ? "Tersedia" : "N/A") + "\\n"
            + "GPS Navigator: " + (hasGps ? "Tersedia" : "N/A");
    }
}

public class TanpaBuilderApp {
    public static void main(String[] args) {
        Car sportsCar = new Car("SPORTS_CAR", 2, 3.0, "SEMI_AUTOMATIC", true, true);
        Manual sportsManual = new Manual("SPORTS_CAR", 2, 3.0, "SEMI_AUTOMATIC", true, true);

        Car suvCar = new Car("SUV", 4, 2.5, "MANUAL", false, true);

        System.out.println(sportsCar.info());
        System.out.println(sportsManual.print());
        System.out.println(suvCar.info());
    }
}`,
        },
        {
          type: 'code',
          variant: 'output',
          label: 'Output',
          code: `Mobil SPORTS_CAR | Kursi: 2 | Mesin: 3.0L | Transmisi: SEMI_AUTOMATIC | TripComputer: Ya | GPS: Ya
=== Panduan SPORTS_CAR ===
Kursi: 2, Mesin: 3.0L, Transmisi: SEMI_AUTOMATIC
Trip Computer: Tersedia
GPS Navigator: Tersedia
Mobil SUV | Kursi: 4 | Mesin: 2.5L | Transmisi: MANUAL | TripComputer: Tidak | GPS: Ya`,
        },
        {
          type: 'text',
          text: `Programnya berjalan benar. Namun perhatikan bagaimana client memanggil constructor \`Car\` dan \`Manual\` di \`main\`. Pada bagian berikutnya kita lihat empat masalah di balik cara tersebut.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'main',
          yellowLines: [1, 2, 4],
          code: `Car sportsCar = new Car("SPORTS_CAR", 2, 3.0, "SEMI_AUTOMATIC", true, true);
Manual sportsManual = new Manual("SPORTS_CAR", 2, 3.0, "SEMI_AUTOMATIC", true, true);

Car suvCar = new Car("SUV", 4, 2.5, "MANUAL", false, true);`,
        },
      ],
    },
    {
      id: 'bld-masalah-kode',
      navLabel: '3. Masalah pada Kode Tersebut',
      title: '3. Masalah pada Kode Tersebut',
      blocks: [
        {
          type: 'text',
          text: `Tidak ada yang salah dengan hasil **Kode 1**, tetapi cara objek kompleks dibuat akan menyulitkan ketika pilihan komponen bertambah. Ada **empat hal** yang perlu diperhatikan.`,
        },
        {
          type: 'heading',
          id: 'bld-masalah-constructor',
          text: 'Constructor raksasa (Telescoping Constructor) sulit dibaca',
        },
        {
          type: 'text',
          text: `Saat melihat baris \`new Car("SPORTS_CAR", 2, 3.0, "SEMI_AUTOMATIC", true, true)\`, pembaca tidak langsung tahu arti \`true\` yang pertama dan \`true\` yang kedua tanpa membuka definisi class \`Car\`. Kalau nanti mobil punya 12 opsi (sunroof, sensor parkir, kamera, warna, airbag), deretan \`true, false, null, ...\` menjadi sangat panjang dan rawan salah urut (*bad design* seperti contoh \`new House(4, 2, 4, true, null, null, null, ...)\` di slide kuliah).`,
        },
        {
          type: 'code',
          label: 'Ilustrasi Bad Design',
          title: 'Parameter panjang & tidak jelas',
          yellowLines: [1, 2],
          code: `// Sulit dibaca dan rawan tertukar urutan parameter bertipe sama
new Car("SPORTS_CAR", 2, 3.0, "SEMI_AUTOMATIC", true, false, true, false, null);`,
        },
        {
          type: 'heading',
          id: 'bld-masalah-opsional',
          text: 'Opsi yang tidak dipakai tetap harus diisi',
        },
        {
          type: 'text',
          text: `Saat membuat \`suvCar\` yang tidak memakai Trip Computer, client tetap terpaksa menulis \`false\` (atau \`null\` jika berbentuk objek) pada constructor. Sebagian developer mencoba menghindarinya dengan membuat banyak subclass—seperti \`CarWithGps\`, \`CarWithTripComputer\`, \`CarWithGpsAndTripComputer\`—tetapi itu justru memicu **ledakan jumlah subclass** untuk setiap kombinasi fitur.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'main',
          yellowLines: [1],
          code: `Car suvCar = new Car("SUV", 4, 2.5, "MANUAL", false, true);  // harus isi false meski tidak pakai`,
        },
        {
          type: 'heading',
          id: 'bld-masalah-duplikasi-resep',
          text: 'Resep perakitan diulang untuk tiap representasi berbeda',
        },
        {
          type: 'text',
          text: `Untuk mendapatkan \`Car\` dan \`Manual\` dari jenis mobil yang sama (\`SPORTS_CAR\`), seluruh daftar spesifikasi harus ditulis ulang dua kali. Jika suatu saat standar Sports Car diubah menjadi 4 kursi atau mesin 3.5L dan client lupa memperbarui baris \`Manual\`, buku panduan menjadi tidak cocok dengan mobilnya.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'Duplikasi spesifikasi Sports Car',
          yellowLines: [1, 2],
          code: `Car sportsCar = new Car("SPORTS_CAR", 2, 3.0, "SEMI_AUTOMATIC", true, true);
Manual sportsManual = new Manual("SPORTS_CAR", 2, 3.0, "SEMI_AUTOMATIC", true, true);`,
        },
        {
          type: 'heading',
          id: 'bld-masalah-campur',
          text: 'Langkah konstruksi bercampur dengan objek hasil akhir',
        },
        {
          type: 'text',
          text: `Jika semua bagian dirakit sekaligus di constructor, atau sebaliknya memakai setter langsung di objek \`Car\`, tidak ada pemisahan yang jelas antara **tahap merakit** dengan **objek yang sudah jadi**—client bisa saja memakai objek \`Car\` sebelum komponennya selesai dipasang.`,
        },
        {
          type: 'callout',
          calloutType: 'intinya',
          title: 'INTINYA',
          text: `Keempat masalah itu bersumber dari satu hal yang sama: **proses konstruksi bertahap dipadatkan ke dalam satu constructor besar** dan **terikat langsung ke satu representasi produk**.`,
        },
      ],
    },
    {
      id: 'bld-alasan-pattern',
      navLabel: '4. Alasan Builder Digunakan',
      title: '4. Alasan Builder Digunakan',
      blocks: [
        {
          type: 'text',
          text: `Perhatikan bahwa proses merakit \`SPORTS_CAR\` maupun \`SUV\` selalu terdiri dari langkah-langkah sederhana: atur tipe, jumlah kursi, mesin, transmisi, lalu fitur tambahan bila perlu. Hanya isi langkah dan hasil akhirnya yang bisa berbeda (\`Car\` atau \`Manual\`).`,
        },
        {
          type: 'text',
          text: `Arah perbaikannya menjadi jelas:`,
        },
        {
          type: 'text',
          text: `1. Keluarkan langkah-langkah pembuatan dari class produk, lalu taruh sebagai method terpisah yang deskriptif (\`setSeats\`, \`setEngineVolume\`, \`setGpsNavigator\`, dll.) di sebuah interface **\`Builder\`**.\n2. Buat **\`ConcreteBuilder\`** untuk tiap representasi hasil (\`CarBuilder\` menghasilkan \`Car\`, \`CarManualBuilder\` menghasilkan \`Manual\`), masing-masing menyimpan rakitan sementara sampai siap diambil lewat **\`getResult()\`**.\n3. Taruh urutan perakitan baku (\`constructSportsCar\`, \`constructSUV\`) ke dalam class **\`Director\`**, sehingga resep yang sama bisa dipakai ulang pada builder mana pun.`,
        },
        {
          type: 'code',
          label: 'Gambaran hasilnya',
          title: 'Builder dan Director',
          yellowLines: [1, 2, 3, 4, 11, 12],
          code: `interface Builder {
    void reset();
    void setType(String type);
    void setSeats(int seats);
    // ... langkah konstruksi lainnya
}

class Director {
    public void constructSUV(Builder builder) {
        builder.reset();
        builder.setType("SUV");
        builder.setSeats(4);
        // hanya memanggil langkah yang dibutuhkan
    }
}`,
        },
        {
          type: 'callout',
          calloutType: 'definisi',
          title: 'DEFINISI',
          text: `**Builder** adalah pola desain kreasi objek (*creational design pattern*) yang memisahkan konstruksi suatu objek kompleks dari representasinya, sehingga proses konstruksi yang sama dapat menghasilkan representasi yang berbeda.`,
        },
        {
          type: 'text',
          text: `Jadi alasan Builder digunakan ada dua. **Pertama**, objek kompleks dibangun langkah demi langkah dengan method yang jelas terbaca (tanpa constructor raksasa atau banyak subclass). **Kedua**, urutan perakitan yang sama dapat menghasilkan representasi berbeda (\`Car\` dan \`Manual\`) secara konsisten.`,
        },
      ],
    },
    {
      id: 'bld-implementasi',
      navLabel: '5. Implementasi Builder',
      title: '5. Implementasi Builder',
      blocks: [
        {
          type: 'text',
          text: `Studi kasus dan hasil yang dicetak identik dengan **Kode 1**. Perhatikan bagaimana \`Director\` memanggil langkah perakitan satu per satu lewat interface \`Builder\`, lalu \`getResult()\` dipanggil pada masing-masing Concrete Builder.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'DenganBuilderApp.java',
          code: `// Product 1
class Car {
    private final String type;
    private final int seats;
    private final double engineVolume;
    private final String transmission;
    private final boolean hasTripComputer;
    private final boolean hasGps;

    public Car(String type, int seats, double engineVolume,
               String transmission, boolean hasTripComputer, boolean hasGps) {
        this.type = type;
        this.seats = seats;
        this.engineVolume = engineVolume;
        this.transmission = transmission;
        this.hasTripComputer = hasTripComputer;
        this.hasGps = hasGps;
    }

    public String info() {
        return "Mobil " + type + " | Kursi: " + seats
            + " | Mesin: " + engineVolume + "L | Transmisi: " + transmission
            + " | TripComputer: " + (hasTripComputer ? "Ya" : "Tidak")
            + " | GPS: " + (hasGps ? "Ya" : "Tidak");
    }
}

// Product 2: representasi berbeda dari proses konstruksi yang sama
class Manual {
    private final String type;
    private final int seats;
    private final double engineVolume;
    private final String transmission;
    private final boolean hasTripComputer;
    private final boolean hasGps;

    public Manual(String type, int seats, double engineVolume,
                  String transmission, boolean hasTripComputer, boolean hasGps) {
        this.type = type;
        this.seats = seats;
        this.engineVolume = engineVolume;
        this.transmission = transmission;
        this.hasTripComputer = hasTripComputer;
        this.hasGps = hasGps;
    }

    public String print() {
        return "=== Panduan " + type + " ===\\n"
            + "Kursi: " + seats + ", Mesin: " + engineVolume + "L, Transmisi: " + transmission + "\\n"
            + "Trip Computer: " + (hasTripComputer ? "Tersedia" : "N/A") + "\\n"
            + "GPS Navigator: " + (hasGps ? "Tersedia" : "N/A");
    }
}

// Builder: kontrak langkah-langkah konstruksi
interface Builder {
    void reset();
    void setType(String type);
    void setSeats(int seats);
    void setEngineVolume(double volume);
    void setTransmission(String transmission);
    void setTripComputer(boolean active);
    void setGpsNavigator(boolean active);
}

// Concrete Builder 1: merakit objek Car
class CarBuilder implements Builder {
    private String type;
    private int seats;
    private double engineVolume;
    private String transmission;
    private boolean hasTripComputer;
    private boolean hasGps;

    @Override
    public void reset() {
        this.type = null;
        this.seats = 0;
        this.engineVolume = 0;
        this.transmission = null;
        this.hasTripComputer = false;
        this.hasGps = false;
    }

    @Override public void setType(String type) { this.type = type; }
    @Override public void setSeats(int seats) { this.seats = seats; }
    @Override public void setEngineVolume(double volume) { this.engineVolume = volume; }
    @Override public void setTransmission(String transmission) { this.transmission = transmission; }
    @Override public void setTripComputer(boolean active) { this.hasTripComputer = active; }
    @Override public void setGpsNavigator(boolean active) { this.hasGps = active; }

    public Car getResult() {
        return new Car(type, seats, engineVolume, transmission, hasTripComputer, hasGps);
    }
}

// Concrete Builder 2: merakit objek Manual dengan langkah yang sama
class CarManualBuilder implements Builder {
    private String type;
    private int seats;
    private double engineVolume;
    private String transmission;
    private boolean hasTripComputer;
    private boolean hasGps;

    @Override
    public void reset() {
        this.type = null;
        this.seats = 0;
        this.engineVolume = 0;
        this.transmission = null;
        this.hasTripComputer = false;
        this.hasGps = false;
    }

    @Override public void setType(String type) { this.type = type; }
    @Override public void setSeats(int seats) { this.seats = seats; }
    @Override public void setEngineVolume(double volume) { this.engineVolume = volume; }
    @Override public void setTransmission(String transmission) { this.transmission = transmission; }
    @Override public void setTripComputer(boolean active) { this.hasTripComputer = active; }
    @Override public void setGpsNavigator(boolean active) { this.hasGps = active; }

    public Manual getResult() {
        return new Manual(type, seats, engineVolume, transmission, hasTripComputer, hasGps);
    }
}

// Director: menyimpan urutan langkah (resep) perakitan standar
class Director {
    public void constructSportsCar(Builder builder) {
        builder.reset();
        builder.setType("SPORTS_CAR");
        builder.setSeats(2);
        builder.setEngineVolume(3.0);
        builder.setTransmission("SEMI_AUTOMATIC");
        builder.setTripComputer(true);
        builder.setGpsNavigator(true);
    }

    public void constructSUV(Builder builder) {
        builder.reset();
        builder.setType("SUV");
        builder.setSeats(4);
        builder.setEngineVolume(2.5);
        builder.setTransmission("MANUAL");
        builder.setGpsNavigator(true);
    }
}

// Client
public class DenganBuilderApp {
    public static void main(String[] args) {
        Director director = new Director();

        CarBuilder carBuilder = new CarBuilder();
        director.constructSportsCar(carBuilder);
        Car sportsCar = carBuilder.getResult();

        CarManualBuilder manualBuilder = new CarManualBuilder();
        director.constructSportsCar(manualBuilder);
        Manual sportsManual = manualBuilder.getResult();

        director.constructSUV(carBuilder);
        Car suvCar = carBuilder.getResult();

        System.out.println(sportsCar.info());
        System.out.println(sportsManual.print());
        System.out.println(suvCar.info());
    }
}`,
        },
        {
          type: 'code',
          variant: 'output',
          label: 'Output',
          code: `Mobil SPORTS_CAR | Kursi: 2 | Mesin: 3.0L | Transmisi: SEMI_AUTOMATIC | TripComputer: Ya | GPS: Ya
=== Panduan SPORTS_CAR ===
Kursi: 2, Mesin: 3.0L, Transmisi: SEMI_AUTOMATIC
Trip Computer: Tersedia
GPS Navigator: Tersedia
Mobil SUV | Kursi: 4 | Mesin: 2.5L | Transmisi: MANUAL | TripComputer: Tidak | GPS: Ya`,
        },
      ],
    },
    {
      id: 'bld-penjelasan-kode',
      navLabel: '6. Penjelasan Kode',
      title: '6. Penjelasan Kode',
      subsections: [
        { id: 'bld-sub-peran', title: '6.1 Pembagian peran' },
        { id: 'bld-sub-berjalan', title: '6.2 Yang terjadi saat program berjalan' },
        { id: 'bld-sub-perbedaan', title: '6.3 Perbedaannya dengan versi tanpa Builder' },
        { id: 'bld-sub-harga', title: '6.4 Harga yang dibayar dan batasannya' },
      ],
      blocks: [
        {
          type: 'heading',
          id: 'bld-sub-peran',
          text: '6.1 Pembagian peran',
        },
        {
          type: 'text',
          text: `Builder membagi konstruksi objek ke dalam **empat peran inti** (ditambah \`Client\`). Berikut diagram dan perannya pada **Kode 2**:`,
        },
        {
          type: 'uml',
          diagram: 'builder',
        },
        {
          type: 'text',
          text: `1. **\`Builder\` (\`interface Builder\`)**: Mendeklarasikan semua langkah konstruksi yang mungkin dibutuhkan (\`reset\`, \`setType\`, \`setSeats\`, \`setEngineVolume\`, \`setTransmission\`, \`setTripComputer\`, \`setGpsNavigator\`).\n2. **Concrete Builder (\`CarBuilder\` dan \`CarManualBuilder\`)**: Mengimplementasikan langkah konstruksi tersebut untuk membangun representasi produk masing-masing. Perhatikan bahwa method **\`getResult()\`** diletakkan di masing-masing Concrete Builder (bukan di interface \`Builder\`), karena tipe kembalian \`Car\` dan \`Manual\` berbeda!\n3. **Product (\`Car\` dan \`Manual\`)**: Objek akhir yang dihasilkan. Keduanya tidak wajib memiliki superclass atau interface yang sama.\n4. **\`Director\`**: Menentukan urutan panggilan langkah konstruksi untuk konfigurasi populer seperti \`constructSportsCar()\` dan \`constructSUV()\`. Director hanya mengenal interface \`Builder\`.`,
        },
        {
          type: 'heading',
          id: 'bld-sub-berjalan',
          text: '6.2 Yang terjadi saat program berjalan',
        },
        {
          type: 'text',
          text: `Ikuti perjalanan perakitan **\`SportsCar\`** hingga menghasilkan **\`Car\`** dan **\`Manual\`** secara bertahap.`,
        },
        {
          type: 'trace',
          steps: [
            {
              stepLabel: 'Langkah 1',
              codeTitle: 'main — menyiapkan Director & CarBuilder',
              description: `Client membuat \`Director\` dan \`CarBuilder\`, lalu menyerahkan \`carBuilder\` ke \`director.constructSportsCar(carBuilder)\`.`,
              yellowLines: [1, 2, 3],
              code: `Director director = new Director();
CarBuilder carBuilder = new CarBuilder();
director.constructSportsCar(carBuilder);`,
            },
            {
              stepLabel: 'Langkah 2',
              codeTitle: 'Director.constructSportsCar()',
              description: `\`Director\` memanggil \`reset()\` terlebih dahulu agar sisa rakitan sebelumnya bersih, lalu menjalankan urutan langkah untuk Sports Car lewat interface \`Builder\`.`,
              yellowLines: [2, 3, 4, 5, 6, 7, 8],
              code: `public void constructSportsCar(Builder builder) {
    builder.reset();
    builder.setType("SPORTS_CAR");
    builder.setSeats(2);
    builder.setEngineVolume(3.0);
    builder.setTransmission("SEMI_AUTOMATIC");
    builder.setTripComputer(true);
    builder.setGpsNavigator(true);
}`,
            },
            {
              stepLabel: 'Langkah 3',
              codeTitle: 'CarBuilder — menyimpan konfigurasi sementara',
              description: `Karena objek yang diberikan adalah \`CarBuilder\`, seluruh nilai disimpan di atribut internal \`CarBuilder\` tanpa bisa diakses langsung sebelum selesai.`,
              yellowLines: [1, 2],
              code: `public Car getResult() {
    return new Car(type, seats, engineVolume, transmission, hasTripComputer, hasGps);
}`,
            },
            {
              stepLabel: 'Langkah 4',
              codeTitle: 'main — mengambil hasil & memakai ulang resep untuk Manual',
              description: `Client mengambil hasil mobil dari \`carBuilder.getResult()\`, lalu memakai ulang **method \`constructSportsCar()\` yang sama** dengan \`CarManualBuilder\` untuk mencetak buku panduannya.`,
              yellowLines: [1, 3, 4, 5],
              code: `Car sportsCar = carBuilder.getResult();

CarManualBuilder manualBuilder = new CarManualBuilder();
director.constructSportsCar(manualBuilder);
Manual sportsManual = manualBuilder.getResult();`,
            },
          ],
          summaryText: `Perhatikan bahwa \`constructSUV()\` tidak pernah memanggil \`builder.setTripComputer(...)\` karena sudah di-reset ke \`false\` oleh \`builder.reset()\`. Resep hanya menyebut langkah yang relevan.`,
        },
        {
          type: 'heading',
          id: 'bld-sub-perbedaan',
          text: '6.3 Perbedaannya dengan versi tanpa Builder',
        },
        {
          type: 'table',
          headers: ['Aspek', 'Tanpa Builder (Kode 1)', 'Dengan Builder (Kode 2)'],
          rows: [
            [
              'Cara membangun objek',
              'Satu constructor panjang penuh argumen posisi tetap (`true, true, false`).',
              'Langkah kecil bertahap dengan nama method jelas (`setSeats(4)`, `setGpsNavigator(true)`).',
            ],
            [
              'Komponen opsional',
              'Tetap wajib diisi `false` / `null` saat tidak dipakai.',
              'Cukup dilewati setelah `reset()`; builder sudah memberi nilai default.',
            ],
            [
              'Konsistensi `Car` & `Manual`',
              'Spesifikasi ditulis 2 kali di `main`; rawan tidak sinkron.',
              'Satu resep di `Director` dipakai bersama oleh `CarBuilder` & `CarManualBuilder`.',
            ],
            [
              'Tambah representasi baru',
              'Harus menulis ulang seluruh spesifikasi di client.',
              'Cukup buat 1 `ConcreteBuilder` baru; `Director` dan `Car` tidak disentuh.',
            ],
          ],
        },
        {
          type: 'heading',
          id: 'bld-sub-harga',
          text: '6.4 Harga yang dibayar dan batasannya',
        },
        {
          type: 'text',
          text: `Builder menambah jumlah class dan interface di awal (\`Builder\`, \`CarBuilder\`, \`CarManualBuilder\`, \`Director\`). Jika objekmu sederhana (hanya punya 2–3 field wajib dan satu representasi), memakai constructor biasa jauh lebih tepat dan ringkas.`,
        },
        {
          type: 'text',
          text: `Selain itu, **\`Director\` bersifat opsional**. Dalam pemrograman Java modern, client sering memanggil method builder secara berantai (**Fluent Builder** tanpa Director), misalnya ketika setiap konfigurasi di client bersifat unik dan tidak perlu "resep standar". Director baru sangat terasa manfaatnya ketika ada konfigurasi standar yang sering diulang atau saat harus menghasilkan beberapa representasi berbeda.`,
        },
        {
          type: 'callout',
          calloutType: 'sering-tertukar',
          title: 'SERING TERTUKAR',
          text: `**Builder vs Abstract Factory**: Abstract Factory langsung mengembalikan satu keluarga produk jadi dalam satu panggilan (\`factory.createConnection()\`). Sebaliknya, **Builder** fokus merakit **satu objek kompleks secara bertahap** melalui banyak langkah konfigurasi, dan produk akhirnya baru diambil pada langkah terakhir (\`getResult()\`).`,
        },
      ],
    },
    {
      id: 'bld-latihan',
      navLabel: '7. Latihan',
      title: '7. Latihan',
      blocks: [
        {
          type: 'text',
          text: `Kerjakan terlebih dahulu sebelum membuka kunci jawaban.`,
        },
        {
          type: 'exercises',
          items: [
            {
              id: 'bld-lat-1',
              label: 'Latihan 1',
              difficulty: 'Analisis Kode 1',
              text: `Pada \`TanpaBuilderApp.java\` (**Kode 1**), buat konfigurasi baru **\`CityCar\`** (2 kursi, mesin \`1.2\`, transmisi \`AUTOMATIC\`, \`TripComputer = true\`, \`GPS = true\`) beserta \`Manual\`-nya. Risiko apa yang muncul jika nanti ada 10 tipe mobil berbeda?`,
            },
            {
              id: 'bld-lat-2',
              label: 'Latihan 2',
              difficulty: 'Tambah Resep di Director',
              text: `Pada \`DenganBuilderApp.java\` (**Kode 2**), tambahkan resep baru \`constructCityCar(Builder builder)\` pada class \`Director\` sesuai spesifikasi Latihan 1, lalu tampilkan hasil \`Car\` dan \`Manual\`-nya di \`main\`. Class mana saja yang perlu diubah?`,
            },
            {
              id: 'bld-lat-3',
              label: 'Latihan 3',
              difficulty: 'Tambah Representasi Baru',
              text: `Tanpa mengubah \`Car\`, \`Manual\`, \`CarBuilder\`, maupun \`Director\`, buat satu Concrete Builder baru bernama \`RingkasanTextBuilder\` yang mengimplementasikan \`Builder\` dan memiliki \`getResult()\` bertipe \`String\` (mengembalikan ringkasan satu baris untuk brosur). Uji dengan \`director.constructSportsCar(...)\`.`,
            },
            {
              id: 'bld-lat-4',
              label: 'Latihan 4',
              difficulty: 'Pemetaan Peran',
              text: `Sebuah sistem membuat laporan keuangan dalam format PDF dan HTML dengan urutan tetap (header, ringkasan, tabel transaksi, footer). Nama yang tersedia: \`ReportBuilder\`, \`PdfReportBuilder\`, \`HtmlReportBuilder\`, \`ReportDirector\`, \`PdfReport\`, dan \`HtmlReport\`. Tentukan peran masing-masing dalam pola Builder.`,
            },
            {
              id: 'bld-lat-5',
              label: 'Latihan 5 (tantangan)',
              difficulty: 'Bangun dari Nol',
              text: `Buat dari nol sistem pemesanan **Rakitan PC** dengan pola Builder:\n- **Product**: \`Komputer\` (CPU, RAM GB, Storage GB, GPU) dan \`RingkasanHarga\` (total harga rupiah).\n- **Builder**: interface \`PcBuilder\` (\`reset\`, \`setCpu\`, \`setRam\`, \`setStorage\`, \`setGpu\`).\n- **Concrete Builder**: \`KomputerBuilder\` (\`getResult(): Komputer\`) dan \`HargaBuilder\` (\`getResult(): RingkasanHarga\`).\n- **Director**: \`TeknisiDirector\` dengan resep \`rakitPcGaming(PcBuilder)\` dan \`rakitPcKantor(PcBuilder)\`.\n- Di \`main\`: cetak spesifikasi dan estimasi total harga untuk PC Gaming dan PC Kantor.`,
            },
          ],
        },
      ],
    },
    {
      id: 'bld-kunci-jawaban',
      navLabel: 'Kunci Jawaban',
      title: 'Kunci Jawaban',
      blocks: [
        {
          type: 'text',
          text: `Kunci jawaban disembunyikan secara default agar kamu bisa mencoba dulu soal-soalnya.`,
        },
        {
          type: 'answers',
          items: [
            {
              id: 'bld-kunci-1',
              title: 'Kunci Latihan 1',
              hint: 'Duplikasi constructor Car & Manual pada Kode 1',
              blocks: [
                {
                  type: 'text',
                  text: `Di \`main\`, kita harus menulis dua constructor panjang dengan argumen yang sama persis:`,
                },
                {
                  type: 'code',
                  label: 'TanpaBuilderApp',
                  title: 'main',
                  greenLines: [1, 2],
                  code: `Car cityCar = new Car("CITY_CAR", 2, 1.2, "AUTOMATIC", true, true);
Manual cityManual = new Manual("CITY_CAR", 2, 1.2, "AUTOMATIC", true, true);`,
                },
                {
                  type: 'text',
                  text: `Risikonya: jika ada 10 tipe mobil atau opsi tambahan baru, seluruh panggilan \`new Car(...)\` dan \`new Manual(...)\` harus disunting satu per satu dan sangat rawan perbedaan isi antara mobil dan panduannya.`,
                },
              ],
            },
            {
              id: 'bld-kunci-2',
              title: 'Kunci Latihan 2',
              hint: 'Menambah constructCityCar() di Director',
              blocks: [
                {
                  type: 'text',
                  text: `Hanya **\`Director\`** yang ditambah satu method (ditambah pemanggilan di \`main\`). \`Builder\`, \`CarBuilder\`, \`CarManualBuilder\`, \`Car\`, dan \`Manual\` tidak berubah sama sekali.`,
                },
                {
                  type: 'code',
                  label: 'Director',
                  title: 'constructCityCar() ditambahkan',
                  greenLines: builderLatihan2Green,
                  code: builderLatihan2Director,
                },
              ],
            },
            {
              id: 'bld-kunci-3',
              title: 'Kunci Latihan 3',
              hint: 'Concrete Builder baru RingkasanTextBuilder',
              blocks: [
                {
                  type: 'text',
                  text: `Cukup tambahkan satu class baru yang mengimplementasikan \`Builder\`. Tidak ada class lama yang disentuh:`,
                },
                {
                  type: 'code',
                  label: 'Class baru',
                  title: 'RingkasanTextBuilder',
                  greenLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
                  code: `class RingkasanTextBuilder implements Builder {
    private String ringkasan = "";

    @Override
    public void reset() {
        ringkasan = "";
    }

    @Override public void setType(String type) { ringkasan += "[Brosur] " + type; }
    @Override public void setSeats(int seats) { ringkasan += " | " + seats + " kursi"; }
    @Override public void setEngineVolume(double v) { ringkasan += " | Mesin " + v + "L"; }
    @Override public void setTransmission(String t) { ringkasan += " | " + t; }
    @Override public void setTripComputer(boolean a) { if (a) ringkasan += " | +TripComputer"; }
    @Override public void setGpsNavigator(boolean a) { if (a) ringkasan += " | +GPS"; }

    public String getResult() {
        return ringkasan;
    }
}`,
                },
              ],
            },
            {
              id: 'bld-kunci-4',
              title: 'Kunci Latihan 4',
              hint: 'Pemetaan peran Builder pada pembuat laporan',
              blocks: [
                {
                  type: 'table',
                  headers: ['Peran', 'Nama pada soal'],
                  rows: [
                    ['Builder (interface)', '`ReportBuilder`'],
                    ['Concrete Builder', '`PdfReportBuilder` dan `HtmlReportBuilder`'],
                    ['Product', '`PdfReport` dan `HtmlReport`'],
                    ['Director', '`ReportDirector`'],
                  ],
                },
              ],
            },
            {
              id: 'bld-kunci-5',
              title: 'Kunci Latihan 5',
              hint: 'Kode lengkap PcBuilderApp.java',
              blocks: [
                {
                  type: 'code',
                  label: 'Kode 5',
                  title: 'PcBuilderApp.java',
                  code: `// Product 1
class Komputer {
    private final String cpu;
    private final int ramGb;
    private final int storageGb;
    private final String gpu;

    public Komputer(String cpu, int ramGb, int storageGb, String gpu) {
        this.cpu = cpu;
        this.ramGb = ramGb;
        this.storageGb = storageGb;
        this.gpu = gpu;
    }

    public String spec() {
        return "PC [" + cpu + ", RAM " + ramGb + "GB, SSD " + storageGb + "GB, GPU " + gpu + "]";
    }
}

// Product 2
class RingkasanHarga {
    private long harga;

    public void tambah(long nominal) {
        this.harga += nominal;
    }

    public String cetak() {
        return "Estimasi total biaya rakitan: Rp" + harga;
    }
}

// Builder
interface PcBuilder {
    void reset();
    void setCpu(String cpu, long harga);
    void setRam(int ramGb, long harga);
    void setStorage(int storageGb, long harga);
    void setGpu(String gpu, long harga);
}

// Concrete Builder 1
class KomputerBuilder implements PcBuilder {
    private String cpu;
    private int ramGb;
    private int storageGb;
    private String gpu;

    @Override
    public void reset() {
        cpu = "-";
        ramGb = 0;
        storageGb = 0;
        gpu = "Integrated";
    }

    @Override public void setCpu(String cpu, long harga) { this.cpu = cpu; }
    @Override public void setRam(int ramGb, long harga) { this.ramGb = ramGb; }
    @Override public void setStorage(int storageGb, long harga) { this.storageGb = storageGb; }
    @Override public void setGpu(String gpu, long harga) { this.gpu = gpu; }

    public Komputer getResult() {
        return new Komputer(cpu, ramGb, storageGb, gpu);
    }
}

// Concrete Builder 2
class HargaBuilder implements PcBuilder {
    private RingkasanHarga ringkasan;

    @Override
    public void reset() {
        this.ringkasan = new RingkasanHarga();
    }

    @Override public void setCpu(String cpu, long harga) { ringkasan.tambah(harga); }
    @Override public void setRam(int ramGb, long harga) { ringkasan.tambah(harga); }
    @Override public void setStorage(int storageGb, long harga) { ringkasan.tambah(harga); }
    @Override public void setGpu(String gpu, long harga) { ringkasan.tambah(harga); }

    public RingkasanHarga getResult() {
        return ringkasan;
    }
}

// Director
class TeknisiDirector {
    public void rakitPcGaming(PcBuilder builder) {
        builder.reset();
        builder.setCpu("Ryzen 7", 4500000);
        builder.setRam(32, 1600000);
        builder.setStorage(1000, 1200000);
        builder.setGpu("RTX 4070", 9000000);
    }

    public void rakitPcKantor(PcBuilder builder) {
        builder.reset();
        builder.setCpu("Core i5", 2500000);
        builder.setRam(16, 800000);
        builder.setStorage(512, 650000);
    }
}

public class PcBuilderApp {
    public static void main(String[] args) {
        TeknisiDirector teknisi = new TeknisiDirector();
        KomputerBuilder pcBuilder = new KomputerBuilder();
        HargaBuilder hargaBuilder = new HargaBuilder();

        teknisi.rakitPcGaming(pcBuilder);
        teknisi.rakitPcGaming(hargaBuilder);
        System.out.println(pcBuilder.getResult().spec());
        System.out.println(hargaBuilder.getResult().cetak());

        teknisi.rakitPcKantor(pcBuilder);
        teknisi.rakitPcKantor(hargaBuilder);
        System.out.println(pcBuilder.getResult().spec());
        System.out.println(hargaBuilder.getResult().cetak());
    }
}`,
                },
                {
                  type: 'code',
                  variant: 'output',
                  label: 'Output',
                  code: `PC [Ryzen 7, RAM 32GB, SSD 1000GB, GPU RTX 4070]
Estimasi total biaya rakitan: Rp16300000
PC [Core i5, RAM 16GB, SSD 512GB, GPU Integrated]
Estimasi total biaya rakitan: Rp3950000`,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'bld-bacaan-lanjutan',
      navLabel: 'Bacaan Lanjutan',
      title: 'Bacaan Lanjutan',
      blocks: [
        {
          type: 'text',
          text: `- Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). *Design Patterns: Elements of Reusable Object-Oriented Software*. Addison-Wesley. Bab *Builder*.\n- Refactoring.Guru, halaman *"Builder"*: https://refactoring.guru/design-patterns/builder\n- Materi Kuliah Universitas MDP — Yohannes, M.Kom., *Builder dan Prototype (Pemrograman SOLID)*. Contoh lengkap \`Car\` dan \`Manual\` di package \`builder.example\` berasal dari adaptasi kode Java tersebut.`,
        },
      ],
    },
  ],
}
