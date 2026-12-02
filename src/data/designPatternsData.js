import { abstractFactoryDoc } from './abstractFactoryData.js'
import { builderDoc } from './builderData.js'
import { prototypeDoc } from './prototypeData.js'

export const introDoc = {
  id: 'pengenalan',
  category: 'Pengantar Modul • OOP & Java',
  title: 'Pengenalan Design Pattern',
  subtitle:
    'Memahami apa itu Design Pattern, tiga kategori Gang of Four (GoF), prasyarat OOP Java, dan cara belajar menggunakan alur sebab-akibat di modul ini.',
  sections: [
    {
      id: 'apa-itu-pattern',
      title: '1. Apa Itu Design Pattern?',
      blocks: [
        {
          type: 'text',
          text: `**Design pattern** adalah solusi desain umum untuk masalah arsitektur kode yang sering berulang saat membangun perangkat lunak. Design pattern bukan library siap pakai dan bukan kode copy-paste, melainkan *blueprint* atau pola susunan antar-class yang bisa diterapkan ulang sesuai kasus aplikasi kita.`,
        },
        {
          type: 'callout',
          calloutType: 'definisi',
          title: 'PRINSIP DASAR',
          text: `Design pattern hadir untuk menjawab masalah desain yang nyata—seperti kode yang sulit diperluas, ketergantungan terlalu erat ke class konkret, atau duplikasi logika pembuatan objek. Pakailah design pattern hanya ketika masalahnya memang ada, bukan sekadar untuk menghias kode.`,
        },
        {
          type: 'text',
          text: `Kelompok klasifikasi paling populer berasal dari buku klasik **Gang of Four (GoF)** (*Design Patterns: Elements of Reusable Object-Oriented Software*) yang membagi 23 pola desain ke dalam tiga keluarga besar:`,
        },
        {
          type: 'table',
          headers: ['Kategori', 'Fokus Utama', 'Contoh Pola'],
          rows: [
            [
              '**Creational Patterns**',
              'Cara objek dibuat dan diinstansiasi secara fleksibel tanpa mengikat pemakai ke class konkret.',
              '`Factory Method`, `Abstract Factory`, `Builder`, `Singleton`, `Prototype`',
            ],
            [
              '**Structural Patterns**',
              'Cara menyusun class dan objek menjadi struktur lebih besar yang tetap luwes dan mudah dipelihara.',
              '`Adapter`, `Decorator`, `Facade`, `Composite`, `Proxy`',
            ],
            [
              '**Behavioral Patterns**',
              'Cara objek berkomunikasi dan membagi tanggung jawab saat program berjalan.',
              '`Observer`, `Strategy`, `Command`, `Template Method`, `State`',
            ],
          ],
        },
      ],
    },
    {
      id: 'prasyarat-oop',
      title: '2. Prasyarat Konsep OOP dalam Java',
      blocks: [
        {
          type: 'text',
          text: `Seluruh materi di modul ini menggunakan bahasa **Java** (JDK 8 atau lebih baru). Sebelum masuk ke pembahasan **Factory Method**, pastikan kamu sudah akrab dengan lima konsep OOP berikut:`,
        },
        {
          type: 'table',
          headers: ['Konsep OOP', 'Peran di Design Pattern'],
          rows: [
            ['`class` & `object`', 'Cetakan (*class*) dan instansiasi nyata (*object* via keyword `new`).'],
            ['`interface`', 'Kontrak method tanpa implementasi tubuh yang dipenuhi oleh banyak class berbeda.'],
            ['`abstract class`', 'Class induk yang menyimpan alur umum sekaligus method abstrak untuk diisi subclass.'],
            ['`inheritance` & `@Override`', 'Pewarisan sifat dari superclass (`extends`) dan penulisan ulang perilaku di subclass.'],
            [
              '**Polimorfisme dasar**',
              'Variabel bertipe `interface` atau `superclass` dapat menyimpan objek subclass apa pun dan menjalankan versi method milik objek aslinya.',
            ],
          ],
        },
      ],
    },
    {
      id: 'alur-belajar',
      title: '3. Alur Belajar Sebab-Akibat di Website Ini',
      blocks: [
        {
          type: 'text',
          text: `Setiap modul di website ini disusun secara berurutan mengikuti alur sebab-akibat agar kamu paham *mengapa* pola desain dibutuhkan, bukan sekadar menghafal bentuk class-nya:`,
        },
        {
          type: 'text',
          text: `1. **Latar Belakang Masalah**: Mulai dari program sederhana yang berjalan benar tanpa pattern.\n2. **Masalah pada Kode**: Membedah bagian mana yang rapuh ketika aplikasi mulai berkembang.\n3. **Alasan Pattern Digunakan**: Menarik langkah perbaikan secara logis sampai terbentuk pola desain.\n4. **Implementasi & Penjelasan Mendalam**: Melihat kode utuh, diagram UML, alur eksekusi runtime, hingga *trade-off* batasannya.\n5. **Latihan & Kunci Jawaban**: Mengerjakan latihan bertahap secara mandiri sebelum membuka kunci jawaban.`,
        },
        {
          type: 'callout',
          calloutType: 'perhatian',
          title: 'TIPS PRAKTIK LOKAL DI KOMPUTER',
          text: `Meskipun pembelajaran di website ini bersifat bacaan terstruktur, kamu sangat dianjurkan mengetik ulang setiap program di editor/IDE komputermu dan memisahkan folder antara versi *sebelum* dan *sesudah* pattern agar hasil kompilasi \`.class\` dengan nama sama tidak saling menimpa.`,
        },
      ],
    },
  ],
}

export const factoryMethodDoc = {
  id: 'factory-method',
  category: 'Creational Pattern • Studi Kasus Java',
  title: 'Factory Method',
  subtitle: 'Modul belajar mandiri. Studi kasus notifikasi Email dan SMS dalam bahasa Java.',
  sections: [
    {
      id: 'sebelum-mulai',
      navLabel: 'Sebelum Mulai',
      title: 'Sebelum Mulai',
      blocks: [
        {
          type: 'text',
          text: `Modul ini mengasumsikan kamu sudah memahami \`class\` dan \`object\`, \`interface\`, \`abstract class\`, \`inheritance\` beserta \`@Override\`, dan **polimorfisme dasar**, yaitu variabel bertipe interface atau superclass yang boleh menyimpan objek subclass-nya. Factory Method sepenuhnya dibangun di atas konsep-konsep itu.`,
        },
        {
          type: 'text',
          text: `Urutan pembahasannya sengaja mengikuti alur sebab-akibat. Kita mulai dari sebuah program yang berjalan benar tetapi punya masalah, lihat masalahnya, simpulkan apa yang dibutuhkan, baru kemudian menerapkan Factory Method dan membandingkan hasilnya. **Baca berurutan dan jangan melompat**, karena setiap bagian memakai kesimpulan bagian sebelumnya.`,
        },
        {
          type: 'text',
          text: `Semua kode di modul ini sudah dikompilasi dan dijalankan, dan outputnya sama dengan yang tertulis. Kamu membutuhkan **JDK 8 atau lebih baru**. Simpan tiap program dalam file yang namanya sama dengan class \`public\`-nya, misalnya \`TanpaFactoryApp.java\`, lalu jalankan dengan perintah berikut:`,
        },
        {
          type: 'code',
          variant: 'terminal',
          label: 'Terminal',
          code: `javac TanpaFactoryApp.java
java TanpaFactoryApp`,
        },
        {
          type: 'callout',
          calloutType: 'perhatian',
          title: 'PERHATIAN',
          text: `Simpan dua program utama (**Kode 1** dan **Kode 2**) di **folder yang berbeda**. Keduanya memakai nama class yang sama, seperti \`NotificationService\`, dengan isi yang berbeda. Jika digabung dalam satu folder, hasil kompilasi saling menimpa dan program yang dikompilasi lebih dulu akan error saat dijalankan.`,
        },
        {
          type: 'text',
          text: `Sebaiknya ketik ulang kodenya sendiri, jangan copy-paste, supaya kamu memperhatikan detail yang mudah terlewat saat hanya membaca.`,
        },
      ],
    },
    {
      id: 'fm-pengertian-struktur',
      navLabel: '1. Pengertian, Struktur & Kapan Digunakan',
      title: '1. Pengertian, Struktur, dan Kapan Digunakan',
      subsections: [
        { id: 'fm-definisi-awal', title: 'Definisi' },
        { id: 'fm-struktur-umum', title: 'Gambar Struktur Umum' },
        { id: 'fm-kapan-digunakan', title: 'Kapan Digunakan' },
      ],
      blocks: [
        {
          type: 'heading',
          id: 'fm-definisi-awal',
          text: 'Definisi',
        },
        {
          type: 'callout',
          calloutType: 'definisi',
          title: 'DEFINISI',
          text: `**Factory Method** adalah creational design pattern (Gang of Four) yang mendefinisikan sebuah method di superclass untuk membuat objek, sementara subclass yang menentukan objek konkret apa yang akan dibuat.`,
        },
        {
          type: 'text',
          text: `Secara sederhana: daripada kode utama langsung menuliskan \`new ClassKonkret()\` di tengah-tengah alur kerjanya, pembuatan objek diserahkan ke sebuah *factory method* agar subclass bisa mengganti jenis objek yang diproduksi tanpa mengubah alur utama di superclass.`,
        },
        {
          type: 'heading',
          id: 'fm-struktur-umum',
          text: 'Gambar Struktur Umum',
        },
        {
          type: 'text',
          text: `Sebelum masuk ke studi kasus program Java, perhatikan peta hubungan antar-peran berikut sebagai gambaran besarnya:`,
        },
        {
          type: 'uml',
          diagram: 'factory-method-generic',
        },
        {
          type: 'heading',
          id: 'fm-kapan-digunakan',
          text: 'Kapan Digunakan',
        },
        {
          type: 'text',
          text: `- Ketika alur kerja di class induk sama, tetapi jenis objek yang dipakai di dalamnya berbeda-beda tergantung konteks.\n- Ketika kamu belum tahu di awal semua jenis objek konkret yang mungkin dibutuhkan nanti, dan ingin jenis baru cukup ditambah lewat subclass tanpa mengedit kode yang sudah berjalan.\n- Ketika kode pemakai objek hanya boleh bergantung pada kontrak \`interface\`/\`abstract\`, bukan pada class konkretnya.`,
        },
      ],
    },
    {
      id: 'latar-belakang',
      navLabel: '2. Latar Belakang Masalah',
      title: '2. Latar Belakang Masalah',
      blocks: [
        {
          type: 'text',
          text: `Bayangkan kamu membangun aplikasi toko online bernama **TokoKu**. Aplikasi ini perlu mengirim notifikasi kepada pelanggan, misalnya konfirmasi pesanan atau kode OTP. Untuk tahap awal, tersedia dua saluran: **Email** dan **SMS**.`,
        },
        {
          type: 'text',
          text: `Rancangannya sudah cukup rapi. Ada interface \`Notification\` yang dipenuhi oleh \`EmailNotification\` dan \`SmsNotification\`. Alur pengiriman, yaitu menyiapkan, mengirim, lalu menandai selesai, ditulis di class \`NotificationService\`. Karena class ini harus bisa mengirim lewat Email maupun SMS, method \`kirim()\` menerima parameter \`tipe\` berupa \`String\`, lalu memakai \`if-else\` untuk memutuskan objek notifikasi mana yang dibuat.`,
        },
        {
          type: 'code',
          label: 'Kode 1',
          title: 'TanpaFactoryApp.java',
          code: `// Interface yang dipenuhi semua jenis notifikasi
interface Notification {
    void notifyUser(String pesan);
}

class EmailNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim Email: " + pesan);
    }
}

class SmsNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim SMS: " + pesan);
    }
}

// Alur pengiriman. Class ini juga yang memilih dan membuat
// objek notifikasi berdasarkan String tipe.
class NotificationService {
    public void kirim(String tipe, String pesan) {
        System.out.println("Menyiapkan notifikasi...");

        Notification notification;
        if (tipe.equals("EMAIL")) {
            notification = new EmailNotification();
        } else if (tipe.equals("SMS")) {
            notification = new SmsNotification();
        } else {
            throw new IllegalArgumentException("Tipe tidak dikenal: " + tipe);
        }

        notification.notifyUser(pesan);
        System.out.println("Notifikasi selesai dikirim.");
    }
}

public class TanpaFactoryApp {
    public static void main(String[] args) {
        NotificationService service = new NotificationService();

        service.kirim("EMAIL", "Halo, pesanan Anda sedang diproses!");
        service.kirim("SMS", "Kode OTP Anda: 482910");
    }
}`,
        },
        {
          type: 'code',
          variant: 'output',
          label: 'Output',
          code: `Menyiapkan notifikasi...
Mengirim Email: Halo, pesanan Anda sedang diproses!
Notifikasi selesai dikirim.
Menyiapkan notifikasi...
Mengirim SMS: Kode OTP Anda: 482910
Notifikasi selesai dikirim.`,
        },
        {
          type: 'text',
          text: `Programnya benar dan keluarannya sesuai harapan. Perhatikan satu bagian saja: rangkaian \`if\` dan \`new\` di dalam method \`kirim()\`. Pada bagian berikutnya kita lihat mengapa bagian itu bermasalah.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'kirim()',
          yellowLines: [2, 3, 4, 5, 6, 7, 8],
          code: `Notification notification;
if (tipe.equals("EMAIL")) {
    notification = new EmailNotification();
} else if (tipe.equals("SMS")) {
    notification = new SmsNotification();
} else {
    throw new IllegalArgumentException("Tipe tidak dikenal: " + tipe);
}`,
        },
      ],
    },
    {
      id: 'masalah-kode',
      navLabel: '3. Masalah pada Kode Tersebut',
      title: '3. Masalah pada Kode Tersebut',
      blocks: [
        {
          type: 'text',
          text: `Tidak ada yang salah dengan hasil **Kode 1**. Masalahnya ada pada cara \`NotificationService\` membuat objek notifikasi, dan masalah itu baru terasa ketika kebutuhan berubah. Ada **empat hal** yang perlu diperhatikan.`,
        },
        {
          type: 'heading',
          id: 'masalah-terikat-konkret',
          text: 'Alur pengiriman terikat ke class konkret',
        },
        {
          type: 'text',
          text: `\`NotificationService\` menulis \`new EmailNotification()\` dan \`new SmsNotification()\` langsung di dalam dirinya. Interface \`Notification\` memang ada, tetapi manfaatnya terpotong karena di titik pembuatan objek kita tetap menyebut nama class konkret. Akibatnya \`NotificationService\` tidak bisa dipakai atau diuji tanpa kedua class itu. Kalau kita ingin mengujinya dengan notifikasi palsu yang hanya mencatat pesan, tidak ada celah untuk menyisipkannya selain dengan mengedit isi class tersebut.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'kirim()',
          yellowLines: [2, 4],
          code: `if (tipe.equals("EMAIL")) {
    notification = new EmailNotification();
} else if (tipe.equals("SMS")) {
    notification = new SmsNotification();
} else {
    // ...
}`,
        },
        {
          type: 'heading',
          id: 'masalah-ocp',
          text: 'Setiap jenis baru memaksa class lama diedit',
        },
        {
          type: 'text',
          text: `Misalkan bagian pemasaran meminta **Push Notification**. Selain membuat class \`PushNotification\`, kita harus membuka \`NotificationService\` dan menambahkan cabang \`else if (tipe.equals("PUSH"))\` yang berisi \`new PushNotification()\`. Class itu sudah berjalan dan teruji untuk Email dan SMS, dan sekarang dibongkar lagi dengan risiko merusak hal yang tadinya benar. Kalau ada class lain di aplikasi yang punya \`if-else\` serupa, semuanya harus diedit juga, dan satu yang terlewat baru ketahuan ketika program berjalan. Inilah yang disebut melanggar **Open/Closed Principle**: kode seharusnya *terbuka untuk diperluas* tetapi *tertutup untuk dimodifikasi*, sedangkan di sini setiap perluasan berarti modifikasi.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1 setelah ditambah Push',
          title: 'kirim()',
          greenLines: [3, 4],
          code: `} else if (tipe.equals("SMS")) {
    notification = new SmsNotification();
} else if (tipe.equals("PUSH")) {
    notification = new PushNotification();
} else {
    throw new IllegalArgumentException("Tipe tidak dikenal: " + tipe);
}`,
        },
        {
          type: 'heading',
          id: 'masalah-string',
          text: 'Jenis notifikasi ditentukan oleh String',
        },
        {
          type: 'text',
          text: `Kalau \`main\` memanggil \`service.kirim("EMAL", ...)\`, kode tetap lolos kompilasi. Kesalahannya baru muncul saat program berjalan, berupa \`IllegalArgumentException: Tipe tidak dikenal: EMAL\`, dan itu pun setelah \`"Menyiapkan notifikasi..."\` sudah tercetak. Compiler tidak bisa membantu karena baginya semua \`String\` sama-sama valid.`,
        },
        {
          type: 'code',
          label: 'Potongan',
          title: 'main',
          yellowLines: [2],
          code: `service.kirim("EMAIL", "Halo, pesanan Anda sedang diproses!");  // benar
service.kirim("EMAL", "Halo, pesanan Anda sedang diproses!");   // salah ketik, tetap lolos kompilasi`,
        },
        {
          type: 'heading',
          id: 'masalah-tanggung-jawab',
          text: 'Satu class memegang dua tanggung jawab',
        },
        {
          type: 'text',
          text: `Method \`kirim()\` mengurus alur pengiriman sekaligus memutuskan cara membuat objek notifikasi. Akibatnya class ini punya dua alasan untuk berubah: ketika alur pengirimannya berubah, dan ketika ada jenis notifikasi baru. Pada potongan di bawah, bagian yang disorot adalah keputusan membuat objek; baris lainnya adalah alur pengiriman.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'kirim()',
          yellowLines: [5, 6, 7, 8, 9, 10, 11],
          code: `public void kirim(String tipe, String pesan) {
    System.out.println("Menyiapkan notifikasi...");

    Notification notification;
    if (tipe.equals("EMAIL")) {
        notification = new EmailNotification();
    } else if (tipe.equals("SMS")) {
        notification = new SmsNotification();
    } else {
        throw new IllegalArgumentException("Tipe tidak dikenal: " + tipe);
    }

    notification.notifyUser(pesan);
    System.out.println("Notifikasi selesai dikirim.");
}`,
        },
        {
          type: 'callout',
          calloutType: 'intinya',
          title: 'INTINYA',
          text: `Keempat masalah itu bersumber dari satu hal yang sama: keputusan **"objek apa yang dibuat"** tertanam di dalam alur pengiriman.`,
        },
      ],
    },
    {
      id: 'alasan-pattern',
      navLabel: '4. Alasan Factory Method Digunakan',
      title: '4. Alasan Factory Method Digunakan',
      blocks: [
        {
          type: 'text',
          text: `Lihat lagi method \`kirim()\` di **Kode 1**. Langkah untuk Email dan SMS identik dari awal sampai akhir: cetak \`"Menyiapkan notifikasi..."\`, buat objek, kirim pesan, cetak \`"Notifikasi selesai dikirim."\`. Satu-satunya yang berbeda adalah objek mana yang dibuat. Bagian yang berubah-ubah itu menempel di tengah bagian yang tetap, dan itulah sumber keempat masalah tadi.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'kirim()',
          yellowLines: [5, 6, 7, 8, 9, 10, 11],
          code: `public void kirim(String tipe, String pesan) {
    System.out.println("Menyiapkan notifikasi...");

    Notification notification;
    if (tipe.equals("EMAIL")) {
        notification = new EmailNotification();
    } else if (tipe.equals("SMS")) {
        notification = new SmsNotification();
    } else {
        throw new IllegalArgumentException("Tipe tidak dikenal: " + tipe);
    }

    notification.notifyUser(pesan);
    System.out.println("Notifikasi selesai dikirim.");
}`,
        },
        {
          type: 'text',
          text: `Arah perbaikannya menjadi jelas:`,
        },
        {
          type: 'text',
          text: `1. Keluarkan keputusan "objek apa yang dibuat" dari alur pengiriman, lalu taruh di sebuah method tersendiri.\n2. Biarkan alur pengiriman memanggil method itu dan memakai hasilnya hanya lewat interface \`Notification\`, sehingga alur tersebut tidak perlu mengenal class konkret mana pun.\n3. Jadikan method pembuat objek itu \`abstract\` di class alur pengiriman, lalu isi di subclass. Setiap jenis notifikasi punya subclass sendiri, sehingga jenis baru berarti subclass baru, bukan mengedit class lama.`,
        },
        {
          type: 'text',
          text: `Ketiga langkah itu menghasilkan bentuk berikut. Kodenya dibahas lengkap di bagian 5 dan 6.`,
        },
        {
          type: 'code',
          label: 'Gambaran hasilnya',
          title: 'NotificationService',
          yellowLines: [2, 6],
          code: `abstract class NotificationService {
    protected abstract Notification createNotification();

    public void kirim(String pesan) {
        System.out.println("Menyiapkan notifikasi...");
        Notification notification = createNotification();
        notification.notifyUser(pesan);
        System.out.println("Notifikasi selesai dikirim.");
    }
}`,
        },
        {
          type: 'callout',
          calloutType: 'definisi',
          title: 'DEFINISI',
          text: `Rancangan inilah yang disebut **Factory Method**: sebuah method di superclass untuk membuat objek, dengan subclass yang menentukan objek apa yang dibuat.`,
        },
        {
          type: 'text',
          text: `Method pembuat objek itu disebut *factory method*. Ia adalah sebuah **method**, bukan sebuah class; kata *"factory"* hanya menandakan tugasnya memproduksi objek. Factory Method termasuk *design pattern*, yaitu solusi umum untuk masalah desain yang sering berulang, dan lebih tepatnya *creational pattern*, kelompok pola dari buku Gang of Four yang berfokus pada cara objek dibuat.`,
        },
        {
          type: 'text',
          text: `Jadi alasan Factory Method digunakan ada dua. **Pertama**, supaya kode yang memakai objek tidak perlu tahu class konkret apa yang dipakai. **Kedua**, supaya menambah jenis objek baru cukup dengan menambah class, tanpa membongkar kode yang sudah berjalan.`,
        },
      ],
    },
    {
      id: 'implementasi',
      navLabel: '5. Implementasi Factory Method',
      title: '5. Implementasi Factory Method',
      blocks: [
        {
          type: 'text',
          text: `Studi kasusnya sama dan hasil yang dicetak juga sama. Yang berubah hanya cara objek notifikasi dibuat. Komentar di dalam kode menandai peran setiap class; penjelasannya ada di bagian 6.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'DenganFactoryApp.java',
          code: `// Product: kontrak yang dipenuhi semua jenis notifikasi
interface Notification {
    void notifyUser(String pesan);
}

// Concrete Product
class EmailNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim Email: " + pesan);
    }
}

class SmsNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim SMS: " + pesan);
    }
}

// Creator: mendeklarasikan factory method dan menyimpan alur pengiriman
abstract class NotificationService {

    // Factory method: hanya dideklarasikan, diisi oleh subclass
    protected abstract Notification createNotification();

    // Alur pengiriman yang sama untuk semua jenis notifikasi
    public void kirim(String pesan) {
        System.out.println("Menyiapkan notifikasi...");

        Notification notification = createNotification();
        notification.notifyUser(pesan);

        System.out.println("Notifikasi selesai dikirim.");
    }
}

// Concrete Creator: menentukan objek notifikasi yang dibuat
class EmailService extends NotificationService {
    @Override
    protected Notification createNotification() {
        return new EmailNotification();
    }
}

class SmsService extends NotificationService {
    @Override
    protected Notification createNotification() {
        return new SmsNotification();
    }
}

// Client
public class DenganFactoryApp {
    public static void main(String[] args) {
        NotificationService service;

        service = new EmailService();
        service.kirim("Halo, pesanan Anda sedang diproses!");

        service = new SmsService();
        service.kirim("Kode OTP Anda: 482910");
    }
}`,
        },
        {
          type: 'code',
          variant: 'output',
          label: 'Output',
          code: `Menyiapkan notifikasi...
Mengirim Email: Halo, pesanan Anda sedang diproses!
Notifikasi selesai dikirim.
Menyiapkan notifikasi...
Mengirim SMS: Kode OTP Anda: 482910
Notifikasi selesai dikirim.`,
        },
      ],
    },
    {
      id: 'penjelasan-kode',
      navLabel: '6. Penjelasan Kode',
      title: '6. Penjelasan Kode',
      subsections: [
        { id: 'sub-pembagian-peran', title: '6.1 Pembagian peran' },
        { id: 'sub-saat-berjalan', title: '6.2 Yang terjadi saat program berjalan' },
        { id: 'sub-perbedaan', title: '6.3 Perbedaannya dengan versi tanpa Factory Method' },
        { id: 'sub-harga-batasan', title: '6.4 Harga yang dibayar dan batasannya' },
      ],
      blocks: [
        {
          type: 'heading',
          id: 'sub-pembagian-peran',
          text: '6.1 Pembagian peran',
        },
        {
          type: 'text',
          text: `Factory Method membagi pekerjaan ke **empat peran**. Berikut siapa yang memegang peran itu pada **Kode 2**.`,
        },
        {
          type: 'uml',
        },
        {
          type: 'text',
          text: `**Product: \`Notification\`**\nIni kontrak yang berlaku untuk semua notifikasi: apa pun salurannya, ia punya \`notifyUser(String)\`. Bagian program yang memakai notifikasi hanya bergantung pada kontrak ini.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'Notification',
          yellowLines: [2],
          code: `interface Notification {
    void notifyUser(String pesan);
}`,
        },
        {
          type: 'text',
          text: `**Concrete Product: \`EmailNotification\` dan \`SmsNotification\`**\nKeduanya implementasi nyata dari Product, dan masing-masing tahu cara mengirim lewat salurannya sendiri. Jenis notifikasi baru berarti Concrete Product baru.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'EmailNotification dan SmsNotification',
          code: `class EmailNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim Email: " + pesan);
    }
}

class SmsNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim SMS: " + pesan);
    }
}`,
        },
        {
          type: 'text',
          text: `**Creator: \`NotificationService\`**\nSebuah \`abstract class\` dengan dua isi. Pertama, factory method \`createNotification()\`, yang hanya dideklarasikan dengan tipe kembalian \`Notification\`. Kedua, alur pengiriman \`kirim()\`, yang memanggil factory method lalu memakai hasilnya lewat tipe \`Notification\`. Di dalam \`kirim()\` tidak ada \`new EmailNotification()\` atau nama class konkret lain.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'NotificationService',
          yellowLines: [3, 8],
          code: `abstract class NotificationService {
    // Factory method: hanya dideklarasikan, diisi oleh subclass
    protected abstract Notification createNotification();

    // Alur pengiriman yang sama untuk semua jenis notifikasi
    public void kirim(String pesan) {
        System.out.println("Menyiapkan notifikasi...");
        Notification notification = createNotification();
        notification.notifyUser(pesan);
        System.out.println("Notifikasi selesai dikirim.");
    }
}`,
        },
        {
          type: 'text',
          text: `Dua catatan kecil: factory method dibuat \`protected\` karena hanya dipakai di dalam class ini dan turunannya, dan Creator sebenarnya tidak wajib \`abstract\` (factory method boleh punya implementasi bawaan), tetapi di sini dibuat \`abstract\` supaya setiap subclass wajib menentukan produknya.`,
        },
        {
          type: 'text',
          text: `**Concrete Creator: \`EmailService\` dan \`SmsService\`**\nTugas mereka hanya satu: meng-override factory method untuk mengembalikan Concrete Product tertentu. Mereka tidak menulis ulang alur pengiriman karena sudah diwarisi dari Creator.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'EmailService dan SmsService',
          yellowLines: [3, 4, 5, 10, 11, 12],
          code: `class EmailService extends NotificationService {
    @Override
    protected Notification createNotification() {
        return new EmailNotification();
    }
}

class SmsService extends NotificationService {
    @Override
    protected Notification createNotification() {
        return new SmsNotification();
    }
}`,
        },
        {
          type: 'text',
          text: `**Client: \`main\`**\nMethod \`main\` berperan sebagai client. Ia bukan bagian dari struktur pola, tetapi dialah yang memilih Concrete Creator mana yang dipakai.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'main',
          yellowLines: [4, 5, 7, 8],
          code: `public static void main(String[] args) {
    NotificationService service;

    service = new EmailService();
    service.kirim("Halo, pesanan Anda sedang diproses!");

    service = new SmsService();
    service.kirim("Kode OTP Anda: 482910");
}`,
        },
        {
          type: 'heading',
          id: 'sub-saat-berjalan',
          text: '6.2 Yang terjadi saat program berjalan',
        },
        {
          type: 'text',
          text: `Ikuti baris \`service = new EmailService();\` lalu \`service.kirim(...)\` langkah demi langkah.`,
        },
        {
          type: 'trace',
          steps: [
            {
              stepLabel: 'Langkah 1',
              codeTitle: 'main',
              description: `Client membuat variabel bertipe \`NotificationService\` lalu mengisinya dengan objek \`EmailService\`, kemudian memanggil \`service.kirim(...)\`.`,
              yellowLines: [1, 2, 3],
              code: `NotificationService service;
service = new EmailService();
service.kirim("Halo, pesanan Anda sedang diproses!");`,
            },
            {
              stepLabel: 'Langkah 2',
              codeTitle: 'NotificationService.kirim()',
              description: `Method \`kirim()\` yang berjalan adalah milik \`NotificationService\`, karena \`EmailService\` mewarisinya. Di dalamnya \`createNotification()\` dipanggil.`,
              yellowLines: [3],
              code: `public void kirim(String pesan) {
    System.out.println("Menyiapkan notifikasi...");
    Notification notification = createNotification();
    notification.notifyUser(pesan);
    System.out.println("Notifikasi selesai dikirim.");
}`,
            },
            {
              stepLabel: 'Langkah 3',
              codeTitle: 'EmailService',
              description: `Java melihat bahwa objek sebenarnya adalah \`EmailService\`, sehingga versi milik \`EmailService\` yang berjalan dan mengembalikan \`EmailNotification\`.`,
              yellowLines: [4],
              code: `class EmailService extends NotificationService {
    @Override
    protected Notification createNotification() {
        return new EmailNotification();
    }
}`,
            },
            {
              stepLabel: 'Langkah 4',
              codeTitle: 'EmailNotification',
              description: `Objek itu diterima sebagai \`Notification\`, lalu \`notifyUser()\` dipanggil, dan lagi-lagi yang berjalan adalah versi milik \`EmailNotification\`.`,
              yellowLines: [4],
              code: `class EmailNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim Email: " + pesan);
    }
}`,
            },
          ],
          closingText: `Ketika \`service\` diisi \`new SmsService()\`, method \`kirim()\` tidak berubah satu baris pun, tetapi yang tercetak menjadi pesan SMS.`,
          closingSnippet: {
            label: 'Kode 2',
            title: 'main',
            yellowLines: [1, 2],
            code: `service = new SmsService();
service.kirim("Kode OTP Anda: 482910");`,
          },
          summaryText: `Jadi polimorfisme dipakai di **dua tempat**: pada \`createNotification()\` untuk menentukan produknya, dan pada \`notifyUser()\` untuk menentukan cara mengirimnya. Variabel \`service\` sengaja bertipe \`NotificationService\`, bukan \`EmailService\`, supaya variabel yang sama bisa diisi Concrete Creator mana pun.`,
        },
        {
          type: 'heading',
          id: 'sub-perbedaan',
          text: '6.3 Perbedaannya dengan versi tanpa Factory Method',
        },
        {
          type: 'text',
          text: `Bandingkan **Kode 1** dan **Kode 2** dari bagian-bagian yang berubah.`,
        },
        {
          type: 'text',
          text: `**Method \`kirim()\`**\nPada Kode 1 bentuknya \`kirim(String tipe, String pesan)\` dan di dalamnya ada \`if-else\` serta \`new\`. Pada Kode 2 menjadi \`kirim(String pesan)\`: tidak ada parameter tipe, tidak ada \`if-else\`, tidak ada \`new\`. Jenis notifikasi ditentukan oleh Concrete Creator yang dibuat client.`,
        },
        {
          type: 'code',
          label: 'Kode 1',
          title: 'kirim() sebelum',
          yellowLines: [4, 5, 6, 7, 8, 9, 10, 11],
          code: `public void kirim(String tipe, String pesan) {
    System.out.println("Menyiapkan notifikasi...");

    Notification notification;
    if (tipe.equals("EMAIL")) {
        notification = new EmailNotification();
    } else if (tipe.equals("SMS")) {
        notification = new SmsNotification();
    } else {
        throw new IllegalArgumentException("Tipe tidak dikenal: " + tipe);
    }

    notification.notifyUser(pesan);
    System.out.println("Notifikasi selesai dikirim.");
}`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'kirim() sesudah',
          yellowLines: [3],
          code: `public void kirim(String pesan) {
    System.out.println("Menyiapkan notifikasi...");
    Notification notification = createNotification();
    notification.notifyUser(pesan);
    System.out.println("Notifikasi selesai dikirim.");
}`,
        },
        {
          type: 'text',
          text: `**Ketergantungan**\nPada Kode 1, \`NotificationService\` menyebut \`EmailNotification\` dan \`SmsNotification\`. Pada Kode 2 ia hanya menyebut \`Notification\`, dan nama class konkret hanya muncul di Concrete Creator. Karena itu menguji alur \`kirim()\` dengan notifikasi palsu menjadi mudah: cukup buat subclass kecil dari \`NotificationService\` yang mengembalikan objek palsu.`,
        },
        {
          type: 'code',
          label: 'Kode 1',
          title: 'Ketergantungan langsung',
          yellowLines: [2, 3],
          code: `// Kode 1, di NotificationService
notification = new EmailNotification();
notification = new SmsNotification();`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'Ketergantungan terpisah',
          yellowLines: [2, 5],
          code: `// Kode 2, di NotificationService (Creator)
Notification notification = createNotification();

// Kode 2, di EmailService (Concrete Creator)
return new EmailNotification();`,
        },
        {
          type: 'text',
          text: `**Menambah jenis baru**\nUntuk Push Notification, Kode 1 menuntut class baru \`PushNotification\` sekaligus mengedit \`NotificationService\`. Pada Kode 2 kita menambah dua class baru: \`PushNotification\` yang mengimplementasikan \`Notification\`, dan \`PushService\` yang meng-extend \`NotificationService\`. Tidak ada baris di class yang sudah ada yang berubah, termasuk \`kirim()\`. Kamu akan mencobanya sendiri di Latihan 2.`,
        },
        {
          type: 'code',
          label: 'Kode 2, dua class baru',
          title: 'Tanpa menyentuh class lama',
          greenLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
          code: `class PushNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim Push Notification: " + pesan);
    }
}

class PushService extends NotificationService {
    @Override
    protected Notification createNotification() {
        return new PushNotification();
    }
}`,
        },
        {
          type: 'text',
          text: `**Salah ketik**\nTidak ada lagi \`String\` penentu tipe. Menulis \`new EmalService()\` tidak akan lolos kompilasi, sehingga kesalahannya ketahuan sebelum program dijalankan.`,
        },
        {
          type: 'code',
          label: 'Potongan',
          title: 'main',
          yellowLines: [1],
          code: `service = new EmalService();  // error saat kompilasi: class EmalService tidak ada`,
        },
        {
          type: 'text',
          text: `**Tanggung jawab**\nAlur pengiriman ada di Creator, sedangkan keputusan objek apa yang dibuat ada di Concrete Creator. Kalau alurnya berubah, misalnya ditambah satu langkah di \`kirim()\`, perubahan itu cukup dilakukan di satu tempat dan otomatis berlaku untuk semua Concrete Creator.`,
        },
        {
          type: 'heading',
          id: 'sub-harga-batasan',
          text: '6.4 Harga yang dibayar dan batasannya',
        },
        {
          type: 'text',
          text: `Factory Method tidak gratis. **Jumlah tipe bertambah**: Kode 1 terdiri dari empat tipe di luar client (satu interface dan tiga class), sedangkan Kode 2 enam tipe (satu interface dan lima class). Setiap jenis notifikasi baru juga butuh dua class, bukan satu.`,
        },
        {
          type: 'text',
          text: `Keputusan *"Email atau SMS"* juga tidak hilang, hanya berpindah: pada Kode 2 ia ada di baris \`new EmailService()\` atau \`new SmsService()\` di client. Jika salurannya ditentukan saat program berjalan, misalnya dari preferensi pelanggan, tetap perlu satu tempat di luar alur pengiriman yang memilih Concrete Creator, dan tempat itu boleh berisi \`if-else\`. Bedanya, tempat itu terpisah dari alur pengiriman, sehingga menambah jenis baru tidak menyentuh \`kirim()\`.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'main',
          yellowLines: [1, 2],
          code: `service = new EmailService();
service = new SmsService();`,
        },
        {
          type: 'text',
          text: `Karena itu pola ini tidak perlu dipakai ketika jenis objeknya hanya satu dan hampir pasti tidak bertambah; kamu hanya mendapat tambahan class tanpa manfaat. **Pakailah design pattern untuk menjawab masalah yang nyata, bukan untuk menghias kode.**`,
        },
        {
          type: 'callout',
          calloutType: 'sering-tertukar',
          title: 'SERING TERTUKAR',
          text: `Class berisi \`if-else\` yang mengembalikan objek (sering disebut **Simple Factory**) **bukan Factory Method**. Simple Factory memang memindahkan \`new\` keluar dari alur pengiriman, tetapi \`if-else\`-nya tetap harus diedit setiap ada jenis baru. Factory Method menghindarinya dengan memakai pewarisan dan override.`,
        },
        {
          type: 'code',
          label: 'Ilustrasi Simple Factory',
          title: 'bukan Factory Method',
          yellowLines: [3, 4, 5, 6, 7],
          code: `class NotificationFactory {
    public static Notification create(String tipe) {
        if (tipe.equals("EMAIL")) {
            return new EmailNotification();
        } else if (tipe.equals("SMS")) {
            return new SmsNotification();
        }
        throw new IllegalArgumentException("Tipe tidak dikenal: " + tipe);
    }
}`,
        },
      ],
    },
    {
      id: 'latihan',
      navLabel: '7. Latihan',
      title: '7. Latihan',
      blocks: [
        {
          type: 'text',
          text: `Kerjakan sendiri terlebih dahulu di editor/IDE komputermu sebelum membuka kunci jawaban di bagian berikutnya.`,
        },
        {
          type: 'exercises',
          items: [
            {
              id: 'lat-1',
              label: 'Latihan 1',
              difficulty: 'Modifikasi Kode 1',
              text: `Tambahkan Push Notification ke \`TanpaFactoryApp.java\` (**Kode 1**). Buat \`PushNotification\` yang mencetak \`Mengirim Push Notification: ...\`, lalu kirim pesan \`"Promo spesial untuk Anda!"\`. Catat berapa class yang sudah ada sebelumnya yang harus kamu edit.`,
            },
            {
              id: 'lat-2',
              label: 'Latihan 2',
              difficulty: 'Modifikasi Kode 2 (Tanpa Edit Class Lama)',
              text: `Lakukan hal yang sama pada \`DenganFactoryApp.java\` (**Kode 2**), dengan satu syarat: kamu **tidak boleh mengubah** \`Notification\`, \`NotificationService\`, \`EmailService\`, maupun \`SmsService\`. Kamu boleh menambah class baru dan menambah pemanggilan di \`main\`. Bandingkan jumlah class lama yang kamu edit dengan hasil Latihan 1.`,
            },
            {
              id: 'lat-3',
              label: 'Latihan 3',
              difficulty: 'Mengubah Alur di Creator',
              text: `Pada \`DenganFactoryApp.java\`, tambahkan satu langkah di alur pengiriman: sebelum notifikasi dikirim, cetak \`Panjang pesan: N karakter\`. Class mana saja yang perlu kamu ubah, dan mengapa?`,
            },
            {
              id: 'lat-4',
              label: 'Latihan 4',
              difficulty: 'Pemetaan Peran',
              text: `Sebuah aplikasi mengekspor laporan ke PDF dan Word. Nama-nama yang tersedia: \`Document\`, \`PdfDocument\`, \`WordDocument\`, \`DocumentExporter\`, \`PdfExporter\`, \`WordExporter\`, dan \`createDocument()\`. Tentukan masing-masing berperan sebagai apa dalam Factory Method.`,
            },
            {
              id: 'lat-5',
              label: 'Latihan 5 (tantangan)',
              difficulty: 'Bangun dari Nol',
              text: `Buat dari nol program pembayaran dengan Factory Method:\n- **Product**: interface \`PaymentMethod\` dengan method \`void bayar(long jumlah)\`.\n- **Concrete Product**: \`TransferBank\` dan \`EWallet\`, masing-masing mencetak pesan pembayarannya.\n- **Creator**: abstract class \`PaymentProcessor\` dengan factory method \`createPaymentMethod()\` dan method \`prosesPembayaran(long jumlah)\` yang mencetak \`"Memulai pembayaran..."\` lalu memanggil \`bayar()\`.\n- **Concrete Creator**: \`TransferBankProcessor\` dan \`EWalletProcessor\`.\n- Di \`main\`: bayar \`Rp150000\` lewat transfer bank dan \`Rp75000\` lewat e-wallet.\n\nSetelah selesai, tambahkan \`KartuKredit\` tanpa mengubah class yang sudah ada.`,
            },
          ],
        },
      ],
    },
    {
      id: 'kunci-jawaban',
      navLabel: 'Kunci Jawaban',
      title: 'Kunci Jawaban',
      blocks: [
        {
          type: 'text',
          text: `Semua kunci jawaban di bawah ini **disembunyikan secara default**. Pastikan kamu sudah mencoba mengerjakan soal di Bagian 7 terlebih dahulu sebelum membuka masing-masing jawaban.`,
        },
        {
          type: 'answers',
          items: [
            {
              id: 'kunci-1',
              title: 'Kunci Latihan 1',
              hint: 'Menambah PushNotification pada TanpaFactoryApp.java',
              blocks: [
                {
                  type: 'text',
                  text: `**Satu class lama harus diedit**, yaitu \`NotificationService\`, dengan menambah cabang \`else if (tipe.equals("PUSH"))\` yang mengisi \`notification\` dengan \`new PushNotification()\`.`,
                },
                {
                  type: 'code',
                  label: 'NotificationService',
                  title: 'kirim() diedit',
                  greenLines: [3, 4],
                  code: `} else if (tipe.equals("SMS")) {
    notification = new SmsNotification();
} else if (tipe.equals("PUSH")) {
    notification = new PushNotification();
} else {
    throw new IllegalArgumentException("Tipe tidak dikenal: " + tipe);
}`,
                },
                {
                  type: 'text',
                  text: `Selain itu, \`main\` ditambah satu pemanggilan \`service.kirim("PUSH", "Promo spesial untuk Anda!")\`,`,
                },
                {
                  type: 'code',
                  label: 'TanpaFactoryApp',
                  title: 'main',
                  greenLines: [3],
                  code: `service.kirim("EMAIL", "Halo, pesanan Anda sedang diproses!");
service.kirim("SMS", "Kode OTP Anda: 482910");
service.kirim("PUSH", "Promo spesial untuk Anda!");`,
                },
                {
                  type: 'text',
                  text: `dan satu class baru dibuat, yaitu \`PushNotification\`.`,
                },
                {
                  type: 'code',
                  label: 'Class baru',
                  title: 'PushNotification',
                  code: `class PushNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim Push Notification: " + pesan);
    }
}`,
                },
              ],
            },
            {
              id: 'kunci-2',
              title: 'Kunci Latihan 2',
              hint: 'Menambah Push Notification pada DenganFactoryApp.java (0 class lama diedit)',
              blocks: [
                {
                  type: 'text',
                  text: `**Nol class lama yang diedit**; hanya \`main\` yang ditambah pemanggilan. Dua class baru: \`PushNotification\` dan \`PushService\`. Kode lengkapnya, dengan baris tambahan diberi warna hijau:`,
                },
                {
                  type: 'code',
                  label: 'Kode 3',
                  title: 'DenganFactoryApp.java (dengan Push Notification)',
                  greenLines: [50, 51, 52, 53, 54, 55, 56, 58, 59, 60, 61, 62, 63, 64, 77, 78],
                  code: `// Product: kontrak yang dipenuhi semua jenis notifikasi
interface Notification {
    void notifyUser(String pesan);
}

// Concrete Product
class EmailNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim Email: " + pesan);
    }
}

class SmsNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim SMS: " + pesan);
    }
}

// Creator: mendeklarasikan factory method dan menyimpan alur pengiriman
abstract class NotificationService {
    // Factory method: hanya dideklarasikan, diisi oleh subclass
    protected abstract Notification createNotification();

    // Alur pengiriman yang sama untuk semua jenis notifikasi
    public void kirim(String pesan) {
        System.out.println("Menyiapkan notifikasi...");
        Notification notification = createNotification();
        notification.notifyUser(pesan);
        System.out.println("Notifikasi selesai dikirim.");
    }
}

// Concrete Creator: menentukan objek notifikasi yang dibuat
class EmailService extends NotificationService {
    @Override
    protected Notification createNotification() {
        return new EmailNotification();
    }
}

class SmsService extends NotificationService {
    @Override
    protected Notification createNotification() {
        return new SmsNotification();
    }
}

// Concrete Product baru
class PushNotification implements Notification {
    @Override
    public void notifyUser(String pesan) {
        System.out.println("Mengirim Push Notification: " + pesan);
    }
}

// Concrete Creator baru
class PushService extends NotificationService {
    @Override
    protected Notification createNotification() {
        return new PushNotification();
    }
}

// Client
public class DenganFactoryApp {
    public static void main(String[] args) {
        NotificationService service;

        service = new EmailService();
        service.kirim("Halo, pesanan Anda sedang diproses!");

        service = new SmsService();
        service.kirim("Kode OTP Anda: 482910");

        service = new PushService();
        service.kirim("Promo spesial untuk Anda!");
    }
}`,
                },
                {
                  type: 'code',
                  variant: 'output',
                  label: 'Output',
                  code: `Menyiapkan notifikasi...
Mengirim Email: Halo, pesanan Anda sedang diproses!
Notifikasi selesai dikirim.
Menyiapkan notifikasi...
Mengirim SMS: Kode OTP Anda: 482910
Notifikasi selesai dikirim.
Menyiapkan notifikasi...
Mengirim Push Notification: Promo spesial untuk Anda!
Notifikasi selesai dikirim.`,
                },
              ],
            },
            {
              id: 'kunci-3',
              title: 'Kunci Latihan 3',
              hint: 'Menambah langkah cetak panjang pesan di NotificationService',
              blocks: [
                {
                  type: 'text',
                  text: `Hanya \`NotificationService\` yang perlu diubah. \`EmailService\` dan \`SmsService\` tidak disentuh, karena alur pengiriman ditulis sekali di Creator dan diwarisi semua Concrete Creator. Class \`NotificationService\` setelah diubah:`,
                },
                {
                  type: 'code',
                  label: 'Kode 4',
                  title: 'NotificationService setelah ditambah satu langkah',
                  greenLines: [9],
                  code: `// Creator: mendeklarasikan factory method dan menyimpan alur pengiriman
abstract class NotificationService {
    // Factory method: hanya dideklarasikan, diisi oleh subclass
    protected abstract Notification createNotification();

    // Alur pengiriman yang sama untuk semua jenis notifikasi
    public void kirim(String pesan) {
        System.out.println("Menyiapkan notifikasi...");
        System.out.println("Panjang pesan: " + pesan.length() + " karakter");

        Notification notification = createNotification();
        notification.notifyUser(pesan);

        System.out.println("Notifikasi selesai dikirim.");
    }
}`,
                },
                {
                  type: 'text',
                  text: `Output sekarang memuat baris \`Panjang pesan: 35 karakter\` sebelum pesan Email dan \`Panjang pesan: 21 karakter\` sebelum pesan SMS.`,
                },
              ],
            },
            {
              id: 'kunci-4',
              title: 'Kunci Latihan 4',
              hint: 'Pemetaan peran kasus ekspor laporan PDF dan Word',
              blocks: [
                {
                  type: 'text',
                  text: `Berikut pemetaannya:`,
                },
                {
                  type: 'table',
                  headers: ['Peran', 'Nama pada soal'],
                  rows: [
                    ['Product', '`Document`'],
                    ['Concrete Product', '`PdfDocument` dan `WordDocument`'],
                    ['Creator', '`DocumentExporter` (abstract)'],
                    ['Concrete Creator', '`PdfExporter` dan `WordExporter`'],
                    [
                      'Factory method',
                      '`createDocument()`, dideklarasikan di `DocumentExporter` dan di-override oleh `PdfExporter` dan `WordExporter`',
                    ],
                  ],
                },
              ],
            },
            {
              id: 'kunci-5',
              title: 'Kunci Latihan 5',
              hint: 'Kode lengkap PembayaranApp.java + penambahan KartuKredit',
              blocks: [
                {
                  type: 'text',
                  text: `Kode lengkapnya:`,
                },
                {
                  type: 'code',
                  label: 'Kode 5',
                  title: 'PembayaranApp.java',
                  code: `// Product
interface PaymentMethod {
    void bayar(long jumlah);
}

// Concrete Product
class TransferBank implements PaymentMethod {
    @Override
    public void bayar(long jumlah) {
        System.out.println("Transfer bank sebesar Rp" + jumlah);
    }
}

class EWallet implements PaymentMethod {
    @Override
    public void bayar(long jumlah) {
        System.out.println("Bayar via e-wallet sebesar Rp" + jumlah);
    }
}

// Creator
abstract class PaymentProcessor {
    protected abstract PaymentMethod createPaymentMethod();

    public void prosesPembayaran(long jumlah) {
        System.out.println("Memulai pembayaran...");
        PaymentMethod metode = createPaymentMethod();
        metode.bayar(jumlah);
    }
}

// Concrete Creator
class TransferBankProcessor extends PaymentProcessor {
    @Override
    protected PaymentMethod createPaymentMethod() {
        return new TransferBank();
    }
}

class EWalletProcessor extends PaymentProcessor {
    @Override
    protected PaymentMethod createPaymentMethod() {
        return new EWallet();
    }
}

// Client
public class PembayaranApp {
    public static void main(String[] args) {
        PaymentProcessor processor;

        processor = new TransferBankProcessor();
        processor.prosesPembayaran(150000);

        processor = new EWalletProcessor();
        processor.prosesPembayaran(75000);
    }
}`,
                },
                {
                  type: 'code',
                  variant: 'output',
                  label: 'Output',
                  code: `Memulai pembayaran...
Transfer bank sebesar Rp150000
Memulai pembayaran...
Bayar via e-wallet sebesar Rp75000`,
                },
                {
                  type: 'text',
                  text: `Menambah \`KartuKredit\` cukup dengan dua class baru: \`KartuKredit\` yang mengimplementasikan \`PaymentMethod\`, dan \`KartuKreditProcessor\` yang meng-extend \`PaymentProcessor\`. Class lainnya tidak diubah.`,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'bacaan-lanjutan',
      navLabel: 'Bacaan Lanjutan',
      title: 'Bacaan Lanjutan',
      blocks: [
        {
          type: 'text',
          text: `Setelah memahami Factory Method lewat studi kasus notifikasi dan pembayaran di atas, langkah lanjutan yang bisa kamu eksplorasi:`,
        },
        {
          type: 'text',
          text: `- **Contoh di Java Standard Library**: \`Calendar.getInstance()\`, \`NumberFormat.getInstance()\`, dan \`Collection.iterator()\` menggunakan prinsip pemisahan pembuatan objek di balik abstraksi.\n- **Buku Rujukan Utama**: *Design Patterns: Elements of Reusable Object-Oriented Software* (Gamma, Helm, Johnson, Vlissides — Gang of Four), bab *Factory Method*.\n- **Pola Terkait Berikutnya**: Bandingkan *Factory Method* (membuat **satu** jenis produk lewat inheritance) dengan **Abstract Factory** (membuat **keluarga** produk yang saling berkaitan) dan **Template Method** (ketika alur tetap memanggil langkah-langkah abstrak yang bukan pembuat objek).`,
        },
      ],
    },
  ],
}

export const patternDocs = [factoryMethodDoc, abstractFactoryDoc, builderDoc, prototypeDoc]
export { abstractFactoryDoc, builderDoc, prototypeDoc }
