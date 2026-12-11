const f = document.getElementById('calc');
const d = document.getElementById('desglose');

function u() {
    const n = +f.querySelector('#np').value;
    const x = [...f.querySelectorAll('.ex input:checked')].map(i => i.value);
    const base = n * 35;
    let p = base;

    const rows = [
        `<div>${n} · Picnic Sunset (35€/p) = ${base}€</div>`
    ];

    x.forEach(ex => {
        const sub = n * 10;
        p += sub;
        rows.push(`<div>${n} · Extra ${ex} (10€/p) = ${sub}€</div>`);
    });

    d.innerHTML = rows.join('');
    f.querySelector('#tot').textContent = p + '€';
    f.persons.value = n;
    f.extras.value = x.join(', ') || '-';
    f.price.value = p;
}

f.addEventListener('change', u);
u();