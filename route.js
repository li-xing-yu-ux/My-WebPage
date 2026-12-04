(() => {
    const routes = window.NIGHT_ROUTES;
    const requested = new URLSearchParams(window.location.search).get('type');
    const type = Object.hasOwn(routes, requested) ? requested : 'photo';
    const route = routes[type];
    document.body.dataset.route = type;
    document.title = `ODYSSEY | ${route.label}`;
    document.querySelector('#route-category').textContent = `${route.label} / ${route.chinese}`;
    document.querySelector('#route-title').textContent = route.title;
    document.querySelector('#route-intro').textContent = route.intro;
    document.querySelector('#route-translation').textContent = route.translation;
    const { stops } = route;
    const firstStop = stops[0];
    const lastStop = stops.at(-1);
    document.querySelector('#route-timing').textContent = `${firstStop.time} — ${lastStop.time} · ${stops.length} STOPS`;
    document.querySelectorAll('.route-back').forEach(link => {
        link.href = `index.html?type=${type}#interests`;
    });
    document.querySelectorAll('.route-tabs a').forEach(link => {
        if (new URL(link.href).searchParams.get('type') === type) {
            link.setAttribute('aria-current', 'page');
        }
    });
    const template = document.querySelector('#route-stop-template');
    const list = document.querySelector('#route-stops');
    for (const stop of stops) {
        const item = template.content.cloneNode(true);
        const time = item.querySelector('time');
        time.dateTime = stop.time;
        time.textContent = stop.time;
        item.querySelector('h2').textContent = stop.place;
        item.querySelector('.route-place').textContent = stop.chinese;
        item.querySelector('.route-task').textContent = stop.task;
        item.querySelector('.route-task-translation').textContent = stop.translation;
        list.append(item);
    }
})();
