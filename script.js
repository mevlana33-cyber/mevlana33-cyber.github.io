// Demirsoy Hukuk ve Danışmanlık - JavaScript İşlemleri

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobil Menü Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // 1b. Uzmanlık Alanları Açılır Menü (Mobil / Dokunmatik)
    document.querySelectorAll('.nav-dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            const parent = toggle.closest('.nav-dropdown');
            if (window.innerWidth <= 768 || toggle.getAttribute('href') === '#') {
                e.preventDefault();
                parent.classList.toggle('open');
            }
        });
    });

    // 2. Yumuşak Kaydırma (Smooth Scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href.length <= 1) return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Mobil menüyü kapat
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburger.querySelector('i').classList.replace('fa-times', 'fa-bars');
                }
            }
        });
    });

    // 3. KVKK Aydınlatma Metni Modalı
    const kvkkModal = document.getElementById('kvkkModal');
    const openKvkkModal = document.getElementById('openKvkkModal');
    const closeKvkkModal = document.getElementById('closeKvkkModal');
    const acceptKvkkModal = document.getElementById('acceptKvkkModal');
    const kvkkConsent = document.getElementById('kvkkConsent');

    if (kvkkModal && openKvkkModal) {
        const closeModal = () => kvkkModal.classList.remove('open');

        openKvkkModal.addEventListener('click', (e) => {
            e.preventDefault();
            kvkkModal.classList.add('open');
        });

        if (closeKvkkModal) {
            closeKvkkModal.addEventListener('click', closeModal);
        }

        if (acceptKvkkModal) {
            acceptKvkkModal.addEventListener('click', () => {
                if (kvkkConsent) kvkkConsent.checked = true;
                closeModal();
            });
        }

        kvkkModal.addEventListener('click', (e) => {
            if (e.target === kvkkModal) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && kvkkModal.classList.contains('open')) {
                closeModal();
            }
        });
    }

    // 4. İletişim Formu Doğrulama ve E-Posta Gönderimi
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const phoneInput = document.getElementById('phone');
            const phone = phoneInput ? phoneInput.value.trim() : '';
            const email = document.getElementById('email').value.trim();
            const subjectInput = document.getElementById('subject');
            const subject = subjectInput ? subjectInput.value : 'Genel Danışmanlık';
            const message = document.getElementById('message').value.trim();
            const feedback = document.getElementById('formFeedback');
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            if (!name || !email || !message) {
                if (feedback) {
                    feedback.className = 'form-feedback error';
                    feedback.textContent = 'Lütfen ad soyad, e-posta ve mesaj alanlarını eksiksiz doldurunuz.';
                } else {
                    alert('Lütfen tüm zorunlu alanları doldurunuz.');
                }
                return;
            }

            if (kvkkConsent && !kvkkConsent.checked) {
                if (feedback) {
                    feedback.className = 'form-feedback error';
                    feedback.textContent = 'Lütfen mesaj göndermeden önce KVKK Aydınlatma Metni onay kutucuğunu işaretleyiniz.';
                } else {
                    alert('Lütfen KVKK Aydınlatma Metni onay kutucuğunu işaretleyiniz.');
                }
                kvkkConsent.focus();
                return;
            }

            const recipientEmail = 'av.tugcegafuroglu@gmail.com';
            const mailtoSubject = encodeURIComponent(`Demirsoy Hukuk - ${subject} (${name})`);
            const mailtoBody = encodeURIComponent(
                `Ad Soyad: ${name}\nTelefon: ${phone || '-'}\nE-Posta: ${email}\nKonu: ${subject}\n\nMesaj:\n${message}`
            );
            const mailtoHref = `mailto:${recipientEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

            if (window.location.protocol === 'file:') {
                if (feedback) {
                    feedback.className = 'form-feedback error';
                    feedback.innerHTML = '';
                    feedback.appendChild(
                        document.createTextNode('Otomatik e-posta gönderimi web sunucusu (http/https) üzerinden çalışır. Yerel önizlemede mesajınızı e-posta uygulamanızla göndermek için ')
                    );
                    const link = document.createElement('a');
                    link.href = mailtoHref;
                    link.textContent = 'buraya tıklayın';
                    feedback.appendChild(link);
                    feedback.appendChild(document.createTextNode('.'));
                }
                return;
            }

            const originalBtnText = submitBtn ? submitBtn.textContent : '';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Gönderiliyor...';
            }
            if (feedback) {
                feedback.className = 'form-feedback';
                feedback.textContent = '';
            }

            try {
                const formData = new FormData(contactForm);
                const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        Accept: 'application/json'
                    }
                });

                const data = await response.json();

                if (response.ok && (data.success === 'true' || data.success === true)) {
                    if (feedback) {
                        feedback.className = 'form-feedback success';
                        feedback.textContent = 'Mesajınız başarıyla av.tugcegafuroglu@gmail.com adresine iletilmiştir. En kısa sürede tarafınıza dönüş yapılacaktır.';
                    } else {
                        alert('Mesajınız başarıyla iletilmiştir. En kısa sürede tarafınıza dönüş yapılacaktır.');
                    }
                    contactForm.reset();
                } else {
                    throw new Error(data.message || 'Form gönderimi başarısız oldu.');
                }
            } catch (err) {
                if (feedback) {
                    feedback.className = 'form-feedback error';
                    feedback.innerHTML = '';
                    feedback.appendChild(
                        document.createTextNode('Mesaj otomatik olarak gönderilemedi. Doğrudan e-posta uygulamanız üzerinden göndermek için ')
                    );
                    const link = document.createElement('a');
                    link.href = mailtoHref;
                    link.textContent = `${recipientEmail} adresine tıklayın`;
                    feedback.appendChild(link);
                    feedback.appendChild(document.createTextNode('.'));
                } else {
                    alert('Mesaj gönderilirken bir hata oluştu. Lütfen av.tugcegafuroglu@gmail.com adresine e-posta gönderiniz.');
                }
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            }
        });
    }

    // 4. Navbar Renk Değişimi (Scroll)
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
        } else {
            header.style.padding = '0';
        }
    });
});
