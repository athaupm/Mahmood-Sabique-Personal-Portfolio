document.addEventListener('DOMContentLoaded', () => {
    // Hamburger Menu functionality
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Timeline Animation functionality
    const timeline = document.querySelector('.timeline');
    const timelineItems = document.querySelectorAll('.timeline-item');

    if (timeline && timelineItems.length > 0) {
        // Observe the main timeline container for the line 'sprouting'
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    timeline.classList.add('sprouting');
                } else {
                    timeline.classList.remove('sprouting');
                }
            });
        }, { threshold: 0.1 }); // Trigger a bit earlier for the line
        timelineObserver.observe(timeline);

        // Observe each individual item for popping in
        const itemObserverOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2 // Trigger when 20% of an item is visible
        };

        const itemObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Small delay to ensure line has started sprouting
                    setTimeout(() => {
                        entry.target.classList.add('sprouted');
                    }, 200);
                } else {
                    entry.target.classList.remove('sprouted');
                }
            });
        }, itemObserverOptions);

        timelineItems.forEach(item => {
            itemObserver.observe(item);
        });
    }

    // Shared State for Gallery Slider and Language Switcher
    let currentLang = localStorage.getItem('portfolio-lang') || 'en';
    let currentSlide = 0;
    let moveToSlide = () => {};

    // Gallery Slider Functionality
    const track = document.querySelector('.gallery-track');
    const items = Array.from(track ? track.children : []);
    const nextButton = document.querySelector('.next-btn');
    const prevButton = document.querySelector('.prev-btn');

    if (track && items.length > 0) {
        moveToSlide = (index) => {
            let visibleItemsCount = 3;
            if (window.innerWidth <= 768) visibleItemsCount = 2;
            if (window.innerWidth <= 480) visibleItemsCount = 1;

            const maxIndex = items.length - visibleItemsCount;

            if (index < 0) {
                index = maxIndex;
            } else if (index > maxIndex) {
                index = 0;
            }

            currentSlide = index;
            const itemWidth = items[0].getBoundingClientRect().width;
            const gap = 15;
            const amountToMove = (itemWidth + gap) * currentSlide;
            const direction = currentLang === 'ar' ? '' : '-';
            track.style.transform = `translateX(${direction}${amountToMove}px)`;
        };

        if (nextButton && prevButton) {
            nextButton.addEventListener('click', () => {
                moveToSlide(currentSlide + 1);
            });

            prevButton.addEventListener('click', () => {
                moveToSlide(currentSlide - 1);
            });
        }

        // Auto sliding every 5 seconds
        setInterval(() => {
            moveToSlide(currentSlide + 1);
        }, 5000);

        // Recalculate on window resize
        window.addEventListener('resize', () => {
            moveToSlide(currentSlide);
        });
    }

    // Language Switcher & Translations
    const langBtn = document.querySelector('.lang-switch-btn');
    const staticTrans = [
        { sel: ".logo-text", val: ["Mahmood Sabique.", "محمود سابق."] },
        { sel: "nav ul.nav-links li:nth-child(1) a", val: ["Home", "الرئيسية"] },
        { sel: "nav ul.nav-links li:nth-child(2) a", val: ["About", "من أنا"] },
        { sel: "nav ul.nav-links li:nth-child(3) a", val: ["Skills", "المهارات"] },
        { sel: "nav ul.nav-links li:nth-child(4) a", val: ["Education", "التعليم"] },
        { sel: "nav ul.nav-links li:nth-child(5) a", val: ["Gallery", "معرض الصور"] },
        { sel: "nav ul.nav-links li:nth-child(6) a", val: ["Contact", "اتصل بي"] },
        { sel: ".hero-content h1", val: ["Salam, I'm <span class=\"highlight\">a Quranic Studies Graduate</span>", "سلام، معكم <span class=\"highlight\">الخريج في الدراسات القرآنية</span>"] },
        { sel: ".hero-content p", val: ["pursuing a Master's in Quranic Exegesis & Hadith.<br>Dedicated to nurturing character and spiritual growth through modern, ethics-based instruction.", "باحث في مرحلة الماجستير في تفسير القرآن وعلومه والحديث الشريف، يسعى لبناء الشخصية والارتقاء الروحي من خلال أساليب تعليمية حديثة وقائمة على الأخلاق."] },
        { sel: ".hero-content .cta-buttons a.btn-primary", val: ["Get in Touch", "تواصل معي"] },
        { sel: ".hero-content .cta-buttons a.btn-secondary", val: ["My CV", "سيرتي الذاتية"] },
        { sel: "#about .section-title", val: ["About Me", "نبذة عني"] },
        { sel: "#about .about-text p:nth-of-type(1)", val: ["I am a postgraduate researcher in Quranic Exegesis and Hadith, an educator, and a creative professional dedicated to the study, contextual application, and instruction of the Holy Quran and Prophetic traditions. Building on a Bachelor’s degree in Exegesis & Quranic Sciences, my work centers on textual analysis, linguistic inimitability (I’jaz), Hadith Sciences, Islamic storytelling, Creed (Aqidah), and Fiqh—fostering intellectual clarity, engagement, character building, and spiritual growth in today’s world.", "أنا باحث في مرحلة الدراسات العليا في التفسير وعلوم الحديث، ومعلم، ومحترف إبداعي مكرس لدراسة القرآن الكريم والسنّة النبوية وتطبيقهما السياقي وتعليمهما. بناءً على درجة البكالوريوس في التفسير وعلوم القرآن، يركز عملي على التحليل النصي، والإعجاز اللغوي، وعلوم الحديث، والقصص الإسلامي، والعقيدة، والفقه—تعزيزاً للوضوح الفكري، والتفاعل، وبناء الشخصية، والنمو الروحي في عالم اليوم."] },
        { sel: "#about .about-text p:nth-of-type(2)", val: ["Bilingual in Arabic and English, My background is a blend of academic discipline in Islamic scholarship and a wide-ranging creative skillset:", "ثنائي اللغة باللغتين العربية والإنجليزية، وتجمع خلفيتي بين الانضباط الأكاديمي في العلوم الإسلامية ومجموعة مهارات إبداعية واسعة النطاق:"] },
        { sel: "#about .about-text ul li:nth-child(1)", val: ["<strong>Spiritual & Traditional Arts:</strong> Proficient in melodious Quranic recitation with proper Tajweed rules, alongside a deep passion for classical Islamic arts—including Arabic calligraphy, hand-carving, and traditional ornamentation.", "<strong>الفنون الروحية والتقليدية:</strong> متقن لتلاوة القرآن الكريم العذبة بأحكام التجويد الصحيحة، بجانب شغف عميق بالفنون الإسلامية الكلاسيكية—بما في ذلك الخط العربي، والنحت اليدوي، والزخرفة التقليدية."] },
        { sel: "#about .about-text ul li:nth-child(2)", val: ["<strong>Media & Technology:</strong> I leverage modern tools for photography, videography, and editing, alongside a technical focus on IT solutions and AI prompting.", "<strong>الإعلام والتكنولوجيا:</strong> أستفيد من الأدوات الحديثة للتصوير الفوتوغرافي والفيديو والتحرير، إلى جانب التركيز التقني على حلول تكنولوجيا المعلومات وهندسة الأوامر للذكاء الاصطناعي."] },
        { sel: "#about .about-text p:nth-of-type(3)", val: ["Whether I am teaching, engaging with research papers or digital media, mastering a new skill, my goal is always to communicate with clarity and precision. I believe in continuous growth—balancing a deep respect for classical heritage with an active, professional presence in the digital age.", "سواء كنت أقوم بالتدريس، أو أتعامل مع الأوراق البحثية أو الوسائط الرقمية، أو أتقن مهارة جديدة، فإن هدفي دائماً هو التواصل بوضوح ودقة. أؤمن بالنمو المستمر—موازناً بين الاحترام العميق للتراث الكلاسيكي والحضور المهني الفعال في العصر الرقمي."] },
        { sel: "#skills .section-title", val: ["My Skills", "مهاراتي"] },
        { sel: "#timeline .section-title", val: ["Education Timeline", "الجدول الزمني للتعليم"] },
        { sel: "#certifications .section-title", val: ["Certifications & Seminars", "الشهادات والندوات"] },
        { sel: "#gallery .section-title", val: ["Gallery", "معرض الصور"] },
        { sel: "#contact .section-title", val: ["Contact Us", "اتصل بنا"] },
        { sel: "#contact .contact-info .info-item:nth-child(3) p", val: ["Sharjah, United Arab Emirates", "الشارقة، الإمارات العربية المتحدة"] },
        { sel: ".contact-form input[type='text']", val: ["placeholder::Your Name", "placeholder::الاسم"] },
        { sel: ".contact-form input[type='email']", val: ["placeholder::Your Email", "placeholder::البريد الإلكتروني"] },
        { sel: ".contact-form textarea", val: ["placeholder::Your Message", "placeholder::الرسالة"] },
        { sel: ".contact-form button[type='submit']", val: ["Send Message", "إرسال الرسالة"] },
        { sel: ".modal-title", val: ["Thank You!", "شكراً لك!"] },
        { sel: ".modal-message", val: ["Your message has been sent successfully. I will get back to you soon.", "تم إرسال رسالتك بنجاح. سأتواصل معك قريباً."] },
        { sel: ".modal-close-btn", val: ["Okay", "حسنًا"] }
    ];

    const skillTrans = [
        { h3: ["Quranic Sciences", "علوم القرآن"], p: ["Well-established knowledge in Exegesis (Tafseer) and Major Islamic topics.", "معرفة راسخة بالتفسير والمواضيع الإسلامية الرئيسية."] },
        { h3: ["Teaching & Education", "التدريس والتعليم"], p: ["Skilled in student mentorship, classroom engagement, designing modern, ethics-based curricula.", "ماهر في توجيه الطلاب، والتفاعل الصفّي، وتصميم مناهج دراسية حديثة قائمة على الأخلاق."] },
        { h3: ["Public Relations", "العلاقات العامة"], p: ["Communication strategies and Social engagement.", "استراتيجيات الاتصال والتفاعل الاجتماعي."] },
        { h3: ["Leadership", "القيادة"], p: ["Team coordination and Project leadership.", "التنسيق بين الفرق وقيادة المشاريع."] },
        { h3: ["Media Production", "الإنتاج الإعلامي"], p: ["Photography, Videography, Video Editing.", "التصوير الفوتوغرافي، تصوير الفيديو، ومونتاج الفيديو."] },
        { h3: ["Calligraphy & Design", "الخط والتصميم"], p: ["Arabic Calligraphy, Islamic Art and basic graphic design.", "الخط العربي، الفن الإسلامي، والتصميم الجرافيكي الأساسي."] },
        { h3: ["AI Proficiency", "الكفاءة في الذكاء الاصطناعي"], p: ["Utilizing AI tools for research and Content creation.", "استخدام أدوات الذكاء الاصطناعي للبحث وإنشاء المحتوى."] },
        { h3: ["Social Media Managing", "إدارة وسائل التواصل الاجتماعي"], p: ["Content creation and Account management.", "إنشاء المحتوى وإدارة الحسابات."] }
    ];

    const timelineTrans = [
        {
            h3: ["Master's in Quranic Exegesis & Hadith", "ماجستير في التفسير وعلوم الحديث"],
            date: ["Present", "الحالي"],
            p: ["Al Qasimia University, Sharjah", "الجامعة القاسمية، الشارقة"]
        },
        {
            h3: ["Bachelor's Degree in Exegesis & Holy Quran Sciences", "بكالوريوس في التفسير وعلوم القرآن الكريم"],
            date: ["December 2025", "ديسمبر 2025"],
            p: ["Al Qasimia University, Sharjah", "الجامعة القاسمية، الشارقة"]
        },
        {
            h3: ["Diploma in Public Relations", "دبلوم في العلاقات العامة"],
            date: ["January 2025", "يناير 2025"],
            p: ["Center for Continuing Education & Development (CCED), Al Qasimia University", "مركز التعليم المستمر والتطوير (CCED)، الجامعة القاسمية"]
        },
        {
            h3: ["Arabic for Non Native Speakers", "اللغة العربية للناطقين بغيرها"],
            date: ["December 2021", "ديسمبر 2021"],
            p: ["Language Center at Al Qasimia University", "مركز اللغات بالجامعة القاسمية"]
        },
        {
            h3: ["Diploma in Arabic Language", "دبلوم في اللغة العربية"],
            date: ["August 2020", "أغسطس 2020"],
            p: ["National Council for Promotion of Urdu Language (NCPUL), Ministry of Education - India", "المجلس الوطني لتعزيز اللغة الأردية (NCPUL)، وزارة التعليم - الهند"]
        }
    ];

    const certTrans = [
        {
            h3: ["Strategies for Reading Skills Conference", "مؤتمر استراتيجيات مهارات القراءة"],
            date: ["January 2025", "يناير 2025"],
            desc: ["“Teaching Arabic for Non‑Native Speakers: Curriculum Design and Pedagogical Specificities”", "تدريس اللغة العربية للناطقين بغيرها: تصميم المناهج والخصوصيات التربوية"],
            inst: ["Al Qasimia University", "الجامعة القاسمية"]
        },
        {
            h3: ["Qur’anic Manuscripts: Methods of Restoration & Preservation", "المخطوطات القرآنية: طرق الترميم والحفظ"],
            date: ["August 2024", "أغسطس 2024"],
            desc: ["Summer Training Program", "برنامج التدريب الصيفي"],
            inst: ["Holy Quran Academy - Sharjah", "مجمع القرآن الكريم بالشارقة"]
        },
        {
            h3: ["Ijazah for the kitab “Aqidat al-Awam”", "إجازة في كتاب \"عقيدة العوام\""],
            date: ["21 May 2024", "21 مايو 2024"],
            desc: ["(The Poem in Creed of the Commoners)", "(منظومة في عقيدة العوام)"],
            inst: ["Dr. Hisham Al Kamly - Egypt", "د. هشام الكامل - مصر"]
        },
        {
            h3: ["Content Creation Using AI", "صناعة المحتوى باستخدام الذكاء الاصطناعي"],
            date: ["November 2024", "نوفمبر 2024"],
            desc: ["International Conference in “Content Creation Between Institutional Media and Social Media”", "المؤتمر الدولي \"صناعة المحتوى بين الإعلام المؤسسي ووسائل التواصل الاجتماعي\""],
            inst: ["Al Qasimia University", "الجامعة القاسمية"]
        },
        {
            h3: ["Carving and Islamic Ornamentation", "النقش والزخرفة الإسلامية"],
            date: ["April, May 2025", "أبريل، مايو 2025"],
            desc: ["Training Workshop", "ورشة عمل تدريبية"],
            inst: ["Center for Continuing Education & Development, Al Qasimia University", "مركز التعليم المستمر والتطوير، الجامعة القاسمية"]
        },
        {
            h3: ["The Traditional Emirati Crafts for Men", "الحرف الإماراتية التقليدية للرجال"],
            date: ["16 January 2025", "16 يناير 2025"],
            desc: ["Training Workshop", "ورشة عمل تدريبية"],
            inst: ["Sharjah Institute for Heritage - UNESCO", "معهد الشارقة للتراث - اليونسكو"]
        },
        {
            h3: ["Screenwriting for Short Films", "كتابة السيناريو للأفلام القصيرة"],
            date: ["January 2025", "يناير 2025"],
            desc: ["Training Course", "دورة تدريبية"],
            inst: ["College of Mass Communication, Al Qasimia University", "كلية الاتصال، الجامعة القاسمية"]
        },
        {
            h3: ["10th International Scout Gathering", "اللقاء الكشفي الدولي العاشر"],
            date: ["17 February 2025", "17 فبراير 2025"],
            desc: ["Under the patronage of H.H. Sheikh Dr. Sultan bin Muhammad Al Qasimi, Member of the Supreme Council and Ruler of Sharjah", "تحت رعاية صاحب السمو الشيخ الدكتور سلطان بن محمد القاسمي، عضو المجلس الأعلى حاكم الشارقة"],
            inst: ["Emirates Scout Association & Sharjah Scout Mission", "جمعية كشافة الإمارات ومفوضية كشافة الشارقة"]
        }
    ];

    const setLanguage = (lang) => {
        currentLang = lang;
        localStorage.setItem('portfolio-lang', lang);
        const idx = lang === 'ar' ? 1 : 0;

        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.title = lang === 'ar' ? 'محمود سابق - الملف الشخصي' : 'Personal Portfolio';
        
        if (lang === 'ar') {
            document.body.classList.add('rtl-mode');
            if (langBtn) langBtn.textContent = 'EN';
        } else {
            document.body.classList.remove('rtl-mode');
            if (langBtn) langBtn.textContent = 'ع';
        }

        // Translate static selectors
        staticTrans.forEach(item => {
            const el = document.querySelector(item.sel);
            if (el) {
                const text = item.val[idx];
                if (text.startsWith("placeholder::")) {
                    el.setAttribute('placeholder', text.replace("placeholder::", ""));
                } else {
                    el.innerHTML = text;
                }
            }
        });

        // Translate skill cards
        const skillCards = document.querySelectorAll('.skills-grid .skill-card');
        skillCards.forEach((card, i) => {
            if (skillTrans[i]) {
                const h3 = card.querySelector('h3');
                const p = card.querySelector('p');
                if (h3) h3.innerHTML = skillTrans[i].h3[idx];
                if (p) p.innerHTML = skillTrans[i].p[idx];
            }
        });

        // Translate timeline items
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, i) => {
            if (timelineTrans[i]) {
                const h3 = item.querySelector('h3');
                const date = item.querySelector('.date');
                const p = item.querySelector('p');
                if (h3) h3.innerHTML = timelineTrans[i].h3[idx];
                if (date) date.innerHTML = timelineTrans[i].date[idx];
                if (p) p.innerHTML = timelineTrans[i].p[idx];
            }
        });

        // Translate certification items
        const certItems = document.querySelectorAll('.cert-item');
        certItems.forEach((item, i) => {
            if (certTrans[i]) {
                const h3 = item.querySelector('h3');
                const date = item.querySelector('.date');
                const desc = item.querySelector('p:not(.cert-institution)');
                const inst = item.querySelector('.cert-institution');
                if (h3) h3.innerHTML = certTrans[i].h3[idx];
                if (date) date.innerHTML = certTrans[i].date[idx];
                if (desc) desc.innerHTML = certTrans[i].desc[idx];
                if (inst) inst.innerHTML = certTrans[i].inst[idx];
            }
        });

        // Reposition gallery slider if initialized
        if (typeof moveToSlide === 'function') {
            moveToSlide(currentSlide);
        }
    };

    // Contact Form Submission (AJAX submission to Google Forms)
    const contactForm = document.querySelector('.contact-form');
    const modal = document.getElementById('contact-modal');

    if (contactForm) {
        // Create status message element
        const statusMsg = document.createElement('div');
        statusMsg.className = 'form-status';
        contactForm.appendChild(statusMsg);

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            // Disable button and show sending state
            submitBtn.disabled = true;
            submitBtn.innerHTML = currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
            statusMsg.className = 'form-status';
            statusMsg.style.display = 'none';

            const formData = new FormData(contactForm);
            const urlEncodedData = new URLSearchParams(formData);

            // Fetch submission to Google Forms
            fetch(contactForm.action, {
                method: 'POST',
                body: urlEncodedData,
                mode: 'no-cors'
            })
            .then(() => {
                // Open confirmation modal
                if (modal) {
                    modal.classList.add('active');
                }
                statusMsg.textContent = currentLang === 'ar' ? 'تم إرسال الرسالة بنجاح!' : 'Message sent successfully!';
                statusMsg.className = 'form-status success';
                contactForm.reset();
            })
            .catch((error) => {
                console.error('Error submitting form:', error);
                statusMsg.textContent = currentLang === 'ar' ? 'فشل إرسال الرسالة. يرجى المحاولة مرة أخرى.' : 'Failed to send message. Please try again.';
                statusMsg.className = 'form-status error';
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            });
        });
    }

    // Modal Close Logic
    if (modal) {
        const closeBtn = modal.querySelector('.modal-close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
            });
        }
        // Also close when clicking outside the modal content
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const newLang = currentLang === 'en' ? 'ar' : 'en';
            setLanguage(newLang);
        });
        // Initial setup
        setLanguage(currentLang);
    }
});
