const f = document.getElementById('calc');
const d = document.getElementById('desglose');

function u() {
    const n = +f.querySelector('#np').value;
    const inputs = [...f.querySelectorAll('.ex input:checked')];
    const x = inputs.map(i => i.value);
    const basePrice = 25;
    const base = n * basePrice;
    let p = base;

    const rows = [
        `<div>${n} · Picnic Sunset (${basePrice}€/p) = ${base}€</div>`
    ];

    inputs.forEach(i => {
        const price = +i.dataset.price;
        const perSession = i.dataset.unit === 'session';
        const quantity = perSession ? 1 : n;
        const unit = perSession ? 'session' : 'person';
        const sub = quantity * price;

        p += sub;

        rows.push(
            `<div>${quantity} · Extra ${i.value} (${price}€/${unit}) = ${sub}€</div>`
        );
    });

    d.innerHTML = rows.join('');
    f.querySelector('#tot').textContent = p + '€';
    f.persons.value = n;
    f.extras.value = x.join(', ') || '-';
    f.price.value = p;
}

f.addEventListener('change', u);
u();

document.querySelectorAll('.photo-carousel').forEach(carousel => {
    const stage = carousel.querySelector('.photo-stage');
    const indicatorContainer = carousel.querySelector('.photo-indicators');
    const isSpanish = document.documentElement.lang === 'es';
    const checks = Array.from({ length: 12 }, (_, index) => new Promise(resolve => {
        const image = new Image();
        const number = index + 1;

        image.onload = () => {
            image.className = 'photo-slide';
            image.alt = isSpanish ? `Foto de la sesión ${number}` : `Photo session image ${number}`;
            resolve(image);
        };
        image.onerror = () => resolve(null);
        image.src = `img/photo${number}.png`;
    }));

    Promise.all(checks).then(results => {
        const slides = results.filter(Boolean);

        if (slides.length === 0) {
            const fallback = document.createElement('img');
            fallback.src = 'img/photo.png';
            fallback.alt = isSpanish ? 'Sesión de fotos al atardecer' : 'Sunset photo session';
            fallback.className = 'photo-slide';
            slides.push(fallback);
        }

        stage.replaceChildren(...slides);

        const indicators = slides.map((_, index) => {
            const indicator = document.createElement('button');
            indicator.type = 'button';
            indicator.setAttribute('aria-label', isSpanish ? `Mostrar foto ${index + 1}` : `Show photo ${index + 1}`);
            indicator.addEventListener('click', () => showSlide(index));
            indicatorContainer.append(indicator);
            return indicator;
        });
        let activeIndex = 0;

        function showSlide(index) {
            activeIndex = (index + slides.length) % slides.length;
            slides.forEach((slide, slideIndex) => {
                const isActive = slideIndex === activeIndex;
                slide.hidden = !isActive;
                slide.classList.toggle('is-active', isActive);
            });
            indicators.forEach((indicator, indicatorIndex) => {
                if (indicatorIndex === activeIndex) {
                    indicator.setAttribute('aria-current', 'true');
                } else {
                    indicator.removeAttribute('aria-current');
                }
            });
        }

        carousel.querySelector('[data-carousel-prev]').addEventListener('click', () => showSlide(activeIndex - 1));
        carousel.querySelector('[data-carousel-next]').addEventListener('click', () => showSlide(activeIndex + 1));
        showSlide(0);
    });
});