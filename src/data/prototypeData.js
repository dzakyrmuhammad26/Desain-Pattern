const kode3TriangleClass = `class Triangle extends Shape {
    public int base;
    public int height;

    public Triangle() {
    }

    public Triangle(Triangle target) {
        super(target);
        if (target != null) {
            this.base = target.base;
            this.height = target.height;
        }
    }

    @Override
    public Shape clone() {
        return new Triangle(this);
    }
}`

export const prototypeDoc = {
  id: 'prototype',
  category: 'Creational Pattern • Studi Kasus Java',
  title: 'Prototype',
  subtitle:
    'Modul belajar mandiri. Studi kasus duplikasi bentuk grafis (Shape, Circle, Rectangle) dan Prototype Registry dalam bahasa Java.',
  sections: [
    {
      id: 'prt-sebelum-mulai',
      navLabel: 'Sebelum Mulai',
      title: 'Sebelum Mulai',
      blocks: [
        {
          type: 'text',
          text: `Modul ini membahas **Prototype** (sering disebut juga **Clone**). Kamu perlu memahami \`abstract class\`, \`inheritance\` beserta \`super(...)\`, \`@Override\`, serta perbedaan antara **menyalin referensi variabel (\`=\`)** dengan **membuat objek salinan baru**.`,
        },
        {
          type: 'text',
          text: `Urutan pembahasan tetap mengikuti alur sebab-akibat: kita mulai dari cara menyalin objek dari luar class, melihat masalah yang timbul (ketergantungan class konkret & keterbatasan field \`private\`), lalu menerapkan Prototype agar objek mampu menggandakan dirinya sendiri. **Baca berurutan dan jangan melompat.**`,
        },
        {
          type: 'callout',
          calloutType: 'perhatian',
          title: 'PERHATIAN',
          text: `Simpan dua program utama (**Kode 1** dan **Kode 2**) di **folder yang berbeda**. Keduanya memakai nama class yang sama (\`Shape\`, \`Circle\`, \`Rectangle\`, \`CanvasDuplicator\`). Jika digabung dalam satu folder, file hasil kompilasi \`.class\` akan saling menimpa.`,
        },
        {
          type: 'text',
          text: `Sebaiknya ketik ulang kodenya sendiri, jangan copy-paste, supaya kamu memperhatikan cara *copy constructor* memanggil \`super(target)\` secara berantai.`,
        },
      ],
    },
    {
      id: 'prt-pengertian-struktur',
      navLabel: '1. Pengertian, Struktur & Kapan Digunakan',
      title: '1. Pengertian, Struktur, dan Kapan Digunakan',
      subsections: [
        { id: 'prt-definisi-awal', title: 'Definisi' },
        { id: 'prt-struktur-umum', title: 'Gambar Struktur Umum' },
        { id: 'prt-kapan-digunakan', title: 'Kapan Digunakan' },
      ],
      blocks: [
        {
          type: 'heading',
          id: 'prt-definisi-awal',
          text: 'Definisi',
        },
        {
          type: 'callout',
          calloutType: 'definisi',
          title: 'DEFINISI',
          text: `**Prototype** (dikenal juga sebagai **Clone**) adalah pola desain kreasi objek (*creational design pattern*) yang memungkinkan penyalinan objek yang sudah ada tanpa membuat kode bergantung pada class konkret dari objek tersebut.`,
        },
        {
          type: 'text',
          text: `Inti polanya adalah mendelegasikan proses duplikasi ke objek itu sendiri melalui method \`clone()\`, sehingga seluruh atribut (termasuk yang \`private\`) dapat disalin secara utuh tanpa \`instanceof\` dari kode luar.`,
        },
        {
          type: 'heading',
          id: 'prt-struktur-umum',
          text: 'Gambar Struktur Umum',
        },
        {
          type: 'text',
          text: `Berikut peta hubungan antar-peran pada pola Prototype secara umum sebelum masuk ke studi kasus:`,
        },
        {
          type: 'uml',
          diagram: 'prototype-generic',
        },
        {
          type: 'heading',
          id: 'prt-kapan-digunakan',
          text: 'Kapan Digunakan',
        },
        {
          type: 'text',
          text: `- Ketika kode pemakai harus menggandakan objek yang hanya dikenal lewat \`interface\` atau \`superclass\` (tanpa bergantung pada class konkretnya).\n- Ketika pembuatan objek dari nol terlalu rumit atau memakan banyak sumber daya (*resources*), sehingga lebih praktis menyalin objek prakonfigurasi (*Prototype Registry*).\n- Ketika objek memiliki field \`private\` yang tidak boleh dibuka ke luar hanya demi proses penyalinan.`,
        },
      ],
    },
    {
      id: 'prt-latar-belakang',
      navLabel: '2. Latar Belakang Masalah',
      title: '2. Latar Belakang Masalah',
      blocks: [
        {
          type: 'text',
          text: `Bayangkan kamu membangun aplikasi editor grafis sederhana (mirip papan gambar atau Canva). Di kanvas ada daftar berbagai objek bentuk (**\`List<Shape>\`**) berupa **\`Circle\`** dan **\`Rectangle\`** yang sudah diatur koordinat (\`x\`, \`y\`), warna (\`color\`), serta ukurannya.`,
        },
        {
          type: 'text',
          text: `Pengguna lalu memilih beberapa objek dan menekan tombol **Duplicate**. Tugas \`CanvasDuplicator\` adalah menggandakan seluruh objek di dalam \`List<Shape>\` menjadi objek baru yang terpisah di memori, tetapi nilainya identik.`,
        },
        {
          type: 'text',
          text: `Pada pendekatan awal tanpa pattern (**Kode 1**), \`CanvasDuplicator\` hanya menerima \`List<Shape>\`. Karena tidak punya cara umum untuk menggandakan \`Shape\`, ia memakai \`instanceof\`, melakukan *casting* ke class aslinya, lalu membuat objek baru dan menyalin satu per satu field-nya.`,
        },
        {
          type: 'code',
          label: 'Kode 1',
          title: 'TanpaPrototypeApp.java',
          code: `import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

abstract class Shape {
    public int x;
    public int y;
    public String color;

    @Override
    public boolean equals(Object obj) {
        if (!(obj instanceof Shape)) return false;
        Shape other = (Shape) obj;
        return other.x == x && other.y == y && Objects.equals(other.color, color);
    }
}

class Circle extends Shape {
    public int radius;

    @Override
    public boolean equals(Object obj) {
        if (!(obj instanceof Circle) || !super.equals(obj)) return false;
        Circle other = (Circle) obj;
        return other.radius == radius;
    }
}

class Rectangle extends Shape {
    public int width;
    public int height;

    @Override
    public boolean equals(Object obj) {
        if (!(obj instanceof Rectangle) || !super.equals(obj)) return false;
        Rectangle other = (Rectangle) obj;
        return other.width == width && other.height == height;
    }
}

// Duplikasi manual di luar class objek
class CanvasDuplicator {
    public List<Shape> duplikatSemua(List<Shape> daftar) {
        List<Shape> salinan = new ArrayList<>();

        for (Shape s : daftar) {
            if (s instanceof Circle) {
                Circle asli = (Circle) s;
                Circle tiruan = new Circle();
                tiruan.x = asli.x;
                tiruan.y = asli.y;
                tiruan.color = asli.color;
                tiruan.radius = asli.radius;
                salinan.add(tiruan);
            } else if (s instanceof Rectangle) {
                Rectangle asli = (Rectangle) s;
                Rectangle tiruan = new Rectangle();
                tiruan.x = asli.x;
                tiruan.y = asli.y;
                tiruan.color = asli.color;
                tiruan.width = asli.width;
                tiruan.height = asli.height;
                salinan.add(tiruan);
            } else {
                throw new IllegalArgumentException("Bentuk tidak dikenal: " + s.getClass().getSimpleName());
            }
        }
        return salinan;
    }
}

public class TanpaPrototypeApp {
    public static void main(String[] args) {
        List<Shape> shapes = new ArrayList<>();

        Circle circle = new Circle();
        circle.x = 10;
        circle.y = 20;
        circle.radius = 15;
        circle.color = "red";
        shapes.add(circle);

        Rectangle rectangle = new Rectangle();
        rectangle.x = 5;
        rectangle.y = 8;
        rectangle.width = 10;
        rectangle.height = 20;
        rectangle.color = "blue";
        shapes.add(rectangle);

        CanvasDuplicator duplicator = new CanvasDuplicator();
        List<Shape> shapesCopy = duplicator.duplikatSemua(shapes);

        for (int i = 0; i < shapes.size(); i++) {
            boolean bedaObjek = shapes.get(i) != shapesCopy.get(i);
            boolean isiIdentik = shapes.get(i).equals(shapesCopy.get(i));
            System.out.println("Index " + i + " | Objek berbeda: " + bedaObjek + " | Isi identik: " + isiIdentik);
        }
    }
}`,
        },
        {
          type: 'code',
          variant: 'output',
          label: 'Output',
          code: `Index 0 | Objek berbeda: true | Isi identik: true
Index 1 | Objek berbeda: true | Isi identik: true`,
        },
        {
          type: 'text',
          text: `Programnya berjalan benar. Namun lihat betapa panjangnya blok \`if (s instanceof Circle) ... else if (s instanceof Rectangle)\` di dalam \`duplikatSemua()\`. Di bagian berikutnya kita bahas mengapa cara ini rapuh.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1',
          title: 'CanvasDuplicator.duplikatSemua()',
          yellowLines: [2, 3, 9, 10],
          code: `for (Shape s : daftar) {
    if (s instanceof Circle) {
        Circle asli = (Circle) s;
        Circle tiruan = new Circle();
        tiruan.x = asli.x;
        tiruan.y = asli.y;
        tiruan.color = asli.color;
        tiruan.radius = asli.radius;
        salinan.add(tiruan);
    } else if (s instanceof Rectangle) {
        // menyalin manual lagi untuk Rectangle...
    }
}`,
        },
      ],
    },
    {
      id: 'prt-masalah-kode',
      navLabel: '3. Masalah pada Kode Tersebut',
      title: '3. Masalah pada Kode Tersebut',
      blocks: [
        {
          type: 'text',
          text: `Secara hasil output Kode 1 tampak baik-baik saja. Masalahnya muncul dari arsitektur penyalinan yang dilakukan oleh kode luar. Ada **empat hal** yang bermasalah:`,
        },
        {
          type: 'heading',
          id: 'prt-masalah-konkret',
          text: 'Kode duplikator terikat ke seluruh class konkret',
        },
        {
          type: 'text',
          text: `Meski parameter \`duplikatSemua\` bertipe \`List<Shape>\`, di dalamnya kita tetap menebak-nebak isi aslinya lewat \`instanceof Circle\`, \`instanceof Rectangle\`, lalu memanggil \`new Circle()\` dan \`new Rectangle()\`. Artinya \`CanvasDuplicator\` tidak bisa bekerja hanya dengan abstraksi \`Shape\`.`,
        },
        {
          type: 'heading',
          id: 'prt-masalah-private',
          text: 'Gagal menyalin atribut private (melanggar enkapsulasi)',
        },
        {
          type: 'text',
          text: `Pada Kode 1 semua field terpaksa dibuat \`public\` (\`public int radius\`). Bagaimana jika dalam kode nyata field tersebut dibuat \`private\` demi keamanan data? Kode di luar class seperti \`CanvasDuplicator\` **tidak bisa membaca maupun menyalin field \`private\`** milik objek tersebut!`,
        },
        {
          type: 'code',
          label: 'Ilustrasi',
          title: 'Jika field dibuat private',
          yellowLines: [2, 5],
          code: `class Circle extends Shape {
    private int radius;  // disembunyikan demi enkapsulasi
}
// Di CanvasDuplicator (kode luar):
tiruan.radius = asli.radius;  // ERROR saat kompilasi! radius bersifat private`,
        },
        {
          type: 'heading',
          id: 'prt-masalah-ocp',
          text: 'Setiap bentuk baru memaksa fungsi duplikasi diedit',
        },
        {
          type: 'text',
          text: `Jika aplikasi menambah bentuk baru seperti \`Triangle\` atau \`Polygon\`, kita harus membongkar \`CanvasDuplicator\` untuk menambah cabang \`else if (s instanceof Triangle)\`. Jika ada modul lain (misalnya Undo/Redo atau Clipboard) yang juga menyalin \`Shape\`, semuanya harus diedit. Ini melanggar **Open/Closed Principle**.`,
        },
        {
          type: 'code',
          label: 'Potongan Kode 1 setelah ditambah Triangle',
          title: 'duplikatSemua()',
          greenLines: [3, 4, 5],
          code: `} else if (s instanceof Rectangle) {
    // ...
} else if (s instanceof Triangle) {
    Triangle asli = (Triangle) s;
    // harus menyalin manual semua field Triangle lagi
} else {`,
        },
        {
          type: 'heading',
          id: 'prt-masalah-lupa',
          text: 'Rawan lupa menyalin field atau salah objek',
        },
        {
          type: 'text',
          text: `Ketika \`Shape\` punya banyak properti (misalnya ketebalan garis, rotasi, bayangan, opacity), menyalin properti satu per satu dari kode luar sangat rentan membuat salah satu atribut tertinggal atau tidak sengaja mengisi atribut objek yang salah.`,
        },
        {
          type: 'callout',
          calloutType: 'intinya',
          title: 'INTINYA',
          text: `Keempat masalah itu bersumber dari satu hal yang sama: **proses penyalinan ditaruh di kode luar**, padahal **hanya objek itu sendiri yang paling mengenal seluruh isi (termasuk field \`private\`) milik dirinya**.`,
        },
      ],
    },
    {
      id: 'prt-alasan-pattern',
      navLabel: '4. Alasan Prototype Digunakan',
      title: '4. Alasan Prototype Digunakan',
      blocks: [
        {
          type: 'text',
          text: `Lihat analogi **pembelahan sel** di alam: satu sel menggandakan dirinya menjadi dua sel yang identik tanpa membutuhkan "pabrik sel luar" untuk merakit inti selnya dari nol. Di dunia OOP Java, gagasan yang sama diterapkan lewat mekanisme **cloning**.`,
        },
        {
          type: 'text',
          text: `Arah perbaikannya menjadi jelas:`,
        },
        {
          type: 'text',
          text: `1. Delegasikan tanggung jawab penyalinan ke objek itu sendiri dengan menambahkan method \`clone()\` pada abstraksi induk (\`Shape\` atau interface \`Prototype\`).\n2. Di setiap class, sediakan **copy constructor** (misal \`Circle(Circle target)\`) yang memanggil \`super(target)\` untuk menyalin atribut milik induk, lalu menyalin atribut spesifik milik dirinya sendiri—termasuk atribut yang \`private\`!\n3. Client cukup memanggil \`s.clone()\` lewat tipe induk \`Shape\`, tanpa pernah menyebut \`instanceof\` maupun \`new Circle(...)\`.`,
        },
        {
          type: 'code',
          label: 'Gambaran hasilnya',
          title: 'Shape dan Circle',
          yellowLines: [6, 13],
          code: `abstract class Shape {
    public Shape(Shape target) {
        if (target != null) { this.x = target.x; this.y = target.y; this.color = target.color; }
    }

    public abstract Shape clone();
}

class Circle extends Shape {
    private int radius;
    public Circle(Circle target) { super(target); if (target != null) this.radius = target.radius; }

    @Override public Shape clone() { return new Circle(this); }
}`,
        },
        {
          type: 'callout',
          calloutType: 'definisi',
          title: 'DEFINISI',
          text: `**Prototype** adalah pola desain kreasi objek (*creational design pattern*) yang memungkinkan kamu menyalin objek yang sudah ada tanpa membuat kodemu bergantung pada class konkret dari objek tersebut.`,
        },
        {
          type: 'text',
          text: `Selain implementasi dasar via \`clone()\`, pola ini juga sering dipadukan dengan **Prototype Registry**: sebuah peta (\`Map<String, Prototype>\`) yang menyimpan objek-objek yang sudah dikonfigurasi siap pakai (seperti template karakter game, atau preset tombol UI). Ketika butuh objek baru dengan konfigurasi itu, client cukup meminta \`registry.get("preset").clone()\`.`,
        },
      ],
    },
    {
      id: 'prt-implementasi',
      navLabel: '5. Implementasi Prototype',
      title: '5. Implementasi Prototype',
      blocks: [
        {
          type: 'text',
          text: `Studi kasusnya sama dengan **Kode 1** dan hasil outputnya identik. Perhatikan method \`duplikatSemua()\` di \`CanvasDuplicator\` kini menyusut menjadi beberapa baris bersih tanpa \`instanceof\` sama sekali.`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'DenganPrototypeApp.java',
          code: `import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

// Prototype: mendeklarasikan kontrak clone() dan copy constructor
abstract class Shape {
    public int x;
    public int y;
    public String color;

    public Shape() {
    }

    // Copy constructor: menyalin field milik Shape
    public Shape(Shape target) {
        if (target != null) {
            this.x = target.x;
            this.y = target.y;
            this.color = target.color;
        }
    }

    public abstract Shape clone();

    @Override
    public boolean equals(Object obj) {
        if (!(obj instanceof Shape)) return false;
        Shape other = (Shape) obj;
        return other.x == x && other.y == y && Objects.equals(other.color, color);
    }
}

// Concrete Prototype 1
class Circle extends Shape {
    public int radius;

    public Circle() {
    }

    public Circle(Circle target) {
        super(target);
        if (target != null) {
            this.radius = target.radius;
        }
    }

    @Override
    public Shape clone() {
        return new Circle(this);
    }

    @Override
    public boolean equals(Object obj) {
        if (!(obj instanceof Circle) || !super.equals(obj)) return false;
        Circle other = (Circle) obj;
        return other.radius == radius;
    }
}

// Concrete Prototype 2
class Rectangle extends Shape {
    public int width;
    public int height;

    public Rectangle() {
    }

    public Rectangle(Rectangle target) {
        super(target);
        if (target != null) {
            this.width = target.width;
            this.height = target.height;
        }
    }

    @Override
    public Shape clone() {
        return new Rectangle(this);
    }

    @Override
    public boolean equals(Object obj) {
        if (!(obj instanceof Rectangle) || !super.equals(obj)) return false;
        Rectangle other = (Rectangle) obj;
        return other.width == width && other.height == height;
    }
}

// Client: menggandakan tanpa mengenal Circle atau Rectangle
class CanvasDuplicator {
    public List<Shape> duplikatSemua(List<Shape> daftar) {
        List<Shape> salinan = new ArrayList<>();
        for (Shape s : daftar) {
            salinan.add(s.clone());
        }
        return salinan;
    }
}

public class DenganPrototypeApp {
    public static void main(String[] args) {
        List<Shape> shapes = new ArrayList<>();

        Circle circle = new Circle();
        circle.x = 10;
        circle.y = 20;
        circle.radius = 15;
        circle.color = "red";
        shapes.add(circle);

        Rectangle rectangle = new Rectangle();
        rectangle.x = 5;
        rectangle.y = 8;
        rectangle.width = 10;
        rectangle.height = 20;
        rectangle.color = "blue";
        shapes.add(rectangle);

        CanvasDuplicator duplicator = new CanvasDuplicator();
        List<Shape> shapesCopy = duplicator.duplikatSemua(shapes);

        for (int i = 0; i < shapes.size(); i++) {
            boolean bedaObjek = shapes.get(i) != shapesCopy.get(i);
            boolean isiIdentik = shapes.get(i).equals(shapesCopy.get(i));
            System.out.println("Index " + i + " | Objek berbeda: " + bedaObjek + " | Isi identik: " + isiIdentik);
        }
    }
}`,
        },
        {
          type: 'code',
          variant: 'output',
          label: 'Output',
          code: `Index 0 | Objek berbeda: true | Isi identik: true
Index 1 | Objek berbeda: true | Isi identik: true`,
        },
      ],
    },
    {
      id: 'prt-penjelasan-kode',
      navLabel: '6. Penjelasan Kode',
      title: '6. Penjelasan Kode',
      subsections: [
        { id: 'prt-sub-peran', title: '6.1 Pembagian peran' },
        { id: 'prt-sub-berjalan', title: '6.2 Yang terjadi saat program berjalan' },
        { id: 'prt-sub-perbedaan', title: '6.3 Perbedaannya dengan versi tanpa Prototype' },
        { id: 'prt-sub-harga', title: '6.4 Harga yang dibayar dan batasannya' },
      ],
      blocks: [
        {
          type: 'heading',
          id: 'prt-sub-peran',
          text: '6.1 Pembagian peran',
        },
        {
          type: 'text',
          text: `Prototype memiliki struktur yang paling ringkas di antara Creational Pattern, hanya terdiri dari **tiga peran** utama:`,
        },
        {
          type: 'uml',
          diagram: 'prototype',
        },
        {
          type: 'text',
          text: `1. **Prototype (\`abstract class Shape\` atau interface \`Prototype\`)**: Mendeklarasikan method \`clone()\` agar setiap turunannya bisa digandakan secara polimorfik. Pada contoh ini \`Shape\` sekaligus menyimpan copy constructor \`Shape(Shape target)\` untuk menyalin \`x\`, \`y\`, dan \`color\`.\n2. **Concrete Prototype (\`Circle\` dan \`Rectangle\`)**: Mengimplementasikan \`clone()\` dengan mengembalikan \`new Circle(this)\` atau \`new Rectangle(this)\`. Copy constructor di dalamnya wajib memanggil \`super(target)\` agar field milik parent ikut tersalin.\n3. **Client (\`CanvasDuplicator\`)**: Memanggil \`s.clone()\` langsung pada objek bertipe \`Shape\`.`,
        },
        {
          type: 'heading',
          id: 'prt-sub-berjalan',
          text: '6.2 Yang terjadi saat program berjalan',
        },
        {
          type: 'text',
          text: `Ikuti apa yang terjadi ketika \`duplikatSemua\` memproses elemen pertama (\`Circle\`) di dalam \`List<Shape>\`.`,
        },
        {
          type: 'trace',
          steps: [
            {
              stepLabel: 'Langkah 1',
              codeTitle: 'CanvasDuplicator.duplikatSemua()',
              description: `Loop hanya melihat variabel \`s\` bertipe \`Shape\`, lalu memanggil \`s.clone()\`.`,
              yellowLines: [3],
              code: `List<Shape> salinan = new ArrayList<>();
for (Shape s : daftar) {
    salinan.add(s.clone());
}`,
            },
            {
              stepLabel: 'Langkah 2',
              codeTitle: 'Circle.clone()',
              description: `Karena objek aktual pada index 0 adalah \`Circle\`, Java menjalankan \`Circle.clone()\`, yang memanggil copy constructor \`new Circle(this)\`.`,
              yellowLines: [3],
              code: `@Override
public Shape clone() {
    return new Circle(this);
}`,
            },
            {
              stepLabel: 'Langkah 3',
              codeTitle: 'Circle(Circle target)',
              description: `Copy constructor \`Circle\` terlebih dahulu memanggil \`super(target)\` supaya atribut warisan dari \`Shape\` disalin, lalu menyalin \`radius\`.`,
              yellowLines: [2, 4],
              code: `public Circle(Circle target) {
    super(target);
    if (target != null) {
        this.radius = target.radius;
    }
}`,
            },
            {
              stepLabel: 'Langkah 4',
              codeTitle: 'main — membandingkan referensi vs nilai',
              description: `\`shapes.get(0) != shapesCopy.get(0)\` bernilai \`true\` (dua objek berbeda di memori), sedangkan \`.equals()\` bernilai \`true\` (seluruh nilainya identik).`,
              yellowLines: [1, 2],
              code: `boolean bedaObjek = shapes.get(i) != shapesCopy.get(i);
boolean isiIdentik = shapes.get(i).equals(shapesCopy.get(i));`,
            },
          ],
          summaryText: `Mengubah \`circle.color\` pada objek asli sesudah \`duplikatSemua()\` tidak akan mengubah warna pada \`shapesCopy\`, karena keduanya adalah objek yang terpisah.`,
        },
        {
          type: 'heading',
          id: 'prt-sub-perbedaan',
          text: '6.3 Perbedaannya dengan versi tanpa Prototype',
        },
        {
          type: 'code',
          label: 'Kode 1',
          title: 'duplikatSemua() sebelum',
          yellowLines: [2, 7],
          code: `for (Shape s : daftar) {
    if (s instanceof Circle) {
        Circle asli = (Circle) s;
        Circle tiruan = new Circle();
        // salin semua field secara manual...
        salinan.add(tiruan);
    } else if (s instanceof Rectangle) { ... }
}`,
        },
        {
          type: 'code',
          label: 'Kode 2',
          title: 'duplikatSemua() sesudah',
          yellowLines: [2],
          code: `for (Shape s : daftar) {
    salinan.add(s.clone());
}`,
        },
        {
          type: 'text',
          text: `Perbedaan kuncinya:\n- **Tidak ada \`instanceof\` & tidak ada casting**: Client tidak terikat ke class konkret.\n- **Field \`private\` aman disalin**: Copy constructor di dalam \`Circle\` tetap bebas mengakses \`target.radius\` walau \`radius\` bersifat \`private\`.\n- **Tambah class baru tanpa edit client**: Tambah \`Triangle\` cukup buat class \`Triangle\` dengan \`clone()\`, \`CanvasDuplicator\` tetap 0 perubahan.`,
        },
        {
          type: 'heading',
          id: 'prt-sub-harga',
          text: '6.4 Harga yang dibayar dan batasannya',
        },
        {
          type: 'text',
          text: `Setiap class turunan **wajib** meng-override \`clone()\` dan menulis *copy constructor* dengan benar. Kalau programmer menambah field baru di \`Rectangle\` lalu lupa menyalinnya di \`Rectangle(Rectangle target)\`, maka hasil klonnya akan kehilangan nilai field baru tersebut.`,
        },
        {
          type: 'text',
          text: `Selain itu, waspadai perbedaan **Shallow Copy vs Deep Copy**. Jika class memiliki field berupa objek lain (misalnya \`List<Point>\` atau \`Engine\`), sekadar menulis \`this.points = target.points\` (*shallow copy*) membuat objek asli dan hasil klon berbagi \`List\` yang sama—mengubah titik di klon ikut mengubah yang asli. Untuk menghindari itu, kita perlu menyalin objek di dalamnya juga (*deep copy*, misal \`new ArrayList<>(target.points)\`).`,
        },
        {
          type: 'callout',
          calloutType: 'sering-tertukar',
          title: 'SERING TERTUKAR',
          text: `**1. \`Shape b = a;\` bukan kloning!** Baris itu hanya membuat dua variabel menunjuk ke **satu objek yang sama** di memori (\`a == b\` bernilai \`true\`). Prototype menghasilkan objek **baru** (\`a != b\`) dengan isi yang sama.\n**2. Prototype vs Factory Method**: Factory Method membuat objek baru dari nol melalui subclass creator; Prototype menggandakan **objek yang sudah ada** beserta konfigurasi/state yang sudah terisi.`,
        },
      ],
    },
    {
      id: 'prt-latihan',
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
              id: 'prt-lat-1',
              label: 'Latihan 1',
              difficulty: 'Modifikasi Kode 1',
              text: `Tambahkan bentuk baru **\`Triangle\`** (punya atribut \`base\` dan \`height\`) pada \`TanpaPrototypeApp.java\` (**Kode 1**). Class mana di luar \`Triangle\` dan \`main\` yang terpaksa harus kamu bongkar/edit?`,
            },
            {
              id: 'prt-lat-2',
              label: 'Latihan 2',
              difficulty: 'Modifikasi Kode 2 (Tanpa Edit Client)',
              text: `Tambahkan \`Triangle\` yang sama pada \`DenganPrototypeApp.java\` (**Kode 2**) dengan syarat: **tidak boleh mengubah** \`Shape\`, \`Circle\`, \`Rectangle\`, maupun \`CanvasDuplicator\`. Pastikan \`duplikatSemua()\` langsung bisa menggandakan \`Triangle\`.`,
            },
            {
              id: 'prt-lat-3',
              label: 'Latihan 3',
              difficulty: 'Eksperimen Enkapsulasi (Private Field)',
              text: `Ubah field \`public int radius;\` di \`Circle\` menjadi \`private int radius;\` (dan tambahkan setter/constructor untuk mengisinya). Bandingkan apa yang terjadi pada \`TanpaPrototypeApp.java\` (Kode 1) vs \`DenganPrototypeApp.java\` (Kode 2) saat dikompilasi.`,
            },
            {
              id: 'prt-lat-4',
              label: 'Latihan 4',
              difficulty: 'Pemetaan Peran Prototype Registry',
              text: `Sebuah editor UI menyimpan tombol prakonfigurasi (\`tombolSimpan\`, \`tombolBatal\`) di sebuah registry. Nama yang tersedia: \`UiComponent\`, \`ButtonComponent\`, \`ComponentRegistry\`, \`clone()\`, dan \`LayoutEditor\`. Tentukan peran masing-masing dalam pola Prototype.`,
            },
            {
              id: 'prt-lat-5',
              label: 'Latihan 5 (tantangan)',
              difficulty: 'Prototype Registry dari Nol',
              text: `Buat dari nol program **\`DokumenApp.java\`** memakai pola Prototype + Prototype Registry:\n- **Prototype**: abstract class \`Dokumen\` dengan \`private String judul\`, \`private String penerima\`, copy constructor \`Dokumen(Dokumen target)\`, \`abstract Dokumen clone()\`, serta \`abstract String tampilkan()\`.\n- **Concrete Prototype**: \`SuratResmi\` (tambah \`kopSurat\`) dan \`Invoice\` (tambah \`long total\`).\n- **Registry**: class \`TemplateRegistry\` yang menyimpan \`Map<String, Dokumen>\`, punya \`daftar(kunci, contoh)\` dan \`ambilSalinan(kunci)\` (mengembalikan \`asli.clone()\`).\n- Di \`main\`: daftarkan template \`"surat"\` dan \`"invoice"\`, ambil dua salinan \`"surat"\` untuk \`"Andi"\` dan \`"Budi"\`, serta satu salinan \`"invoice"\` untuk \`"Siti"\`, lalu cetak semuanya.`,
            },
          ],
        },
      ],
    },
    {
      id: 'prt-kunci-jawaban',
      navLabel: 'Kunci Jawaban',
      title: 'Kunci Jawaban',
      blocks: [
        {
          type: 'text',
          text: `Kunci jawaban disembunyikan secara default agar kamu mencoba terlebih dahulu.`,
        },
        {
          type: 'answers',
          items: [
            {
              id: 'prt-kunci-1',
              title: 'Kunci Latihan 1',
              hint: 'CanvasDuplicator harus diedit pada Kode 1',
              blocks: [
                {
                  type: 'text',
                  text: `Kita harus mengedit **\`CanvasDuplicator.duplikatSemua()\`** untuk menambah cabang \`else if (s instanceof Triangle)\`:`,
                },
                {
                  type: 'code',
                  label: 'CanvasDuplicator',
                  title: 'duplikatSemua() diedit',
                  greenLines: [2, 3, 4, 5, 6, 7, 8, 9],
                  code: `} else if (s instanceof Rectangle) {
    // ...
} else if (s instanceof Triangle) {
    Triangle asli = (Triangle) s;
    Triangle tiruan = new Triangle();
    tiruan.x = asli.x;
    tiruan.y = asli.y;
    tiruan.color = asli.color;
    tiruan.base = asli.base;
    tiruan.height = asli.height;
    salinan.add(tiruan);
} else {`,
                },
              ],
            },
            {
              id: 'prt-kunci-2',
              title: 'Kunci Latihan 2',
              hint: 'Cukup menambah class Triangle (0 perubahan di CanvasDuplicator)',
              blocks: [
                {
                  type: 'text',
                  text: `**Nol class lama yang diubah** (cukup tambah \`Triangle\` dan masukkan ke \`shapes\` di \`main\`). \`CanvasDuplicator\` tetap menjalankan \`s.clone()\` dan otomatis menghasilkan objek \`Triangle\` baru:`,
                },
                {
                  type: 'code',
                  label: 'Class baru',
                  title: 'Triangle extends Shape',
                  greenLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
                  code: kode3TriangleClass,
                },
              ],
            },
            {
              id: 'prt-kunci-3',
              title: 'Kunci Latihan 3',
              hint: 'Perbedaan kompilasi saat radius diubah menjadi private',
              blocks: [
                {
                  type: 'text',
                  text: `- Pada **Kode 1 (\`TanpaPrototypeApp\`)**: **gagal kompilasi** di baris \`tiruan.radius = asli.radius;\` di dalam \`CanvasDuplicator\`, karena \`CanvasDuplicator\` adalah class luar yang tidak boleh mengakses field \`private\` milik \`Circle\`.\n- Pada **Kode 2 (\`DenganPrototypeApp\`)**: **tetap lolos kompilasi dan berjalan normal**, karena penyalinan \`this.radius = target.radius\` dilakukan di dalam copy constructor \`Circle(Circle target)\` milik \`Circle\` itu sendiri!`,
                },
              ],
            },
            {
              id: 'prt-kunci-4',
              title: 'Kunci Latihan 4',
              hint: 'Pemetaan peran Prototype Registry pada editor UI',
              blocks: [
                {
                  type: 'table',
                  headers: ['Peran', 'Nama pada soal'],
                  rows: [
                    ['Prototype (interface / abstract)', '`UiComponent`'],
                    ['Concrete Prototype', '`ButtonComponent`'],
                    ['Prototype Registry', '`ComponentRegistry`'],
                    ['Method penyalin', '`clone()`'],
                    ['Client', '`LayoutEditor`'],
                  ],
                },
              ],
            },
            {
              id: 'prt-kunci-5',
              title: 'Kunci Latihan 5',
              hint: 'Kode lengkap DokumenApp.java dengan TemplateRegistry',
              blocks: [
                {
                  type: 'code',
                  label: 'Kode 5',
                  title: 'DokumenApp.java',
                  code: `import java.util.HashMap;
import java.util.Map;

// Prototype
abstract class Dokumen {
    private String judul;
    private String penerima;

    public Dokumen(String judul, String penerima) {
        this.judul = judul;
        this.penerima = penerima;
    }

    public Dokumen(Dokumen target) {
        this.judul = target.judul;
        this.penerima = target.penerima;
    }

    public String getJudul() { return judul; }
    public String getPenerima() { return penerima; }
    public void setPenerima(String penerima) { this.penerima = penerima; }

    public abstract Dokumen clone();
    public abstract String tampilkan();
}

// Concrete Prototype 1
class SuratResmi extends Dokumen {
    private final String kopSurat;

    public SuratResmi(String judul, String penerima, String kopSurat) {
        super(judul, penerima);
        this.kopSurat = kopSurat;
    }

    public SuratResmi(SuratResmi target) {
        super(target);
        this.kopSurat = target.kopSurat;
    }

    @Override
    public Dokumen clone() {
        return new SuratResmi(this);
    }

    @Override
    public String tampilkan() {
        return "[" + kopSurat + "] " + getJudul() + " -> Kepada: " + getPenerima();
    }
}

// Concrete Prototype 2
class Invoice extends Dokumen {
    private final long total;

    public Invoice(String judul, String penerima, long total) {
        super(judul, penerima);
        this.total = total;
    }

    public Invoice(Invoice target) {
        super(target);
        this.total = target.total;
    }

    @Override
    public Dokumen clone() {
        return new Invoice(this);
    }

    @Override
    public String tampilkan() {
        return "[INVOICE] " + getJudul() + " -> Pembeli: " + getPenerima() + " | Total: Rp" + total;
    }
}

// Prototype Registry
class TemplateRegistry {
    private final Map<String, Dokumen> templates = new HashMap<>();

    public void daftar(String kunci, Dokumen contoh) {
        templates.put(kunci, contoh);
    }

    public Dokumen ambilSalinan(String kunci) {
        Dokumen asli = templates.get(kunci);
        if (asli == null) {
            throw new IllegalArgumentException("Template tidak ditemukan: " + kunci);
        }
        return asli.clone();
    }
}

public class DokumenApp {
    public static void main(String[] args) {
        TemplateRegistry registry = new TemplateRegistry();
        registry.daftar("surat", new SuratResmi("Undangan Rapat", "(Template)", "Kampus MDP"));
        registry.daftar("invoice", new Invoice("Tagihan Kursus", "(Template)", 500000));

        Dokumen suratAndi = registry.ambilSalinan("surat");
        suratAndi.setPenerima("Andi");

        Dokumen suratBudi = registry.ambilSalinan("surat");
        suratBudi.setPenerima("Budi");

        Dokumen invSiti = registry.ambilSalinan("invoice");
        invSiti.setPenerima("Siti");

        System.out.println(suratAndi.tampilkan());
        System.out.println(suratBudi.tampilkan());
        System.out.println(invSiti.tampilkan());
    }
}`,
                },
                {
                  type: 'code',
                  variant: 'output',
                  label: 'Output',
                  code: `[Kampus MDP] Undangan Rapat -> Kepada: Andi
[Kampus MDP] Undangan Rapat -> Kepada: Budi
[INVOICE] Tagihan Kursus -> Pembeli: Siti | Total: Rp500000`,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'prt-bacaan-lanjutan',
      navLabel: 'Bacaan Lanjutan',
      title: 'Bacaan Lanjutan',
      blocks: [
        {
          type: 'text',
          text: `- Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). *Design Patterns: Elements of Reusable Object-Oriented Software*. Addison-Wesley. Bab *Prototype*.\n- Refactoring.Guru, halaman *"Prototype"*: https://refactoring.guru/design-patterns/prototype\n- Materi Kuliah Universitas MDP — Yohannes, M.Kom., *Builder dan Prototype (Pemrograman SOLID)*. Contoh \`Shape\`, \`Circle\`, \`Rectangle\`, dan \`PrototypeRegistry\` diadaptasi langsung dari materi tersebut.`,
        },
      ],
    },
  ],
}
