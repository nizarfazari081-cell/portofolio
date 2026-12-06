document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Data studi kasus ---------- */
  const projects = [
    {
      title: 'Website Badminton Sport Center',
      year: '2025',
      role: 'Front-end & interaksi',
      tech: 'HTML · CSS · JavaScript',
      background:
        'Pemesanan lapangan badminton masih sering dilakukan lewat chat dan catatan manual, sehingga jadwal bentrok sulit dicegah dan data pemesan mudah tercecer.',
      work:
        'Saya menyusun halaman jadwal, form pemesanan, dan simulasi konfirmasi. Data jadwal dikelola di sisi klien dengan JavaScript agar seluruh alur bisa dicoba langsung tanpa backend.',
      result:
        'Prototipe memangkas langkah pemesanan menjadi satu alur: pilih lapangan, tentukan jam, lalu konfirmasi. Struktur ini siap dihubungkan ke database ketika dibutuhkan.'
    },
    {
      title: 'Sistem Informasi Perpustakaan Kampus',
      year: '2025',
      role: 'Front-end & layout',
      tech: 'HTML · CSS · Responsive',
      background:
        'Katalog perpustakaan kampus perlu bisa diakses cepat dari ponsel tanpa harus membuka banyak halaman dan menu yang membingungkan.',
      work:
        'Saya membangun tampilan katalog, halaman detail buku, dan area anggota dengan CSS grid yang fleksibel. Navigasi dibuat konsisten dan informasi penting ditempatkan lebih awal.',
      result:
        'Judul, status ketersediaan, dan tenggat pinjam langsung terlihat saat halaman dibuka. Tampilan tetap terbaca pada layar selebar 360px.'
    },
    {
      title: 'Website Arena Futsal & Mini Soccer',
      year: '2024',
      role: 'Front-end & interaksi',
      tech: 'HTML · CSS · JavaScript',
      background:
        'Pengelolaan jadwal sewa lapangan futsal dan mini soccer masih dilakukan lewat catatan manual, sehingga sering terjadi bentrok jadwal dan informasi harga sewa sulit diakses calon penyewa.',
      work:
        'Saya membangun halaman daftar lapangan, jadwal ketersediaan per jam, dan form booking. Status lapangan diatur dengan JavaScript agar pengguna bisa memilih slot waktu kosong secara langsung.',
      result:
        'Alur sewa menjadi lebih ringkas: pilih lapangan, tentukan jam, lalu konfirmasi. Slot yang sudah terisi otomatis tidak bisa dipilih sehingga risiko bentrok jadwal berkurang.'
    },
    {
      title: 'Evaluasi UI/UX Mentari Unpam',
      year: '2024',
      role: 'Riset & desain antarmuka',
      tech: 'Figma · User Flow · Wireframe',
      background:
        'Mahasiswa kesulitan menemukan data akademik karena menu profil tersebar dan label antarhalaman tidak konsisten.',
      work:
        'Saya memetakan alur navigasi, mencatat keluhan pengguna, lalu membuat wireframe dan prototipe profil mahasiswa yang lebih ringkas di Figma.',
      result:
        'Struktur baru menempatkan informasi penting dalam satu layar dan mengurangi jumlah klik menuju data nilai. Prototipe dipakai sebagai bahan diskusi perbaikan aplikasi.'
    },
    {
      title: 'Web Barbershop & Konsep Aplikasi Kopi',
      year: '2023',
      role: 'UI design & prototyping',
      tech: 'Landing Page · Prototype',
      background:
        'Barbershop membutuhkan halaman yang menampilkan layanan dan harga dengan cepat, sementara aplikasi kopi memerlukan alur pesan yang sederhana.',
      work:
        'Saya merancang landing page barbershop yang berfokus pada layanan, lalu menyusun konsep fitur aplikasi kopi: menu, keranjang, dan status pesanan.',
      result:
        'Dua prototipe ini menjadi latihan merancang antarmuka untuk konteks berbeda tanpa kehilangan konsistensi visual. Keduanya siap dikembangkan menjadi tampilan akhir.'
    }
  ];

  /* ---------- Modal proyek ---------- */
  const projectModal = document.getElementById('projectModal');

  if (projectModal) {
    projectModal.addEventListener('show.bs.modal', (event) => {
      const trigger = event.relatedTarget;
      if (!trigger) return;

      const project = projects[Number(trigger.dataset.project)];
      if (!project) return;

      document.getElementById('projectModalKicker').textContent = `Studi Kasus — ${project.year}`;
      document.getElementById('projectModalTitle').textContent = project.title;
      document.getElementById('projectBackground').textContent = project.background;
      document.getElementById('projectWork').textContent = project.work;
      document.getElementById('projectResult').textContent = project.result;

      const meta = document.getElementById('projectModalMeta');
      meta.replaceChildren();

      [
        ['Peran', project.role],
        ['Teknologi', project.tech],
        ['Tahun', project.year]
      ].forEach(([label, value]) => {
        const item = document.createElement('span');
        const labelEl = document.createElement('small');
        labelEl.textContent = label;
        item.append(labelEl, document.createTextNode(value));
        meta.append(item);
      });
    });
  }

  /* ---------- Navigasi aktif saat scroll ---------- */
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));

  const setActiveNav = () => {
    if (!sections.length || !navLinks.length) return;

    const threshold = window.scrollY + 140;
    let current = sections[0];

    sections.forEach((section) => {
      if (section.offsetTop <= threshold) current = section;
    });

    const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 4;
    if (atBottom) current = sections[sections.length - 1];

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${current.id}`;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  let scrollQueued = false;
  const onScroll = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(() => {
      setActiveNav();
      scrollQueued = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', setActiveNav);
  setActiveNav();

  /* ---------- Tutup menu mobile setelah memilih tautan ---------- */
  const navCollapse = document.getElementById('mainNav');
  if (navCollapse) {
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navCollapse.classList.contains('show') && window.bootstrap) {
          window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
      });
    });
  }

  /* ---------- Kembali ke atas ---------- */
  const backTop = document.getElementById('backTop');
  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Validasi form kontak ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formStatus = document.getElementById('formStatus');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const fields = [
      { input: nameInput, error: document.getElementById('nameError') },
      { input: emailInput, error: document.getElementById('emailError') },
      { input: messageInput, error: document.getElementById('messageError') }
    ];

    const setFieldError = (field, message) => {
      field.error.textContent = message;
      field.input.classList.toggle('is-invalid', Boolean(message));
      field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
    };

    const hideStatus = () => {
      formStatus.classList.remove('show');
      formStatus.textContent = '';
    };

    const validate = () => {
      let valid = true;
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      if (!name) {
        setFieldError(fields[0], 'Nama wajib diisi.');
        valid = false;
      } else if (name.length < 2) {
        setFieldError(fields[0], 'Nama minimal 2 karakter.');
        valid = false;
      } else {
        setFieldError(fields[0], '');
      }

      if (!email) {
        setFieldError(fields[1], 'Email wajib diisi.');
        valid = false;
      } else if (!emailPattern.test(email)) {
        setFieldError(fields[1], 'Format email belum benar.');
        valid = false;
      } else {
        setFieldError(fields[1], '');
      }

      if (!message) {
        setFieldError(fields[2], 'Pesan wajib diisi.');
        valid = false;
      } else if (message.length < 10) {
        setFieldError(fields[2], 'Pesan minimal 10 karakter.');
        valid = false;
      } else {
        setFieldError(fields[2], '');
      }

      return { valid, name };
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      hideStatus();

      const { valid, name } = validate();

      if (!valid) {
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      formStatus.textContent = `Terima kasih, ${name}. Pesan sudah tervalidasi. Form ini belum terhubung ke server, jadi silakan kirim detail yang sama ke nizarfazari081@gmail.com agar saya bisa membalas.`;
      formStatus.classList.add('show');
      form.reset();

      fields.forEach((field) => {
        field.error.textContent = '';
        field.input.classList.remove('is-invalid');
        field.input.setAttribute('aria-invalid', 'false');
      });
    });

    fields.forEach((field) => {
      field.input.addEventListener('input', () => {
        if (field.input.classList.contains('is-invalid')) {
          setFieldError(field, '');
        }
        hideStatus();
      });
    });
  }

  /* ---------- Reveal halus untuk elemen di bawah layar pertama ---------- */
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const candidates = document.querySelectorAll(
      '.section-head, .info-list, .skill-group, .project-card, .contact-form, .portrait'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    candidates.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        element.classList.add('reveal');
        observer.observe(element);
      }
    });
  }
});
