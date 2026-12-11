const f = document.getElementById('calc');
const d = document.getElementById('desglose');

function u() {
    const n = +f.querySelector('#np').value;
    const inputs = [...f.querySelectorAll('.ex input:checked')];
    const x = inputs.map(i => i.value);
    const basePrice = 30;
    const base = n * basePrice;
    let p = base;

    const rows = [
        `<div>${n} · Picnic Sunset (${basePrice}€/p) = ${base}€</div>`
    ];

    inputs.forEach(i => {
        const price = +i.dataset.price;
        const sub = n * price;

        p += sub;

        rows.push(
            `<div>${n} · Extra ${i.value} (${price}€/p) = ${sub}€</div>`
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