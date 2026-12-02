const palette = (isLight) => ({
  neutral: isLight
    ? 'fill:#f8fafc,stroke:#64748b,stroke-width:2px,color:#0f172a'
    : 'fill:#111a2b,stroke:#64748b,stroke-width:2px,color:#f8fafc',
  blue: isLight
    ? 'fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#1e293b'
    : 'fill:#13233f,stroke:#3b82f6,stroke-width:2px,color:#f8fafc',
  green: isLight
    ? 'fill:#ecfdf5,stroke:#059669,stroke-width:2px,color:#1e293b'
    : 'fill:#0e2922,stroke:#10b981,stroke-width:2px,color:#f8fafc',
})

export const UML_DIAGRAMS = {
  // =========================================================================
  // STRUKTUR UMUM (Bagian 1)
  // =========================================================================
  'factory-method-generic': {
    title: 'Struktur Umum Factory Method',
    pills: [
      { label: 'Biru = Creator', variant: 'creator' },
      { label: 'Hijau = Product', variant: 'product' },
    ],
    captionNumber: 'Gambar 1.',
    captionText:
      'Struktur umum pola Factory Method. `ConcreteCreator` mewarisi `Creator` untuk meng-override `factoryMethod()`, sedangkan `ConcreteProduct` mengimplementasikan kontrak `Product`.',
    buildChart: (isLight) => {
      const p = palette(isLight)
      return `classDiagram
    direction TB

    class Creator {
        <<abstract>>
        +factoryMethod()* Product
        +someOperation()
    }

    class ConcreteCreator {
        +factoryMethod() Product
    }

    class Product {
        <<interface>>
        +doStuff()
    }

    class ConcreteProduct {
        +doStuff()
    }

    Creator ..> Product : memakai
    Creator <|-- ConcreteCreator
    Product <|.. ConcreteProduct
    ConcreteCreator ..> ConcreteProduct : membuat

    style Creator ${p.blue}
    style ConcreteCreator ${p.blue}
    style Product ${p.green}
    style ConcreteProduct ${p.green}`
    },
  },

  'abstract-factory-generic': {
    title: 'Struktur Umum Abstract Factory',
    pills: [
      { label: 'Biru = Keluarga 1', variant: 'creator' },
      { label: 'Hijau = Keluarga 2', variant: 'product' },
    ],
    captionNumber: 'Gambar 1.',
    captionText:
      'Struktur umum pola Abstract Factory. `Client` hanya bergantung pada interface abstrak, sedangkan setiap `ConcreteFactory` membuat satu keluarga `ProductA` dan `ProductB` yang berpasangan.',
    buildChart: (isLight) => {
      const p = palette(isLight)
      return `classDiagram
    direction TB

    class Client

    class AbstractFactory {
        <<interface>>
        +createProductA() AbstractProductA
        +createProductB() AbstractProductB
    }

    class AbstractProductA {
        <<interface>>
    }

    class AbstractProductB {
        <<interface>>
    }

    class ConcreteFactory1 {
        +createProductA() AbstractProductA
        +createProductB() AbstractProductB
    }

    class ConcreteProductA1
    class ConcreteProductB1

    class ConcreteFactory2 {
        +createProductA() AbstractProductA
        +createProductB() AbstractProductB
    }

    class ConcreteProductA2
    class ConcreteProductB2

    Client ..> AbstractFactory : memakai
    Client ..> AbstractProductA : memakai
    Client ..> AbstractProductB : memakai

    AbstractFactory <|.. ConcreteFactory1
    AbstractFactory <|.. ConcreteFactory2
    AbstractProductA <|.. ConcreteProductA1
    AbstractProductA <|.. ConcreteProductA2
    AbstractProductB <|.. ConcreteProductB1
    AbstractProductB <|.. ConcreteProductB2

    ConcreteFactory1 ..> ConcreteProductA1 : membuat
    ConcreteFactory1 ..> ConcreteProductB1 : membuat
    ConcreteFactory2 ..> ConcreteProductA2 : membuat
    ConcreteFactory2 ..> ConcreteProductB2 : membuat

    style Client ${p.neutral}
    style AbstractFactory ${p.neutral}
    style AbstractProductA ${p.neutral}
    style AbstractProductB ${p.neutral}
    style ConcreteFactory1 ${p.blue}
    style ConcreteProductA1 ${p.blue}
    style ConcreteProductB1 ${p.blue}
    style ConcreteFactory2 ${p.green}
    style ConcreteProductA2 ${p.green}
    style ConcreteProductB2 ${p.green}`
    },
  },

  'builder-generic': {
    title: 'Struktur Umum Builder',
    pills: [
      { label: 'Biru = Director & Builder', variant: 'creator' },
      { label: 'Hijau = Product', variant: 'product' },
    ],
    captionNumber: 'Gambar 1.',
    captionText:
      'Struktur umum pola Builder. `Director` mengatur urutan langkah perakitan melalui interface `Builder`, lalu setiap `ConcreteBuilder` membangun representasi hasil akhirnya masing-masing (`Product1` atau `Product2`).',
    buildChart: (isLight) => {
      const p = palette(isLight)
      return `classDiagram
    direction TB

    class Client

    class Director {
        -Builder builder
        +changeBuilder(Builder b)
        +make(String type)
    }

    class Builder {
        <<interface>>
        +reset()
        +buildStepA()
        +buildStepB()
        +buildStepZ()
    }

    class ConcreteBuilder1 {
        -Product1 result
        +getResult() Product1
    }

    class ConcreteBuilder2 {
        -Product2 result
        +getResult() Product2
    }

    class Product1
    class Product2

    Client ..> Director
    Client ..> ConcreteBuilder1
    Client ..> ConcreteBuilder2
    Director o-- Builder : mengatur urutan
    Builder <|.. ConcreteBuilder1
    Builder <|.. ConcreteBuilder2
    ConcreteBuilder1 ..> Product1 : menghasilkan
    ConcreteBuilder2 ..> Product2 : menghasilkan

    style Client ${p.neutral}
    style Director ${p.blue}
    style Builder ${p.blue}
    style ConcreteBuilder1 ${p.blue}
    style ConcreteBuilder2 ${p.blue}
    style Product1 ${p.green}
    style Product2 ${p.green}`
    },
  },

  'prototype-generic': {
    title: 'Struktur Umum Prototype',
    pills: [
      { label: 'Biru = Prototype', variant: 'creator' },
      { label: 'Hijau = Concrete Prototype', variant: 'product' },
    ],
    captionNumber: 'Gambar 1.',
    captionText:
      'Struktur umum pola Prototype. `Client` menggandakan objek melalui method `clone()` pada `Prototype`, sementara tiap class turunan menyalin field miliknya menggunakan copy constructor.',
    buildChart: (isLight) => {
      const p = palette(isLight)
      return `classDiagram
    direction TB

    class Client

    class Prototype {
        <<interface>>
        +clone()* Prototype
    }

    class ConcretePrototype {
        -field1
        +ConcretePrototype(ConcretePrototype prototype)
        +clone() Prototype
    }

    class SubclassPrototype {
        -field2
        +SubclassPrototype(SubclassPrototype prototype)
        +clone() Prototype
    }

    Client ..> Prototype : memanggil clone()
    Prototype <|.. ConcretePrototype
    ConcretePrototype <|-- SubclassPrototype

    style Client ${p.neutral}
    style Prototype ${p.blue}
    style ConcretePrototype ${p.green}
    style SubclassPrototype ${p.green}`
    },
  },

  // =========================================================================
  // STRUKTUR STUDI KASUS (Bagian 6.1)
  // =========================================================================
  'factory-method': {
    title: 'Struktur Program DenganFactoryApp.java',
    pills: [
      { label: 'Biru = Creator', variant: 'creator' },
      { label: 'Hijau = Product', variant: 'product' },
    ],
    captionNumber: 'Gambar 2.',
    captionText:
      'Penerapan Factory Method pada layanan notifikasi. `NotificationService` cukup bergantung pada `Notification`, sementara pembuatan objek konkret ditangani oleh `EmailService` dan `SmsService`.',
    buildChart: (isLight) => {
      const p = palette(isLight)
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

    style NotificationService ${p.blue}
    style EmailService ${p.blue}
    style SmsService ${p.blue}
    style Notification ${p.green}
    style EmailNotification ${p.green}
    style SmsNotification ${p.green}`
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
        description: 'Implementasi nyata dari Product untuk masing-masing saluran pengiriman pesan.',
      },
    ],
  },

  'abstract-factory': {
    title: 'Struktur Program DenganAbstractFactoryApp.java',
    pills: [
      { label: 'Biru = Keluarga MySQL', variant: 'creator' },
      { label: 'Hijau = Keluarga PostgreSQL', variant: 'product' },
    ],
    captionNumber: 'Gambar 2.',
    captionText:
      'Penerapan Abstract Factory pada penyimpanan pesanan. `OrderRepository` memakai `DatabaseFactory` tanpa mengenal class konkretnya, sementara `MySqlFactory` (biru) dan `PostgresFactory` (hijau) memastikan koneksi dan perintah berasal dari keluarga yang sama.',
    buildChart: (isLight) => {
      const p = palette(isLight)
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

    style OrderRepository ${p.neutral}
    style DatabaseFactory ${p.neutral}
    style DbConnection ${p.neutral}
    style DbCommand ${p.neutral}
    style MySqlFactory ${p.blue}
    style MySqlConnection ${p.blue}
    style MySqlCommand ${p.blue}
    style PostgresFactory ${p.green}
    style PostgresConnection ${p.green}
    style PostgresCommand ${p.green}`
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
        description: 'PostgresFactory selalu mengembalikan pasangan PostgresConnection dan PostgresCommand.',
      },
    ],
  },

  builder: {
    title: 'Struktur Program DenganBuilderApp.java',
    pills: [
      { label: 'Biru = Director & Builder', variant: 'creator' },
      { label: 'Hijau = Product', variant: 'product' },
    ],
    captionNumber: 'Gambar 2.',
    captionText:
      'Penerapan Builder pada perakitan mobil. `Director` menjalankan urutan langkah konstruksi yang sama pada `CarBuilder` untuk menghasilkan objek `Car` dan pada `CarManualBuilder` untuk menghasilkan `Manual`.',
    buildChart: (isLight) => {
      const p = palette(isLight)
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

    style Client ${p.neutral}
    style Director ${p.blue}
    style Builder ${p.blue}
    style CarBuilder ${p.blue}
    style CarManualBuilder ${p.blue}
    style Car ${p.green}
    style Manual ${p.green}`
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
    title: 'Struktur Program DenganPrototypeApp.java',
    pills: [
      { label: 'Biru = Prototype', variant: 'creator' },
      { label: 'Hijau = Concrete Prototype', variant: 'product' },
    ],
    captionNumber: 'Gambar 2.',
    captionText:
      'Penerapan Prototype pada duplikasi bentuk grafis. `CanvasDuplicator` memanggil `clone()` pada `Shape`, lalu `Circle` dan `Rectangle` menggandakan dirinya masing-masing melalui copy constructor.',
    buildChart: (isLight) => {
      const p = palette(isLight)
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

    style CanvasDuplicator ${p.neutral}
    style Shape ${p.blue}
    style Circle ${p.green}
    style Rectangle ${p.green}`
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
