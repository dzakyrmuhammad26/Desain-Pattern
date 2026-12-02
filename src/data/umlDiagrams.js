export const UML_DIAGRAMS = {
  'factory-method': {
    pills: [
      { label: 'Biru = Sisi Creator', variant: 'creator' },
      { label: 'Hijau = Sisi Product', variant: 'product' },
    ],
    caption: 'Gambar 1. Struktur Kode 2. Biru untuk sisi Creator, hijau untuk sisi Product.',
    legend: [
      'garis tegas + segitiga kosong = extends',
      'garis putus + segitiga kosong = implements',
      'garis putus + panah = memakai / membuat',
    ],
    buildChart: (isLight) => {
      const creatorStyle = isLight
        ? 'fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#1e293b'
        : 'fill:#13233f,stroke:#3b82f6,stroke-width:2px,color:#f8fafc'
      const productStyle = isLight
        ? 'fill:#ecfdf5,stroke:#059669,stroke-width:2px,color:#1e293b'
        : 'fill:#0e2922,stroke:#10b981,stroke-width:2px,color:#f8fafc'

      return `classDiagram
    direction TB

    class NotificationService {
        <<Creator - abstract>>
        #createNotification() Notification
        +kirim(String pesan)
    }

    class EmailService {
        <<Concrete Creator>>
        #createNotification() Notification
    }

    class SmsService {
        <<Concrete Creator>>
        #createNotification() Notification
    }

    class Notification {
        <<Product - interface>>
        +notifyUser(String pesan)
    }

    class EmailNotification {
        <<Concrete Product>>
        +notifyUser(String pesan)
    }

    class SmsNotification {
        <<Concrete Product>>
        +notifyUser(String pesan)
    }

    NotificationService ..> Notification : memakai
    NotificationService <|-- EmailService
    NotificationService <|-- SmsService
    Notification <|.. EmailNotification
    Notification <|.. SmsNotification
    EmailService ..> EmailNotification : membuat
    SmsService ..> SmsNotification : membuat

    style NotificationService ${creatorStyle}
    style EmailService ${creatorStyle}
    style SmsService ${creatorStyle}
    style Notification ${productStyle}
    style EmailNotification ${productStyle}
    style SmsNotification ${productStyle}`
    },
    roles: [
      {
        name: 'NotificationService',
        badge: 'Creator (abstract class)',
        variant: 'creator',
        description:
          'Mendeklarasikan factory method abstract createNotification() dan menyimpan alur tetap pengiriman di kirim(String pesan) tanpa menyebut class konkret.',
      },
      {
        name: 'EmailService / SmsService',
        badge: 'Concrete Creator',
        variant: 'creator',
        description:
          'Meng-override createNotification() untuk mengembalikan Concrete Product masing-masing (EmailNotification atau SmsNotification). Alur kirim() diwarisi penuh dari Creator.',
      },
      {
        name: 'Notification',
        badge: 'Product (interface)',
        variant: 'product',
        description:
          'Kontrak umum untuk semua jenis notifikasi melalui method notifyUser(String pesan). Creator hanya bergantung pada interface ini.',
      },
      {
        name: 'EmailNotification / SmsNotification',
        badge: 'Concrete Product',
        variant: 'product',
        description:
          'Implementasi nyata dari Product untuk masing-masing saluran pengiriman pesan.',
      },
    ],
  },

  'abstract-factory': {
    pills: [
      { label: 'Biru = Keluarga MySQL', variant: 'creator' },
      { label: 'Hijau = Keluarga PostgreSQL', variant: 'product' },
    ],
    caption:
      'Gambar 1. Struktur Kode 2. Factory di sisi kiri membuat satu keluarga produk (Koneksi & Perintah) yang serasi.',
    legend: [
      'garis putus + segitiga kosong = implements',
      'garis putus + panah = memakai / membuat',
    ],
    buildChart: (isLight) => {
      const neutralStyle = isLight
        ? 'fill:#f8fafc,stroke:#64748b,stroke-width:2px,color:#0f172a'
        : 'fill:#111a2b,stroke:#64748b,stroke-width:2px,color:#f8fafc'
      const mysqlStyle = isLight
        ? 'fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#1e293b'
        : 'fill:#13233f,stroke:#3b82f6,stroke-width:2px,color:#f8fafc'
      const postgresStyle = isLight
        ? 'fill:#ecfdf5,stroke:#059669,stroke-width:2px,color:#1e293b'
        : 'fill:#0e2922,stroke:#10b981,stroke-width:2px,color:#f8fafc'

      return `classDiagram
    direction TB

    class OrderRepository {
        <<Client>>
        -DatabaseFactory factory
        +simpan(String pesanan)
    }

    class DatabaseFactory {
        <<Abstract Factory>>
        +createConnection() DbConnection
        +createCommand() DbCommand
    }

    class DbConnection {
        <<Abstract Product>>
        +open()
    }

    class DbCommand {
        <<Abstract Product>>
        +run(DbConnection conn, String sql)
    }

    class MySqlFactory {
        <<Concrete Factory>>
        +createConnection() DbConnection
        +createCommand() DbCommand
    }

    class MySqlConnection {
        <<Concrete Product>>
        +open()
    }

    class MySqlCommand {
        <<Concrete Product>>
        +run(DbConnection conn, String sql)
    }

    class PostgresFactory {
        <<Concrete Factory>>
        +createConnection() DbConnection
        +createCommand() DbCommand
    }

    class PostgresConnection {
        <<Concrete Product>>
        +open()
    }

    class PostgresCommand {
        <<Concrete Product>>
        +run(DbConnection conn, String sql)
    }

    OrderRepository ..> DatabaseFactory : memakai
    OrderRepository ..> DbConnection : memakai
    OrderRepository ..> DbCommand : memakai

    DatabaseFactory <|.. MySqlFactory
    DatabaseFactory <|.. PostgresFactory
    DbConnection <|.. MySqlConnection
    DbConnection <|.. PostgresConnection
    DbCommand <|.. MySqlCommand
    DbCommand <|.. PostgresCommand

    MySqlFactory ..> MySqlConnection : membuat
    MySqlFactory ..> MySqlCommand : membuat
    PostgresFactory ..> PostgresConnection : membuat
    PostgresFactory ..> PostgresCommand : membuat

    style OrderRepository ${neutralStyle}
    style DatabaseFactory ${neutralStyle}
    style DbConnection ${neutralStyle}
    style DbCommand ${neutralStyle}
    style MySqlFactory ${mysqlStyle}
    style MySqlConnection ${mysqlStyle}
    style MySqlCommand ${mysqlStyle}
    style PostgresFactory ${postgresStyle}
    style PostgresConnection ${postgresStyle}
    style PostgresCommand ${postgresStyle}`
    },
    roles: [
      {
        name: 'OrderRepository',
        badge: 'Client',
        variant: 'neutral',
        description:
          'Menerima DatabaseFactory lewat constructor (komposisi) dan menjalankan alur simpan(). Tidak pernah menyebut class konkret.',
      },
      {
        name: 'DatabaseFactory',
        badge: 'Abstract Factory',
        variant: 'neutral',
        description:
          'Kontrak dengan satu factory method untuk tiap jenis produk: createConnection() dan createCommand().',
      },
      {
        name: 'DbConnection & DbCommand',
        badge: 'Abstract Product',
        variant: 'neutral',
        description:
          'Kontrak produk yang dipakai Client. run() pada DbCommand menerima DbConnection sehingga produk satu keluarga saling terkait.',
      },
      {
        name: 'MySqlFactory & Keluarga MySQL',
        badge: 'Keluarga MySQL',
        variant: 'creator',
        description:
          'MySqlFactory selalu mengembalikan pasangan MySqlConnection dan MySqlCommand sehingga tidak mungkin tertukar dengan PostgreSQL.',
      },
      {
        name: 'PostgresFactory & Keluarga PostgreSQL',
        badge: 'Keluarga PostgreSQL',
        variant: 'product',
        description:
          'PostgresFactory selalu mengembalikan pasangan PostgresConnection dan PostgresCommand.',
      },
    ],
  },

  builder: {
    pills: [
      { label: 'Biru = Director & Builder', variant: 'creator' },
      { label: 'Hijau = Product', variant: 'product' },
    ],
    caption: 'Gambar 1. Struktur Kode 2. Proses perakitan yang sama dari Director dapat menghasilkan Car maupun Manual.',
    legend: [
      'belah ketupat = menyimpan referensi Builder',
      'garis putus + segitiga kosong = implements',
      'garis putus + panah = menghasilkan',
    ],
    buildChart: (isLight) => {
      const neutralStyle = isLight
        ? 'fill:#f8fafc,stroke:#64748b,stroke-width:2px,color:#0f172a'
        : 'fill:#111a2b,stroke:#64748b,stroke-width:2px,color:#f8fafc'
      const builderStyle = isLight
        ? 'fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#1e293b'
        : 'fill:#13233f,stroke:#3b82f6,stroke-width:2px,color:#f8fafc'
      const productStyle = isLight
        ? 'fill:#ecfdf5,stroke:#059669,stroke-width:2px,color:#1e293b'
        : 'fill:#0e2922,stroke:#10b981,stroke-width:2px,color:#f8fafc'

      return `classDiagram
    direction TB

    class Client {
        <<main>>
    }

    class Director {
        <<Director - opsional>>
        +constructSportsCar(Builder b)
        +constructSUV(Builder b)
    }

    class Builder {
        <<interface>>
        +reset()
        +setType(String type)
        +setSeats(int seats)
        +setEngineVolume(double vol)
        +setTransmission(String tr)
        +setTripComputer(boolean on)
        +setGpsNavigator(boolean on)
    }

    class CarBuilder {
        <<Concrete Builder>>
        +getResult() Car
    }

    class CarManualBuilder {
        <<Concrete Builder>>
        +getResult() Manual
    }

    class Car {
        <<Product 1>>
    }

    class Manual {
        <<Product 2>>
    }

    Client ..> Director : memilih resep
    Client ..> CarBuilder : buat & ambil hasil
    Client ..> CarManualBuilder : buat & ambil hasil
    Director o-- Builder : mengatur urutan
    Builder <|.. CarBuilder
    Builder <|.. CarManualBuilder
    CarBuilder ..> Car : menghasilkan
    CarManualBuilder ..> Manual : menghasilkan

    style Client ${neutralStyle}
    style Director ${builderStyle}
    style Builder ${builderStyle}
    style CarBuilder ${builderStyle}
    style CarManualBuilder ${builderStyle}
    style Car ${productStyle}
    style Manual ${productStyle}`
    },
    roles: [
      {
        name: 'Client (main)',
        badge: 'Client',
        variant: 'neutral',
        description:
          'Membuat Concrete Builder (CarBuilder / CarManualBuilder), menyerahkannya ke Director agar dirakit, lalu mengambil hasil jadi lewat builder.getResult().',
      },
      {
        name: 'Director',
        badge: 'Director (opsional)',
        variant: 'creator',
        description:
          'Menyimpan urutan langkah perakitan standar (constructSportsCar, constructSUV). Bekerja hanya lewat interface Builder tanpa tahu produk akhirnya Car atau Manual.',
      },
      {
        name: 'Builder',
        badge: 'Builder (interface)',
        variant: 'creator',
        description:
          'Mendeklarasikan langkah-langkah konstruksi bertahap (reset, setType, setSeats, setEngineVolume, setTransmission, setTripComputer, setGpsNavigator).',
      },
      {
        name: 'CarBuilder & CarManualBuilder',
        badge: 'Concrete Builder',
        variant: 'creator',
        description:
          'Mengisi setiap langkah perakitan dan menyediakan getResult() masing-masing untuk mengembalikan Car atau Manual.',
      },
      {
        name: 'Car & Manual',
        badge: 'Product',
        variant: 'product',
        description:
          'Dua representasi berbeda dari resep konstruksi yang sama. Keduanya tidak wajib memiliki superclass yang sama.',
      },
    ],
  },

  prototype: {
    pills: [
      { label: 'Biru = Prototype', variant: 'creator' },
      { label: 'Hijau = Concrete Prototype', variant: 'product' },
    ],
    caption: 'Gambar 1. Struktur Kode 2. Setiap subclass menyalin dirinya sendiri lewat copy constructor di dalam clone().',
    legend: [
      'garis tegas + segitiga kosong = extends',
      'garis putus + panah = memanggil clone()',
    ],
    buildChart: (isLight) => {
      const neutralStyle = isLight
        ? 'fill:#f8fafc,stroke:#64748b,stroke-width:2px,color:#0f172a'
        : 'fill:#111a2b,stroke:#64748b,stroke-width:2px,color:#f8fafc'
      const protoStyle = isLight
        ? 'fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#1e293b'
        : 'fill:#13233f,stroke:#3b82f6,stroke-width:2px,color:#f8fafc'
      const concreteStyle = isLight
        ? 'fill:#ecfdf5,stroke:#059669,stroke-width:2px,color:#1e293b'
        : 'fill:#0e2922,stroke:#10b981,stroke-width:2px,color:#f8fafc'

      return `classDiagram
    direction TB

    class CanvasDuplicator {
        <<Client>>
        +duplikatSemua(List~Shape~ daftar) List~Shape~
    }

    class Shape {
        <<Prototype - abstract>>
        +int x
        +int y
        +String color
        +Shape(Shape target)
        +clone()* Shape
    }

    class Circle {
        <<Concrete Prototype>>
        +int radius
        +Circle(Circle target)
        +clone() Shape
    }

    class Rectangle {
        <<Concrete Prototype>>
        +int width
        +int height
        +Rectangle(Rectangle target)
        +clone() Shape
    }

    CanvasDuplicator ..> Shape : memanggil clone()
    Shape <|-- Circle
    Shape <|-- Rectangle

    style CanvasDuplicator ${neutralStyle}
    style Shape ${protoStyle}
    style Circle ${concreteStyle}
    style Rectangle ${concreteStyle}`
    },
    roles: [
      {
        name: 'CanvasDuplicator',
        badge: 'Client',
        variant: 'neutral',
        description:
          'Menggandakan sekumpulan Shape cukup dengan memanggil s.clone() tanpa perlu instanceof atau mengetahui apakah objek itu Circle atau Rectangle.',
      },
      {
        name: 'Shape',
        badge: 'Prototype (abstract)',
        variant: 'creator',
        description:
          'Mendeklarasikan kontrak clone() sekaligus menyediakan copy constructor Shape(Shape target) untuk menyalin x, y, dan color.',
      },
      {
        name: 'Circle & Rectangle',
        badge: 'Concrete Prototype',
        variant: 'product',
        description:
          'Meng-override clone() untuk mengembalikan salinan dirinya via copy constructor (new Circle(this) / new Rectangle(this)) yang memanggil super(target).',
      },
    ],
  },
}
