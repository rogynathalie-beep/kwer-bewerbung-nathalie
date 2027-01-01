for (const gallery of document.querySelectorAll('.gallery')) {
    const panels = [...gallery.querySelectorAll('.gallery-panel')];
    let selected = 0;

    function show(index) {
        panels.forEach((panel, position) => {
            const active = position === index;
            panel.classList.toggle('is-active', active);
            panel.querySelector('button').setAttribute('aria-pressed', String(active));
        });
    }

    panels.forEach((panel, index) => {
        const image = panel.querySelector('img');
        const caption = panel.querySelector('figcaption').textContent.trim();
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'gallery-button';
        button.setAttribute('aria-label', caption + ' · Bild ' + (index + 1) + ' von ' + panels.length);

        const label = document.createElement('span');
        label.className = 'gallery-label';
        label.setAttribute('aria-hidden', 'true');
        const number = document.createElement('span');
        number.className = 'gallery-number';
        number.textContent = String(index + 1).padStart(2, '0');
        const name = document.createElement('span');
        name.className = 'gallery-name';
        name.textContent = caption;
        label.append(number, name);

        panel.prepend(button);
        button.append(image, label);
        button.addEventListener('click', () => {
            selected = index;
            show(selected);
        });
    });

    const rail = gallery.querySelector('.gallery-panels');
    rail.addEventListener('pointerover', event => {
        if (event.pointerType !== 'mouse') return;

        const panel = event.target.closest('.gallery-panel');
        if (panel) show(panels.indexOf(panel));
    });
    rail.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse') show(selected);
    });
    rail.addEventListener('keydown', event => {
        const index = panels.indexOf(event.target.closest('.gallery-panel'));
        if (index < 0) return;

        const nextByKey = {
            ArrowLeft: (index - 1 + panels.length) % panels.length,
            ArrowUp: (index - 1 + panels.length) % panels.length,
            ArrowRight: (index + 1) % panels.length,
            ArrowDown: (index + 1) % panels.length,
            Home: 0,
            End: panels.length - 1
        };
        if (!Object.hasOwn(nextByKey, event.key)) return;

        event.preventDefault();
        selected = nextByKey[event.key];
        show(selected);
        panels[selected].querySelector('button').focus();
    });

    show(selected);
    gallery.classList.add('is-interactive');
}
