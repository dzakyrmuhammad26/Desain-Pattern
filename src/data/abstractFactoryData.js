function findMatchingLines(code, predicate) {
  return code
    .replace(/\n$/, '')
    .split('\n')
    .reduce((acc, line, idx) => {
      if (predicate(line, idx + 1)) acc.push(idx + 1)
      return acc
    }, [])
}

const kode3Latihan2 = `// Abstract Product: kontrak koneksi
interface DbConnection {
    void open();
}

// Abstract Product: kontrak perintah
interface DbCommand {
    void run(DbConnection conn, String sql);
}

// Concrete Product: keluarga MySQL
class MySqlConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi MySQL");
    }
}

class MySqlCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi MySQL
        if (!(conn instanceof MySqlConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("MySQL menjalankan: " + sql);
    }
}

// Concrete Product: keluarga PostgreSQL
class PostgresConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi PostgreSQL");
    }
}

class PostgresCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi PostgreSQL
        if (!(conn instanceof PostgresConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("PostgreSQL menjalankan: " + sql);
    }
}

// Concrete Product baru: keluarga SQLite
class SqliteConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi SQLite");
    }
}

class SqliteCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi SQLite
        if (!(conn instanceof SqliteConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("SQLite menjalankan: " + sql);
    }
}

// Abstract Factory: satu method pembuat untuk setiap jenis produk
interface DatabaseFactory {
    DbConnection createConnection();
    DbCommand createCommand();
}

// Concrete Factory: membuat semua produk dari satu keluarga
class MySqlFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new MySqlConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new MySqlCommand();
    }
}

class PostgresFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new PostgresConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new PostgresCommand();
    }
}

// Concrete Factory baru
class SqliteFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new SqliteConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new SqliteCommand();
    }
}

// Client: hanya mengenal interface, tidak ada nama class konkret
class OrderRepository {
    private final DatabaseFactory factory;

    public OrderRepository(DatabaseFactory factory) {
        this.factory = factory;
    }

    public void simpan(String pesanan) {
        System.out.println("Menyimpan pesanan...");

        DbConnection conn = factory.createConnection();
        DbCommand cmd = factory.createCommand();

        conn.open();
        cmd.run(conn, pesanan);
        System.out.println("Pesanan tersimpan.");
    }
}

public class DenganAbstractFactoryApp {
    public static void main(String[] args) {
        OrderRepository repo;

        repo = new OrderRepository(new MySqlFactory());
        repo.simpan("INSERT INTO pesanan VALUES (1, 'Sepatu')");

        repo = new OrderRepository(new PostgresFactory());
        repo.simpan("INSERT INTO pesanan VALUES (2, 'Tas')");

        repo = new OrderRepository(new SqliteFactory());
        repo.simpan("INSERT INTO pesanan VALUES (3, 'Topi')");
    }
}`

const kode3GreenLines = findMatchingLines(kode3Latihan2, (_, ln) => (ln >= 49 && ln <= 66) || (ln >= 99 && ln <= 110) || ln === 142 || ln === 143)

const kode4Latihan3 = `// Abstract Product: kontrak koneksi
interface DbConnection {
    void open();
}

// Abstract Product: kontrak perintah
interface DbCommand {
    void run(DbConnection conn, String sql);
}

// Abstract Product baru: kontrak transaksi
interface DbTransaction {
    void begin();
    void commit();
}

// Concrete Product: keluarga MySQL
class MySqlConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi MySQL");
    }
}

class MySqlCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi MySQL
        if (!(conn instanceof MySqlConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("MySQL menjalankan: " + sql);
    }
}

class MySqlTransaction implements DbTransaction {
    @Override
    public void begin() {
        System.out.println("Memulai transaksi MySQL");
    }

    @Override
    public void commit() {
        System.out.println("Commit transaksi MySQL");
    }
}

// Concrete Product: keluarga PostgreSQL
class PostgresConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi PostgreSQL");
    }
}

class PostgresCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi PostgreSQL
        if (!(conn instanceof PostgresConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("PostgreSQL menjalankan: " + sql);
    }
}

class PostgresTransaction implements DbTransaction {
    @Override
    public void begin() {
        System.out.println("Memulai transaksi PostgreSQL");
    }

    @Override
    public void commit() {
        System.out.println("Commit transaksi PostgreSQL");
    }
}

// Abstract Factory: satu method pembuat untuk setiap jenis produk
interface DatabaseFactory {
    DbConnection createConnection();
    DbCommand createCommand();
    DbTransaction createTransaction();
}

// Concrete Factory: membuat semua produk dari satu keluarga
class MySqlFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new MySqlConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new MySqlCommand();
    }

    @Override
    public DbTransaction createTransaction() {
        return new MySqlTransaction();
    }
}

class PostgresFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new PostgresConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new PostgresCommand();
    }

    @Override
    public DbTransaction createTransaction() {
        return new PostgresTransaction();
    }
}

// Client: hanya mengenal interface, tidak ada nama class konkret
class OrderRepository {
    private final DatabaseFactory factory;

    public OrderRepository(DatabaseFactory factory) {
        this.factory = factory;
    }

    public void simpan(String pesanan) {
        System.out.println("Menyimpan pesanan...");

        DbConnection conn = factory.createConnection();
        DbCommand cmd = factory.createCommand();
        DbTransaction tx = factory.createTransaction();

        conn.open();
        tx.begin();
        cmd.run(conn, pesanan);
        tx.commit();
        System.out.println("Pesanan tersimpan.");
    }
}

public class DenganAbstractFactoryApp {
    public static void main(String[] args) {
        OrderRepository repo;

        repo = new OrderRepository(new MySqlFactory());
        repo.simpan("INSERT INTO pesanan VALUES (1, 'Sepatu')");

        repo = new OrderRepository(new PostgresFactory());
        repo.simpan("INSERT INTO pesanan VALUES (2, 'Tas')");
    }
}`

const kode4GreenLines = findMatchingLines(
  kode4Latihan3,
  (_, ln) =>
    (ln >= 11 && ln <= 15) ||
    (ln >= 36 && ln <= 46) ||
    (ln >= 67 && ln <= 77) ||
    ln === 83 ||
    (ln >= 98 && ln <= 101) ||
    (ln >= 115 && ln <= 118) ||
    ln === 134 ||
    ln === 137 ||
    ln === 139
)

export const abstractFactoryDoc = {
  id: 'abstract-factory',
  category: 'Creational Pattern • Studi Kasus Java',
  title: 'Abstract Factory',
  subtitle: 'Modul belajar mandiri. Studi kasus penyimpanan pesanan ke MySQL dan PostgreSQL dalam bahasa Java.',
  sections: [
    {
      id: 'af-sebelum-mulai',
      navLabel: 'Sebelum Mulai',
      title: 'Sebelum Mulai',
      blocks: [
        {
          type: 'text',
          text: `Modul ini mengasumsikan kamu sudah memahami \`class\` dan \`object\`, \`interface\`, \`abstract class\`, \`inheritance\` beserta \`@Override\`, dan polimorfisme dasar. Modul ini juga mengasumsikan kamu sudah membaca modul **Factory Method**, karena Abstract Factory dibangun di atas gagasan yang sama: memindahkan keputusan **"objek apa yang dibuat"** keluar dari kode yang memakainya. Kalau istilah *factory method*, *Creator*, dan *Product* belum akrab, baca modul itu lebih dulu.`,
        },
        {
          type: 'text',
          text: `Urutan pembahasannya sengaja mengikuti alur sebab-akibat. Kita mulai dari sebuah program yang berjalan benar tetapi punya masalah, lihat masalahnya, simpulkan apa yang dibutuhkan, baru kemudian menerapkan Abstract Factory dan membandingkan hasilnya. **Baca berurutan dan jangan melompat**, karena setiap bagian memakai kesimpulan bagian sebelumnya.`,
        },
        {
          type: 'callout',
          calloutType: 'info',
          title: 'CATATAN',
          text: `Program di modul ini tidak terhubung ke basis data sungguhan. Semua class hanya mencetak pesan, supaya perhatian tertuju pada cara objek dibuat, bukan pada cara mengakses basis data.`,
        },
        {
          type: 'callout',
          calloutType: 'perhatian',
          title: 'PERHATIAN',
          text: `Simpan dua program utama (**Kode 1** dan **Kode 2**) di **folder yang berbeda**. Keduanya memakai nama class yang sama, seperti \`OrderRepository\`, dengan isi yang berbeda. Jika digabung dalam satu folder, hasil kompilasi saling menimpa dan program yang dikompilasi lebih dulu akan error saat dijalankan.`,
        },
        {
          type: 'text',
          text: `Sebaiknya ketik ulang kodenya sendiri, jangan copy-paste, supaya kamu memperhatikan detail yang mudah terlewat saat hanya membaca.`,
        },
      ],
    },
    {
      id: 'af-pengertian-struktur',
      navLabel: '1. Pengertian, Struktur & Kapan Digunakan',
      title: '1. Pengertian, Struktur, dan Kapan Digunakan',
      subsections: [
        { id: 'af-definisi-awal', title: 'Definisi' },
        { id: 'af-struktur-umum', title: 'Gambar Struktur Umum' },
        { id: 'af-kapan-digunakan', title: 'Kapan Digunakan' },
      ],
      blocks: [
        {
          type: 'heading',
          id: 'af-definisi-awal',
          text: 'Definisi',
        },
        {
          type: 'callout',
          calloutType: 'definisi',
          title: 'DEFINISI',
          text: `**Abstract Factory** adalah pola desain kreasi objek (*creational design pattern*) yang menyediakan sebuah interface untuk membuat satu keluarga objek yang saling terkait atau bergantung, tanpa menyebut class konkretnya.`,
        },
        {
          type: 'text',
          text: `Jika Factory Method berfokus memproduksi **satu** jenis objek, Abstract Factory mengelompokkan beberapa *factory method* dalam satu kontrak agar objek-objek yang keluar dari satu factory dijamin selalu berasal dari keluarga yang serasi.`,
        },
        {
          type: 'heading',
          id: 'af-struktur-umum',
          text: 'Gambar Struktur Umum',
        },
        {
          type: 'text',
          text: `Berikut peta hubungan antar-peran pada pola Abstract Factory sebelum masuk ke studi kasus Java:`,
        },
        {
          type: 'uml',
          diagram: 'abstract-factory-generic',
        },
        {
          type: 'heading',
          id: 'af-kapan-digunakan',
          text: 'Kapan Digunakan',
        },
        {
          type: 'text',
          text: `- Ketika program perlu bekerja dengan **beberapa keluarga produk terkait** (misalnya koneksi + perintah + transaksi untuk berbagai basis data, atau tema Light + Dark untuk tombol dan checkbox).\n- Ketika produk dalam satu keluarga **wajib cocok satu sama lain** dan tidak boleh tertukar antar-keluarga.\n- Ketika keluarga produk baru sering bertambah, sementara jenis produknya relatif tetap.`,
        },
      ],
    },
    {
      id: 'af-latar-belakang',
      navLabel: '2. Latar Belakang Masalah',
      title: '2. Latar Belakang Masalah',
      blocks: [
        {
          type: 'text',
          text: `Bayangkan aplikasi toko online **TokoKu** dari modul sebelumnya. Kali ini yang diurus adalah **penyimpanan pesanan**. TokoKu harus bisa berjalan di dua basis data, yaitu **MySQL** dan **PostgreSQL**, tergantung pilihan pelanggan yang memasang aplikasinya.`,
        },
        {
          type: 'text',
          text: `Setiap basis data punya dua komponen yang dipakai saat menyimpan pesanan: koneksi (\`DbConnection\`) untuk membuka hubungan ke basis data, dan perintah (\`DbCommand\`) untuk menjalankan SQL. Komponen itu tidak bisa dicampur. Koneksi MySQL hanya cocok dengan perintah MySQL, dan koneksi PostgreSQL hanya cocok dengan perintah PostgreSQL. Sekumpulan objek yang dirancang untuk dipakai bersama seperti ini disebut **keluarga produk**.`,
        },
        {
          type: 'text',
          text: `Alur penyimpanan, yaitu menyiapkan, membuka koneksi, menjalankan perintah, lalu menandai selesai, ditulis di class \`OrderRepository\`. Class ini menerima nama basis data berupa \`String\`, lalu memakai \`if-else\` untuk memutuskan koneksi dan perintah mana yang dibuat.`,
        },
        {
          type: 'code',
          label: 'Kode 1',
          title: 'TanpaAbstractFactoryApp.java',
          code: `// Kontrak yang dipenuhi semua jenis koneksi
interface DbConnection {
    void open();
}

// Kontrak yang dipenuhi semua jenis perintah
interface DbCommand {
    void run(DbConnection conn, String sql);
}

// Pasangan komponen untuk MySQL
class MySqlConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi MySQL");
    }
}

class MySqlCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi MySQL
        if (!(conn instanceof MySqlConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("MySQL menjalankan: " + sql);
    }
}

// Pasangan komponen untuk PostgreSQL
class PostgresConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi PostgreSQL");
    }
}

class PostgresCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi PostgreSQL
        if (!(conn instanceof PostgresConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("PostgreSQL menjalankan: " + sql);
    }
}

// Alur penyimpanan. Class ini juga yang memilih dan membuat
// koneksi dan perintah berdasarkan String db.
class OrderRepository {
    private final String db;

    public OrderRepository(String db) {
        this.db = db;
    }

    public void simpan(String pesanan) {
        System.out.println("Menyimpan pesanan...");

        DbConnection conn;
        if (db.equals("MYSQL")) {
            conn = new MySqlConnection();
        } else if (db.equals("POSTGRES")) {
            conn = new PostgresConnection();
        } else {
            throw new IllegalArgumentException("Database tidak dikenal: " + db);
        }

        DbCommand cmd;
        if (db.equals("MYSQL")) {
            cmd = new MySqlCommand();
        } else if (db.equals("POSTGRES")) {
            cmd = new PostgresCommand();
        } else {
            throw new IllegalArgumentException("Database tidak dikenal: " + db);
        }

        conn.open();
        cmd.run(conn, pesanan);
        System.out.println("Pesanan tersimpan.");
    }
}

public class TanpaAbstractFactoryApp {
    public static void main(String[] args) {
        OrderRepository repo;

        repo = new OrderRepository("MYSQL");
        repo.simpan("INSERT INTO pesanan VALUES (1, 'Sepatu')");

        repo = new OrderRepository("POSTGRES");
        repo.simpan("INSERT INTO pesanan VALUES (2, 'Tas')");
    }
}`,
        },
        {
          type: 'code',
          variant: 'output',
          label: 'Output',
          code: `Menyimpan pesanan...
Membuka koneksi MySQL
MySQL menjalankan: INSERT INTO pesanan VALUES (1, 'Sepatu')
Pesanan tersimpan.
Menyimpan pesanan...
Membuka koneksi PostgreSQL
PostgreSQL menjalankan: INSERT INTO pesanan VALUES (2, 'Tas')
Pesanan tersimpan.`,
        },
        {
          type: 'text',
          text: `Programnya benar dan keluarannya sesuai harapan. Perhatikan dua rangkaian \`if-else\` di dalam \`simpan()\`: yang pertama memilih koneksi, yang kedua memilih perintah, dan keduanya memeriksa \`db\` dengan cara yang sama. Pada bagian berikutnya kita lihat mengapa itu bermasalah.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'simpan()',
          yellowLines: [2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15, 16, 17],
          code: `DbConnection conn;
if (db.equals("MYSQL")) {
    conn = new MySqlConnection();
} else if (db.equals("POSTGRES")) {
    conn = new PostgresConnection();
} else {
    throw new IllegalArgumentException("Database tidak dikenal: " + db);
}

DbCommand cmd;
if (db.equals("MYSQL")) {
    cmd = new MySqlCommand();
} else if (db.equals("POSTGRES")) {
    cmd = new PostgresCommand();
} else {
    throw new IllegalArgumentException("Database tidak dikenal: " + db);
}`,
        },
      ],
    },
    {
      id: 'af-masalah-kode',
      navLabel: '3. Masalah pada Kode Tersebut',
      title: '3. Masalah pada Kode Tersebut',
      blocks: [
        {
          type: 'text',
          text: `Tidak ada yang salah dengan hasil **Kode 1**. Masalahnya ada pada cara \`OrderRepository\` membuat objek, dan masalah itu baru terasa ketika kebutuhan berubah. Ada **empat hal** yang perlu diperhatikan.`,
        },
        {
          type: 'heading',
          id: 'af-masalah-konkret',
          text: 'Alur penyimpanan terikat ke class konkret',
        },
        {
          type: 'text',
          text: `\`OrderRepository\` menulis \`new MySqlConnection()\`, \`new PostgresConnection()\`, \`new MySqlCommand()\`, dan \`new PostgresCommand()\` langsung di dalam dirinya. Interface \`DbConnection\` dan \`DbCommand\` memang ada, tetapi manfaatnya terpotong karena di titik pembuatan objek kita tetap menyebut empat class konkret. Akibatnya \`OrderRepository\` tidak bisa dipakai atau diuji tanpa keempatnya. Kalau kita ingin mengujinya dengan koneksi dan perintah palsu yang hanya mencatat pemanggilan, tidak ada celah untuk menyisipkannya selain dengan mengedit isi class tersebut.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'simpan()',
          yellowLines: [1, 2, 3, 4],
          code: `conn = new MySqlConnection();
conn = new PostgresConnection();
cmd = new MySqlCommand();
cmd = new PostgresCommand();`,
        },
        {
          type: 'heading',
          id: 'af-masalah-tercampur',
          text: 'Keluarga produk bisa tercampur',
        },
        {
          type: 'text',
          text: `Pilihan koneksi dan pilihan perintah ditulis di dua \`if-else\` yang terpisah, dan tidak ada yang memastikan keduanya memilih basis data yang sama. Misalkan seseorang salah menyalin cabang \`MYSQL\` pada \`if-else\` kedua dan menulis \`new PostgresCommand()\` di sana. Kode tetap lolos kompilasi. Saat program berjalan, koneksi MySQL sudah dibuka, lalu perintah PostgreSQL menolak bekerja. Pengaman \`instanceof\` di class perintah membuat kesalahan ini langsung tampak; tanpa pengaman itu, program berjalan dengan pasangan yang tidak cocok dan kesalahannya jauh lebih sulit dilacak.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1 dengan salah salin',
          title: 'simpan()',
          yellowLines: [3],
          code: `DbCommand cmd;
if (db.equals("MYSQL")) {
    cmd = new PostgresCommand();  // salah, seharusnya MySqlCommand
} else if (db.equals("POSTGRES")) {
    cmd = new PostgresCommand();
}`,
        },
        {
          type: 'code',
          variant: 'output',
          label: 'Output',
          code: `Menyimpan pesanan...
Membuka koneksi MySQL
Exception in thread "main" java.lang.IllegalArgumentException: Koneksi tidak cocok`,
        },
        {
          type: 'heading',
          id: 'af-masalah-ocp',
          text: 'Setiap basis data baru memaksa class lama diedit',
        },
        {
          type: 'text',
          text: `Misalkan pelanggan baru ingin memakai **SQLite**. Selain membuat \`SqliteConnection\` dan \`SqliteCommand\`, kita harus membuka \`OrderRepository\` dan menambahkan cabang \`else if (db.equals("SQLITE"))\` di **dua** \`if-else\`, satu untuk koneksi dan satu untuk perintah. Satu yang terlewat baru ketahuan ketika program berjalan, dan hasilnya bisa berupa exception atau keluarga yang pincang. Kalau ada class lain yang punya \`if-else\` serupa, semuanya harus diedit juga. Inilah pelanggaran **Open/Closed Principle** yang sama seperti di modul Factory Method: setiap perluasan berarti modifikasi.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1 setelah ditambah SQLite',
          title: 'simpan()',
          greenLines: [4, 5, 11, 12],
          code: `// if-else untuk koneksi
} else if (db.equals("POSTGRES")) {
    conn = new PostgresConnection();
} else if (db.equals("SQLITE")) {
    conn = new SqliteConnection();
} else {

// if-else untuk perintah
} else if (db.equals("POSTGRES")) {
    cmd = new PostgresCommand();
} else if (db.equals("SQLITE")) {
    cmd = new SqliteCommand();
} else {`,
        },
        {
          type: 'heading',
          id: 'af-masalah-duplikasi',
          text: 'Keputusan yang sama diulang di banyak tempat',
        },
        {
          type: 'text',
          text: `Dua \`if-else\` di \`simpan()\` memeriksa nilai \`db\` dengan cara yang sama persis. Kalau nanti \`OrderRepository\` membutuhkan komponen ketiga, misalnya transaksi, akan muncul \`if-else\` ketiga dengan pola yang sama, dan setiap basis data baru harus ditambahkan ke tiga tempat. Selain itu \`simpan()\` punya dua alasan untuk berubah: ketika alur penyimpanan berubah, dan ketika ada basis data atau komponen baru. Pada potongan di bawah, bagian yang disorot adalah keputusan membuat objek; baris lainnya adalah alur penyimpanan.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'simpan()',
          yellowLines: [5, 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 20, 21, 22],
          code: `public void simpan(String pesanan) {
    System.out.println("Menyimpan pesanan...");

    DbConnection conn;
    if (db.equals("MYSQL")) {
        conn = new MySqlConnection();
    } else if (db.equals("POSTGRES")) {
        conn = new PostgresConnection();
    } else {
        throw new IllegalArgumentException("Database tidak dikenal: " + db);
    }

    DbCommand cmd;
    if (db.equals("MYSQL")) {
        cmd = new MySqlCommand();
    } else if (db.equals("POSTGRES")) {
        cmd = new PostgresCommand();
    } else {
        throw new IllegalArgumentException("Database tidak dikenal: " + db);
    }

    conn.open();
    cmd.run(conn, pesanan);
    System.out.println("Pesanan tersimpan.");
}`,
        },
        {
          type: 'callout',
          calloutType: 'intinya',
          title: 'INTINYA',
          text: `Keempat masalah itu bersumber dari satu hal yang sama: keputusan **"keluarga produk mana yang dipakai"** diulang untuk setiap produk dan tertanam di dalam alur penyimpanan.`,
        },
      ],
    },
    {
      id: 'af-alasan-pattern',
      navLabel: '4. Alasan Abstract Factory Digunakan',
      title: '4. Alasan Abstract Factory Digunakan',
      blocks: [
        {
          type: 'text',
          text: `Lihat lagi \`simpan()\` di **Kode 1**. Alur untuk MySQL dan PostgreSQL identik dari awal sampai akhir. Yang berbeda hanya keluarga mana yang dibuat, dan keluarga itu dipilih dua kali, sekali untuk koneksi dan sekali untuk perintah. Susunan produknya bisa dibaca sebagai tabel berikut.`,
        },
        {
          type: 'table',
          headers: ['Keluarga', 'DbConnection', 'DbCommand'],
          rows: [
            ['MySQL', '`MySqlConnection`', '`MySqlCommand`'],
            ['PostgreSQL', '`PostgresConnection`', '`PostgresCommand`'],
          ],
        },
        {
          type: 'text',
          text: `Baca tabel ini **per baris**. Setiap baris adalah satu keluarga, dan produk dalam satu baris harus dipakai bersama. Kode 1 memilih kolom demi kolom, sehingga baris bisa tertukar. Yang kita butuhkan adalah pemilihan per baris: **sekali memilih keluarga, semua produknya ikut**.`,
        },
        {
          type: 'text',
          text: `**Factory Method** dari modul sebelumnya belum menjawab kebutuhan ini, karena ia membuat satu jenis produk. Kalau diterapkan langsung, hasilnya dua hierarki Creator, satu untuk koneksi dan satu untuk perintah. Client tetap harus memilih Concrete Creator dua kali, dan memilih pasangan yang tidak cocok tetap lolos kompilasi.`,
        },
        {
          type: 'code',
          label: 'Ilustrasi',
          title: 'bukan bagian Kode 1 atau Kode 2',
          yellowLines: [2],
          code: `ConnectionCreator konek = new MySqlConnectionCreator();
CommandCreator perintah = new PostgresCommandCreator();  // pasangan salah`,
        },
        {
          type: 'text',
          text: `Arah perbaikannya menjadi jelas:`,
        },
        {
          type: 'text',
          text: `1. Kumpulkan pembuatan semua produk dalam satu keluarga ke satu objek, yaitu sebuah **factory**. Satu factory berarti satu keluarga.\n2. Berikan factory itu kepada alur penyimpanan dari luar, dan biarkan alur memakai factory serta produknya hanya lewat interface, sehingga alur tersebut tidak perlu mengenal class konkret mana pun.\n3. Jadikan factory itu sebuah interface dengan satu method pembuat untuk setiap jenis produk, lalu buat satu implementasi untuk setiap keluarga. Keluarga baru berarti factory baru, bukan mengedit class lama.`,
        },
        {
          type: 'text',
          text: `Ketiga langkah itu menghasilkan bentuk berikut. Kodenya dibahas lengkap di bagian 5 dan 6.`,
        },
        {
          type: 'code',
          label: 'Gambaran hasilnya',
          title: 'DatabaseFactory dan MySqlFactory',
          yellowLines: [2, 3],
          code: `interface DatabaseFactory {
    DbConnection createConnection();
    DbCommand createCommand();
}

class MySqlFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new MySqlConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new MySqlCommand();
    }
}`,
        },
        {
          type: 'callout',
          calloutType: 'definisi',
          title: 'DEFINISI',
          text: `Rancangan inilah yang disebut **Abstract Factory**: sebuah interface untuk membuat satu keluarga objek yang saling terkait, tanpa menyebut class konkretnya.`,
        },
        {
          type: 'text',
          text: `Abstract Factory termasuk *creational pattern* (pola yang berfokus pada cara objek dibuat), sama seperti Factory Method. Kata **"abstract"** merujuk pada factory-nya yang berupa interface (atau abstract class), bukan pada cara kerjanya. Setiap method pembuat di dalamnya, seperti \`createConnection()\`, pada dasarnya adalah sebuah factory method, sehingga Abstract Factory sering dipahami sebagai **sekumpulan factory method yang dikelompokkan per keluarga**.`,
        },
        {
          type: 'text',
          text: `Jadi alasan Abstract Factory digunakan ada dua. **Pertama**, supaya kode yang memakai objek tidak perlu tahu class konkret apa yang dipakai, dan produk yang dipakainya dijamin berasal dari keluarga yang sama. **Kedua**, supaya menambah keluarga baru cukup dengan menambah class, tanpa membongkar kode yang sudah berjalan.`,
        },
      ],
    },
    {
      id: 'af-implementasi',
      navLabel: '5. Implementasi Abstract Factory',
      title: '5. Implementasi Abstract Factory',
      blocks: [
        {
          type: 'text',
          text: `Studi kasusnya sama dan hasil yang dicetak juga sama. Yang berubah hanya cara koneksi dan perintah dibuat. Komentar di dalam kode menandai peran setiap class; penjelasannya ada di bagian 6.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'DenganAbstractFactoryApp.java',
          code: `// Abstract Product: kontrak koneksi
interface DbConnection {
    void open();
}

// Abstract Product: kontrak perintah
interface DbCommand {
    void run(DbConnection conn, String sql);
}

// Concrete Product: keluarga MySQL
class MySqlConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi MySQL");
    }
}

class MySqlCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi MySQL
        if (!(conn instanceof MySqlConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("MySQL menjalankan: " + sql);
    }
}

// Concrete Product: keluarga PostgreSQL
class PostgresConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi PostgreSQL");
    }
}

class PostgresCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi PostgreSQL
        if (!(conn instanceof PostgresConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("PostgreSQL menjalankan: " + sql);
    }
}

// Abstract Factory: satu method pembuat untuk setiap jenis produk
interface DatabaseFactory {
    DbConnection createConnection();
    DbCommand createCommand();
}

// Concrete Factory: membuat semua produk dari satu keluarga
class MySqlFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new MySqlConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new MySqlCommand();
    }
}

class PostgresFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new PostgresConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new PostgresCommand();
    }
}

// Client: hanya mengenal interface, tidak ada nama class konkret
class OrderRepository {
    private final DatabaseFactory factory;

    public OrderRepository(DatabaseFactory factory) {
        this.factory = factory;
    }

    public void simpan(String pesanan) {
        System.out.println("Menyimpan pesanan...");

        DbConnection conn = factory.createConnection();
        DbCommand cmd = factory.createCommand();

        conn.open();
        cmd.run(conn, pesanan);
        System.out.println("Pesanan tersimpan.");
    }
}

public class DenganAbstractFactoryApp {
    public static void main(String[] args) {
        OrderRepository repo;

        repo = new OrderRepository(new MySqlFactory());
        repo.simpan("INSERT INTO pesanan VALUES (1, 'Sepatu')");

        repo = new OrderRepository(new PostgresFactory());
        repo.simpan("INSERT INTO pesanan VALUES (2, 'Tas')");
    }
}`,
        },
        {
          type: 'code',
          variant: 'output',
          label: 'Output',
          code: `Menyimpan pesanan...
Membuka koneksi MySQL
MySQL menjalankan: INSERT INTO pesanan VALUES (1, 'Sepatu')
Pesanan tersimpan.
Menyimpan pesanan...
Membuka koneksi PostgreSQL
PostgreSQL menjalankan: INSERT INTO pesanan VALUES (2, 'Tas')
Pesanan tersimpan.`,
        },
      ],
    },
    {
      id: 'af-penjelasan-kode',
      navLabel: '6. Penjelasan Kode',
      title: '6. Penjelasan Kode',
      subsections: [
        { id: 'af-sub-peran', title: '6.1 Pembagian peran' },
        { id: 'af-sub-berjalan', title: '6.2 Yang terjadi saat program berjalan' },
        { id: 'af-sub-perbedaan', title: '6.3 Perbedaannya dengan versi tanpa Abstract Factory' },
        { id: 'af-sub-harga-batasan', title: '6.4 Harga yang dibayar dan batasannya' },
      ],
      blocks: [
        {
          type: 'heading',
          id: 'af-sub-peran',
          text: '6.1 Pembagian peran',
        },
        {
          type: 'text',
          text: `Abstract Factory membagi pekerjaan ke **lima peran**. Berikut siapa yang memegang peran itu pada **Kode 2**.`,
        },
        {
          type: 'uml',
          diagram: 'abstract-factory',
        },
        {
          type: 'text',
          text: `**Abstract Product: \`DbConnection\` dan \`DbCommand\`**\nDua kontrak, satu untuk setiap jenis produk. Client hanya bergantung pada kontrak ini. Perhatikan bahwa \`run()\` pada \`DbCommand\` menerima \`DbConnection\`; di sinilah keterkaitan antarproduk dalam satu keluarga muncul.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'DbConnection dan DbCommand',
          yellowLines: [2, 6],
          code: `interface DbConnection {
    void open();
}

interface DbCommand {
    void run(DbConnection conn, String sql);
}`,
        },
        {
          type: 'text',
          text: `**Concrete Product: empat class produk**\n\`MySqlConnection\`, \`MySqlCommand\`, \`PostgresConnection\`, dan \`PostgresCommand\`. Setiap class memenuhi satu Abstract Product untuk satu keluarga. Pengaman \`instanceof\` di class perintah juga ada di Kode 1; ia memastikan perintah hanya mau bekerja dengan koneksi dari keluarganya. Pada Kode 2, pengaman itu tidak akan pernah aktif lewat \`OrderRepository\`, karena kedua produk selalu datang dari factory yang sama.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'MySqlConnection dan MySqlCommand',
          yellowLines: [11, 12, 13],
          code: `class MySqlConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi MySQL");
    }
}

class MySqlCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi MySQL
        if (!(conn instanceof MySqlConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("MySQL menjalankan: " + sql);
    }
}`,
        },
        {
          type: 'text',
          text: `**Abstract Factory: \`DatabaseFactory\`**\nSebuah interface dengan satu method pembuat untuk setiap jenis produk: \`createConnection()\` dan \`createCommand()\`. Tipe kembaliannya adalah Abstract Product, bukan class konkret. Interface ini adalah kontrak: siapa pun yang bisa membuat satu set produk lengkap boleh menjadi factory. Abstract Factory boleh berupa interface atau abstract class; interface dipilih di sini karena tidak ada kode bersama yang perlu diwariskan.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'DatabaseFactory',
          yellowLines: [3, 4],
          code: `// Abstract Factory: satu method pembuat untuk setiap jenis produk
interface DatabaseFactory {
    DbConnection createConnection();
    DbCommand createCommand();
}`,
        },
        {
          type: 'text',
          text: `**Concrete Factory: \`MySqlFactory\` dan \`PostgresFactory\`**\nSatu class untuk setiap keluarga. Setiap method pembuatnya mengembalikan produk dari keluarga itu. Karena semua produk satu keluarga lahir dari satu factory, pasangan yang tidak cocok tidak mungkin terbentuk lewat factory.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'MySqlFactory dan PostgresFactory',
          yellowLines: [4, 9, 15, 20],
          code: `class MySqlFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new MySqlConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new MySqlCommand();
    }
}

class PostgresFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new PostgresConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new PostgresCommand();
    }
}`,
        },
        {
          type: 'text',
          text: `**Client: \`OrderRepository\`**\nClient menerima \`DatabaseFactory\` lewat constructor dan memakainya untuk membuat produk. Tidak ada \`new\` dan tidak ada nama class konkret di dalamnya. Berbeda dengan Factory Method, factory di sini diberikan sebagai objek (**komposisi**), bukan diwariskan.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'OrderRepository',
          yellowLines: [2, 4, 5, 6, 11, 12],
          code: `class OrderRepository {
    private final DatabaseFactory factory;

    public OrderRepository(DatabaseFactory factory) {
        this.factory = factory;
    }

    public void simpan(String pesanan) {
        System.out.println("Menyimpan pesanan...");

        DbConnection conn = factory.createConnection();
        DbCommand cmd = factory.createCommand();

        conn.open();
        cmd.run(conn, pesanan);
        System.out.println("Pesanan tersimpan.");
    }
}`,
        },
        {
          type: 'text',
          text: `Method \`main\` bukan bagian dari struktur pola, tetapi dialah yang merakit program: ia memilih Concrete Factory mana yang diberikan kepada client.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'main',
          yellowLines: [4, 5, 7, 8],
          code: `public static void main(String[] args) {
    OrderRepository repo;

    repo = new OrderRepository(new MySqlFactory());
    repo.simpan("INSERT INTO pesanan VALUES (1, 'Sepatu')");

    repo = new OrderRepository(new PostgresFactory());
    repo.simpan("INSERT INTO pesanan VALUES (2, 'Tas')");
}`,
        },
        {
          type: 'heading',
          id: 'af-sub-berjalan',
          text: '6.2 Yang terjadi saat program berjalan',
        },
        {
          type: 'text',
          text: `Ikuti baris \`repo = new OrderRepository(new MySqlFactory());\` lalu \`repo.simpan(...)\`.`,
        },
        {
          type: 'trace',
          steps: [
            {
              stepLabel: 'Langkah 1',
              codeTitle: 'main',
              description: `\`main\` membuat objek \`MySqlFactory\` dan memberikannya ke constructor \`OrderRepository\`, lalu memanggil \`repo.simpan(...)\`.`,
              yellowLines: [1, 2],
              code: `repo = new OrderRepository(new MySqlFactory());
repo.simpan("INSERT INTO pesanan VALUES (1, 'Sepatu')");`,
            },
            {
              stepLabel: 'Langkah 2',
              codeTitle: 'OrderRepository',
              description: `Constructor \`OrderRepository\` menyimpan factory itu di field \`factory\`. Field ini sengaja bertipe \`DatabaseFactory\`, bukan \`MySqlFactory\`, supaya objek yang sama bisa diisi Concrete Factory mana pun.`,
              yellowLines: [1, 3, 4, 5],
              code: `private final DatabaseFactory factory;

public OrderRepository(DatabaseFactory factory) {
    this.factory = factory;
}`,
            },
            {
              stepLabel: 'Langkah 3',
              codeTitle: 'OrderRepository.simpan()',
              description: `Di dalam \`simpan()\`, \`createConnection()\` dan \`createCommand()\` dipanggil pada \`factory\`. Java melihat bahwa objek sebenarnya adalah \`MySqlFactory\`, sehingga versi milik \`MySqlFactory\` yang berjalan.`,
              yellowLines: [1, 2],
              code: `DbConnection conn = factory.createConnection();
DbCommand cmd = factory.createCommand();`,
            },
            {
              stepLabel: 'Langkah 4',
              codeTitle: 'MySqlFactory',
              description: `Kedua method itu mengembalikan \`MySqlConnection\` dan \`MySqlCommand\`. Keduanya dari keluarga MySQL, tetapi \`simpan()\` hanya mengenalnya sebagai \`DbConnection\` dan \`DbCommand\`.`,
              yellowLines: [4, 9],
              code: `class MySqlFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new MySqlConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new MySqlCommand();
    }
}`,
            },
            {
              stepLabel: 'Langkah 5',
              codeTitle: 'OrderRepository.simpan()',
              description: `Lalu \`conn.open()\` dan \`cmd.run(conn, pesanan)\` dipanggil, dan lagi-lagi yang berjalan adalah versi milik \`MySqlConnection\` dan \`MySqlCommand\`. Pengaman di \`MySqlCommand\` lolos karena \`conn\` memang sebuah \`MySqlConnection\`.`,
              yellowLines: [1, 2],
              code: `conn.open();
cmd.run(conn, pesanan);`,
            },
          ],
          closingText: `Ketika \`repo\` diisi \`new OrderRepository(new PostgresFactory())\`, method \`simpan()\` tidak berubah satu baris pun, tetapi yang tercetak menjadi pesan PostgreSQL.`,
          closingSnippet: {
            label: 'Kode 2',
            title: 'main',
            yellowLines: [1, 2],
            code: `repo = new OrderRepository(new PostgresFactory());
repo.simpan("INSERT INTO pesanan VALUES (2, 'Tas')");`,
          },
          summaryText: `Jadi polimorfisme dipakai di **dua tingkat**: pada factory untuk menentukan keluarganya, dan pada produk untuk menentukan cara kerjanya.`,
        },
        {
          type: 'heading',
          id: 'af-sub-perbedaan',
          text: '6.3 Perbedaannya dengan versi tanpa Abstract Factory',
        },
        {
          type: 'text',
          text: `Bandingkan **Kode 1** dan **Kode 2** dari bagian-bagian yang berubah.`,
        },
        {
          type: 'text',
          text: `**Constructor dan \`simpan()\`**\nPada Kode 1 constructor menerima \`String db\` dan \`simpan()\` berisi dua \`if-else\` beserta empat \`new\`. Pada Kode 2 constructor menerima \`DatabaseFactory\` dan \`simpan()\` hanya memanggil \`createConnection()\` dan \`createCommand()\`: tidak ada String penentu, tidak ada \`if-else\`, tidak ada \`new\`.`,
        },
        {
          type: 'code',
          label: 'Kode 1',
          title: 'OrderRepository sebelum',
          yellowLines: [1, 3, 4, 5, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24, 25],
          code: `private final String db;

public OrderRepository(String db) {
    this.db = db;
}

public void simpan(String pesanan) {
    System.out.println("Menyimpan pesanan...");

    DbConnection conn;
    if (db.equals("MYSQL")) {
        conn = new MySqlConnection();
    } else if (db.equals("POSTGRES")) {
        conn = new PostgresConnection();
    } else {
        throw new IllegalArgumentException("Database tidak dikenal: " + db);
    }

    DbCommand cmd;
    if (db.equals("MYSQL")) {
        cmd = new MySqlCommand();
    } else if (db.equals("POSTGRES")) {
        cmd = new PostgresCommand();
    } else {
        throw new IllegalArgumentException("Database tidak dikenal: " + db);
    }

    conn.open();
    cmd.run(conn, pesanan);
    System.out.println("Pesanan tersimpan.");
}`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'OrderRepository sesudah',
          yellowLines: [1, 3, 4, 5, 10, 11],
          code: `private final DatabaseFactory factory;

public OrderRepository(DatabaseFactory factory) {
    this.factory = factory;
}

public void simpan(String pesanan) {
    System.out.println("Menyimpan pesanan...");

    DbConnection conn = factory.createConnection();
    DbCommand cmd = factory.createCommand();

    conn.open();
    cmd.run(conn, pesanan);
    System.out.println("Pesanan tersimpan.");
}`,
        },
        {
          type: 'text',
          text: `**Ketergantungan**\nPada Kode 1, \`OrderRepository\` menyebut empat class konkret. Pada Kode 2 ia hanya menyebut \`DatabaseFactory\`, \`DbConnection\`, dan \`DbCommand\`, dan nama class konkret hanya muncul di Concrete Factory. Karena itu menguji \`simpan()\` dengan koneksi dan perintah palsu menjadi mudah: cukup buat satu factory palsu yang mengembalikan keduanya.`,
        },
        {
          type: 'code',
          label: 'Kode 1',
          title: 'Ketergantungan langsung',
          yellowLines: [2, 3],
          code: `// Kode 1, di OrderRepository
conn = new MySqlConnection();
cmd = new MySqlCommand();`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'Ketergantungan terpisah',
          yellowLines: [2, 3, 6, 7],
          code: `// Kode 2, di OrderRepository
DbConnection conn = factory.createConnection();
DbCommand cmd = factory.createCommand();

// Kode 2, di MySqlFactory (Concrete Factory)
return new MySqlConnection();
return new MySqlCommand();`,
        },
        {
          type: 'text',
          text: `**Konsistensi keluarga**\nPada Kode 1 koneksi dan perintah dipilih terpisah, sehingga bisa tidak cocok. Pada Kode 2 keduanya datang dari factory yang sama, dan \`OrderRepository\` hanya memegang satu factory, sehingga pasangan yang tidak cocok tidak bisa terbentuk di dalamnya.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'simpan(), keduanya dari factory yang sama',
          yellowLines: [1, 2],
          code: `DbConnection conn = factory.createConnection();
DbCommand cmd = factory.createCommand();`,
        },
        {
          type: 'text',
          text: `**Menambah keluarga baru**\nUntuk SQLite, Kode 1 menuntut class \`SqliteConnection\` dan \`SqliteCommand\` sekaligus mengedit \`OrderRepository\` di dua tempat. Pada Kode 2 kita menambah tiga class baru: \`SqliteConnection\`, \`SqliteCommand\`, dan \`SqliteFactory\`. Tidak ada baris di class yang sudah ada yang berubah, termasuk \`OrderRepository\`. Kamu akan mencobanya sendiri di Latihan 2.`,
        },
        {
          type: 'code',
          label: 'Kode 3',
          title: 'satu class factory baru',
          greenLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          code: `class SqliteFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new SqliteConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new SqliteCommand();
    }
}`,
        },
        {
          type: 'text',
          text: `**Salah ketik**\nTidak ada lagi \`String\` penentu keluarga. Menulis \`new MySqlFactoryy()\` tidak akan lolos kompilasi, sehingga kesalahannya ketahuan sebelum program dijalankan.`,
        },
        {
          type: 'code',
          label: 'Potongan',
          title: 'main',
          yellowLines: [1],
          code: `repo = new OrderRepository(new MySqlFactoryy());  // tidak lolos kompilasi`,
        },
        {
          type: 'text',
          text: `**Tanggung jawab**\nAlur penyimpanan ada di Client, sedangkan keputusan keluarga mana yang dibuat ada di Concrete Factory. Kalau alurnya berubah, misalnya ditambah satu langkah di \`simpan()\`, perubahan itu cukup dilakukan di satu tempat dan otomatis berlaku untuk semua keluarga.`,
        },
        {
          type: 'heading',
          id: 'af-sub-harga-batasan',
          text: '6.4 Harga yang dibayar dan batasannya',
        },
        {
          type: 'text',
          text: `Abstract Factory tidak gratis. **Jumlah tipe bertambah**: Kode 1 terdiri dari tujuh tipe di luar client (dua interface, empat class produk, dan \`OrderRepository\`), sedangkan Kode 2 sepuluh tipe (ditambah satu interface dan dua class factory). Setiap keluarga baru juga butuh satu class factory selain class untuk setiap produknya.`,
        },
        {
          type: 'text',
          text: `Keputusan *"MySQL atau PostgreSQL"* juga tidak hilang, hanya berpindah: pada Kode 2 ia ada di baris \`new MySqlFactory()\` atau \`new PostgresFactory()\` di \`main\`. Jika basis data ditentukan saat program berjalan, misalnya dari berkas konfigurasi, tetap perlu satu tempat yang memilih Concrete Factory, dan tempat itu boleh berisi \`if-else\`. Bedanya, \`if-else\` itu hanya satu dan memilih satu objek, bukan satu \`if-else\` untuk setiap produk.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'main',
          yellowLines: [1, 2],
          code: `repo = new OrderRepository(new MySqlFactory());
repo = new OrderRepository(new PostgresFactory());`,
        },
        {
          type: 'text',
          text: `Batasan terbesar ada pada arah perubahan yang sebaliknya. Menambah keluarga baru mudah, tetapi **menambah jenis produk baru sulit**: interface \`DatabaseFactory\` harus diberi method baru, dan akibatnya semua Concrete Factory yang sudah ada ikut harus diubah. Kamu akan mengalaminya di Latihan 3.`,
        },
        {
          type: 'code',
          label: 'Kode 4',
          title: 'DatabaseFactory',
          greenLines: [4],
          code: `interface DatabaseFactory {
    DbConnection createConnection();
    DbCommand createCommand();
    DbTransaction createTransaction();  // method baru
}`,
        },
        {
          type: 'text',
          text: `Karena itu pola ini cocok ketika **keluarga produk sering bertambah tetapi jenis produknya relatif tetap**. Pola ini tidak perlu dipakai ketika hanya ada satu jenis produk (cukup Factory Method) atau ketika produk-produknya tidak harus cocok satu sama lain; kamu hanya mendapat tambahan class tanpa manfaat. Pakailah design pattern untuk menjawab masalah yang nyata, bukan untuk menghias kode.`,
        },
        {
          type: 'callout',
          calloutType: 'sering-tertukar',
          title: 'SERING TERTUKAR',
          text: `**Abstract Factory** dan **Factory Method** sering dicampuradukkan. Factory Method adalah satu method pembuat satu produk, dan keputusannya diwariskan ke subclass dari class yang punya alurnya sendiri. Abstract Factory adalah satu objek dengan beberapa method pembuat untuk satu keluarga produk, dan objek itu diberikan kepada client. Kedua pola bisa bekerja bersama: setiap method di \`DatabaseFactory\` pada dasarnya adalah sebuah factory method.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'dua factory method dalam satu factory',
          yellowLines: [4, 9],
          code: `class MySqlFactory implements DatabaseFactory {
    @Override
    public DbConnection createConnection() {
        return new MySqlConnection();
    }

    @Override
    public DbCommand createCommand() {
        return new MySqlCommand();
    }
}`,
        },
      ],
    },
    {
      id: 'af-latihan',
      navLabel: '7. Latihan',
      title: '7. Latihan',
      blocks: [
        {
          type: 'text',
          text: `Kerjakan sendiri terlebih dahulu sebelum membuka kunci jawaban.`,
        },
        {
          type: 'exercises',
          items: [
            {
              id: 'af-lat-1',
              label: 'Latihan 1',
              difficulty: 'Modifikasi Kode 1',
              text: `Tambahkan **SQLite** ke \`TanpaAbstractFactoryApp.java\` (**Kode 1**). Buat \`SqliteConnection\` yang mencetak \`Membuka koneksi SQLite\` dan \`SqliteCommand\` yang mencetak \`SQLite menjalankan: ...\` (pengaman \`instanceof\` boleh kamu sertakan seperti pada class perintah lainnya), lalu simpan pesanan \`INSERT INTO pesanan VALUES (3, 'Topi')\` lewat SQLite. Catat di berapa tempat class yang sudah ada sebelumnya harus kamu edit.`,
            },
            {
              id: 'af-lat-2',
              label: 'Latihan 2',
              difficulty: 'Modifikasi Kode 2 (Tambah Keluarga Baru)',
              text: `Lakukan hal yang sama pada \`DenganAbstractFactoryApp.java\` (**Kode 2**), dengan satu syarat: kamu **tidak boleh mengubah** \`DbConnection\`, \`DbCommand\`, \`DatabaseFactory\`, \`MySqlFactory\`, \`PostgresFactory\`, maupun \`OrderRepository\`. Kamu boleh menambah class baru dan menambah pemanggilan di \`main\`. Bandingkan jumlah class lama yang kamu edit dengan hasil Latihan 1.`,
            },
            {
              id: 'af-lat-3',
              label: 'Latihan 3',
              difficulty: 'Tantangan: Tambah Jenis Produk Baru',
              text: `Pada \`DenganAbstractFactoryApp.java\` (**Kode 2**, tanpa SQLite), tambahkan jenis produk baru \`DbTransaction\` dengan method \`begin()\` dan \`commit()\`. Setiap keluarga punya transaksinya sendiri yang mencetak \`Memulai transaksi MySQL\` dan \`Commit transaksi MySQL\` (serta versi PostgreSQL-nya). Di \`simpan()\`, panggil \`begin()\` setelah koneksi dibuka dan \`commit()\` setelah perintah dijalankan. Class mana saja yang perlu kamu ubah atau tambah, dan mengapa jumlahnya lebih banyak dibanding Latihan 2?`,
            },
            {
              id: 'af-lat-4',
              label: 'Latihan 4',
              difficulty: 'Pemetaan Peran',
              text: `Sebuah game punya tema dunia **Hutan** dan **Gurun**. Setiap dunia punya medan dan tanaman yang serasi. Nama-nama yang tersedia: \`Terrain\`, \`Plant\`, \`ForestTerrain\`, \`ForestPlant\`, \`DesertTerrain\`, \`DesertPlant\`, \`WorldFactory\`, \`ForestWorldFactory\`, \`DesertWorldFactory\`, \`GameScreen\`, \`createTerrain()\`, dan \`createPlant()\`. Tentukan masing-masing berperan sebagai apa dalam Abstract Factory, dan sebutkan mana saja yang membentuk satu keluarga.`,
            },
            {
              id: 'af-lat-5',
              label: 'Latihan 5 (tantangan)',
              difficulty: 'Bangun dari Nol',
              text: `Buat dari nol program tema antarmuka dengan Abstract Factory:\n- **Abstract Product**: interface \`Button\` dan \`Checkbox\`, masing-masing dengan method \`void tampil()\`.\n- **Concrete Product**: \`LightButton\`, \`LightCheckbox\`, \`DarkButton\`, dan \`DarkCheckbox\`. Masing-masing mencetak \`Tombol terang\`, \`Kotak centang terang\`, \`Tombol gelap\`, dan \`Kotak centang gelap\`.\n- **Abstract Factory**: interface \`ThemeFactory\` dengan method \`createButton()\` dan \`createCheckbox()\`.\n- **Concrete Factory**: \`LightThemeFactory\` dan \`DarkThemeFactory\`.\n- **Client**: class \`FormLogin\` yang menerima \`ThemeFactory\` lewat constructor. Method \`tampilkan()\` mencetak \`"Menampilkan form login..."\`, lalu membuat tombol dan kotak centang dari factory dan menampilkan keduanya.\n- Di \`main\`: tampilkan form dengan tema terang, lalu dengan tema gelap.\n\nSetelah selesai, tambahkan tema \`HighContrast\` tanpa mengubah class yang sudah ada.`,
            },
          ],
        },
      ],
    },
    {
      id: 'af-kunci-jawaban',
      navLabel: 'Kunci Jawaban',
      title: 'Kunci Jawaban',
      blocks: [
        {
          type: 'text',
          text: `Semua kunci jawaban di bawah ini **disembunyikan secara default**. Pastikan kamu sudah mencoba mengerjakan Latihan 1–5 terlebih dahulu sebelum membukanya.`,
        },
        {
          type: 'answers',
          items: [
            {
              id: 'af-kunci-1',
              title: 'Kunci Latihan 1',
              hint: 'Menambah SQLite ke TanpaAbstractFactoryApp.java (diedit di 2 tempat)',
              blocks: [
                {
                  type: 'text',
                  text: `**Satu class lama harus diedit**, yaitu \`OrderRepository\`, dan di **dua tempat**: cabang \`else if (db.equals("SQLITE"))\` pada \`if-else\` koneksi yang mengisi \`conn\` dengan \`new SqliteConnection()\`, dan cabang yang sama pada \`if-else\` perintah yang mengisi \`cmd\` dengan \`new SqliteCommand()\`.`,
                },
                {
                  type: 'code',
                  label: 'OrderRepository',
                  title: 'simpan() diedit di dua tempat',
                  greenLines: [4, 5, 11, 12],
                  code: `// if-else untuk koneksi
} else if (db.equals("POSTGRES")) {
    conn = new PostgresConnection();
} else if (db.equals("SQLITE")) {
    conn = new SqliteConnection();
} else {

// if-else untuk perintah
} else if (db.equals("POSTGRES")) {
    cmd = new PostgresCommand();
} else if (db.equals("SQLITE")) {
    cmd = new SqliteCommand();
} else {`,
                },
                {
                  type: 'text',
                  text: `Selain itu, \`main\` ditambah satu pemanggilan untuk SQLite,`,
                },
                {
                  type: 'code',
                  label: 'TanpaAbstractFactoryApp',
                  title: 'main',
                  greenLines: [1, 2],
                  code: `repo = new OrderRepository("SQLITE");
repo.simpan("INSERT INTO pesanan VALUES (3, 'Topi')");`,
                },
                {
                  type: 'text',
                  text: `dan dua class baru dibuat, yaitu \`SqliteConnection\` dan \`SqliteCommand\`.`,
                },
                {
                  type: 'code',
                  label: 'Class baru',
                  title: 'SqliteConnection dan SqliteCommand',
                  code: `class SqliteConnection implements DbConnection {
    @Override
    public void open() {
        System.out.println("Membuka koneksi SQLite");
    }
}

class SqliteCommand implements DbCommand {
    @Override
    public void run(DbConnection conn, String sql) {
        // pengaman: perintah ini hanya cocok dengan koneksi SQLite
        if (!(conn instanceof SqliteConnection)) {
            throw new IllegalArgumentException("Koneksi tidak cocok");
        }
        System.out.println("SQLite menjalankan: " + sql);
    }
}`,
                },
              ],
            },
            {
              id: 'af-kunci-2',
              title: 'Kunci Latihan 2',
              hint: 'Menambah SQLite pada DenganAbstractFactoryApp.java (0 class lama diedit)',
              blocks: [
                {
                  type: 'text',
                  text: `**Nol class lama yang diedit**; hanya \`main\` yang ditambah pemanggilan. Tiga class baru: \`SqliteConnection\`, \`SqliteCommand\`, dan \`SqliteFactory\`. Kode lengkapnya, dengan baris tambahan diberi warna hijau:`,
                },
                {
                  type: 'code',
                  label: 'Kode 3',
                  title: 'DenganAbstractFactoryApp.java (dengan SQLite)',
                  greenLines: kode3GreenLines,
                  code: kode3Latihan2,
                },
                {
                  type: 'code',
                  variant: 'output',
                  label: 'Output',
                  code: `Menyimpan pesanan...
Membuka koneksi MySQL
MySQL menjalankan: INSERT INTO pesanan VALUES (1, 'Sepatu')
Pesanan tersimpan.
Menyimpan pesanan...
Membuka koneksi PostgreSQL
PostgreSQL menjalankan: INSERT INTO pesanan VALUES (2, 'Tas')
Pesanan tersimpan.
Menyimpan pesanan...
Membuka koneksi SQLite
SQLite menjalankan: INSERT INTO pesanan VALUES (3, 'Topi')
Pesanan tersimpan.`,
                },
              ],
            },
            {
              id: 'af-kunci-3',
              title: 'Kunci Latihan 3',
              hint: 'Menambah jenis produk baru DbTransaction (4 tipe lama diedit + 3 baru)',
              blocks: [
                {
                  type: 'text',
                  text: `**Empat class/interface lama diedit dan tiga class/interface baru ditambahkan:**\n- **Diedit**: \`DatabaseFactory\` (mendapat method \`createTransaction()\`), \`MySqlFactory\` dan \`PostgresFactory\` (wajib mengisi method baru itu), serta \`OrderRepository\` (memakai transaksi).\n- **Ditambah**: \`DbTransaction\`, \`MySqlTransaction\`, dan \`PostgresTransaction\`.`,
                },
                {
                  type: 'text',
                  text: `Jumlahnya lebih banyak dibanding Latihan 2 karena jenis produk baru mengubah kontrak \`DatabaseFactory\`, dan setiap implementasi kontrak itu ikut terdampak. Keluarga baru, sebaliknya, hanya menambah implementasi. Kode lengkapnya, dengan baris tambahan diberi warna hijau:`,
                },
                {
                  type: 'code',
                  label: 'Kode 4',
                  title: 'DenganAbstractFactoryApp.java (dengan DbTransaction)',
                  greenLines: kode4GreenLines,
                  code: kode4Latihan3,
                },
                {
                  type: 'code',
                  variant: 'output',
                  label: 'Output',
                  code: `Menyimpan pesanan...
Membuka koneksi MySQL
Memulai transaksi MySQL
MySQL menjalankan: INSERT INTO pesanan VALUES (1, 'Sepatu')
Commit transaksi MySQL
Pesanan tersimpan.
Menyimpan pesanan...
Membuka koneksi PostgreSQL
Memulai transaksi PostgreSQL
PostgreSQL menjalankan: INSERT INTO pesanan VALUES (2, 'Tas')
Commit transaksi PostgreSQL
Pesanan tersimpan.`,
                },
              ],
            },
            {
              id: 'af-kunci-4',
              title: 'Kunci Latihan 4',
              hint: 'Pemetaan peran kasus tema dunia Hutan dan Gurun',
              blocks: [
                {
                  type: 'text',
                  text: `Berikut pemetaannya:`,
                },
                {
                  type: 'table',
                  headers: ['Peran', 'Nama pada soal'],
                  rows: [
                    ['Abstract Factory', '`WorldFactory`'],
                    ['Concrete Factory', '`ForestWorldFactory` dan `DesertWorldFactory`'],
                    ['Abstract Product', '`Terrain` dan `Plant`'],
                    ['Concrete Product', '`ForestTerrain`, `ForestPlant`, `DesertTerrain`, dan `DesertPlant`'],
                    ['Client', '`GameScreen`'],
                    [
                      'Factory method',
                      '`createTerrain()` dan `createPlant()`, dideklarasikan di `WorldFactory` dan diisi oleh `ForestWorldFactory` dan `DesertWorldFactory`',
                    ],
                    ['Keluarga', 'Hutan: `ForestTerrain` dan `ForestPlant`. Gurun: `DesertTerrain` dan `DesertPlant`.'],
                  ],
                },
              ],
            },
            {
              id: 'af-kunci-5',
              title: 'Kunci Latihan 5',
              hint: 'Kode lengkap TemaApp.java + penambahan tema HighContrast',
              blocks: [
                {
                  type: 'text',
                  text: `Kode lengkapnya:`,
                },
                {
                  type: 'code',
                  label: 'Kode 5',
                  title: 'TemaApp.java',
                  code: `// Abstract Product
interface Button {
    void tampil();
}

interface Checkbox {
    void tampil();
}

// Concrete Product: keluarga tema terang
class LightButton implements Button {
    @Override
    public void tampil() {
        System.out.println("Tombol terang");
    }
}

class LightCheckbox implements Checkbox {
    @Override
    public void tampil() {
        System.out.println("Kotak centang terang");
    }
}

// Concrete Product: keluarga tema gelap
class DarkButton implements Button {
    @Override
    public void tampil() {
        System.out.println("Tombol gelap");
    }
}

class DarkCheckbox implements Checkbox {
    @Override
    public void tampil() {
        System.out.println("Kotak centang gelap");
    }
}

// Abstract Factory
interface ThemeFactory {
    Button createButton();
    Checkbox createCheckbox();
}

// Concrete Factory
class LightThemeFactory implements ThemeFactory {
    @Override
    public Button createButton() {
        return new LightButton();
    }

    @Override
    public Checkbox createCheckbox() {
        return new LightCheckbox();
    }
}

class DarkThemeFactory implements ThemeFactory {
    @Override
    public Button createButton() {
        return new DarkButton();
    }

    @Override
    public Checkbox createCheckbox() {
        return new DarkCheckbox();
    }
}

// Client
class FormLogin {
    private final ThemeFactory factory;

    public FormLogin(ThemeFactory factory) {
        this.factory = factory;
    }

    public void tampilkan() {
        System.out.println("Menampilkan form login...");

        Button tombol = factory.createButton();
        Checkbox centang = factory.createCheckbox();

        tombol.tampil();
        centang.tampil();
    }
}

public class TemaApp {
    public static void main(String[] args) {
        FormLogin form;

        form = new FormLogin(new LightThemeFactory());
        form.tampilkan();

        form = new FormLogin(new DarkThemeFactory());
        form.tampilkan();
    }
}`,
                },
                {
                  type: 'code',
                  variant: 'output',
                  label: 'Output',
                  code: `Menampilkan form login...
Tombol terang
Kotak centang terang
Menampilkan form login...
Tombol gelap
Kotak centang gelap`,
                },
                {
                  type: 'text',
                  text: `Menambah \`HighContrast\` cukup dengan tiga class baru: \`HighContrastButton\` yang mengimplementasikan \`Button\`, \`HighContrastCheckbox\` yang mengimplementasikan \`Checkbox\`, dan \`HighContrastThemeFactory\` yang mengimplementasikan \`ThemeFactory\`. Class lainnya tidak diubah, termasuk \`FormLogin\`.`,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'af-bacaan-lanjutan',
      navLabel: 'Bacaan Lanjutan',
      title: 'Bacaan Lanjutan',
      blocks: [
        {
          type: 'text',
          text: `- Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). *Design Patterns: Elements of Reusable Object-Oriented Software*. Addison-Wesley. Buku referensi klasik yang memperkenalkan pola ini.\n- Freeman, E., & Robson, E. *Head First Design Patterns*. O’Reilly. Penjelasan bergambar yang ramah untuk pemula.\n- Refactoring.Guru, halaman *"Abstract Factory"*: https://refactoring.guru/design-patterns/abstract-factory`,
        },
      ],
    },
  ],
}
