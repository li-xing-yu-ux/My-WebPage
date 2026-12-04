(() => {
  /* 1. 自动拆分文字，生成逐字母波浪 */
    const caption = document.querySelector(".hero-caption");

    if (caption) {
        const text = caption.textContent.trim().replace(/\s+/g, " ");
        caption.setAttribute("aria-label", text);
        caption.replaceChildren();

        let letterIndex = 0;

        text.split(" ").forEach(function (word, wordIndex) {
        if (wordIndex > 0) {
            caption.append(document.createTextNode(" "));
            letterIndex++;
        }

        // 单词作为整体，避免手机端在单词中间换行
        const wordSpan = document.createElement("span");
        wordSpan.className = "wave-word";
        wordSpan.setAttribute("aria-hidden", "true");

        Array.from(word).forEach(function (letter) {
            const letterSpan = document.createElement("span");
            letterSpan.className = "wave-letter";
            letterSpan.textContent = letter;
            letterSpan.style.setProperty("--i", letterIndex++);

            wordSpan.append(letterSpan);
        });

        caption.append(wordSpan);
        });
    }

  /* 2. 点击图片，打开视频弹窗 */
    const trigger = document.querySelector(".hero-video-trigger");
    const dialog = document.querySelector("#night-video-dialog");
    const video = document.querySelector("#night-video");
    const status = document.querySelector(".video-status");

    if (trigger && dialog && video && status) {
        trigger.addEventListener("click", function () {
        if (dialog.open) return;

        status.hidden = true;
        dialog.showModal();
        document.body.classList.add("video-open");

        // 点击后立即尝试播放，保留用户操作触发的播放机会
        video.play().catch(function () {
            if (!dialog.open) return;

            status.textContent = video.error
            ? "Unable to load the video. Please check the video file."
            : "Press play to start the video.";

            status.hidden = false;
        });
        });

        // 关闭按钮和 Esc 都会触发这里
        dialog.addEventListener("close", function () {
        video.pause();

        if (video.readyState > 0) {
            video.currentTime = 0;
        }

        document.body.classList.remove("video-open");
        trigger.focus({ preventScroll: true });
        });

        // 点击弹窗外的黑色区域关闭
        dialog.addEventListener("click", function (event) {
        if (event.target !== dialog) return;

        const box = dialog.getBoundingClientRect();
        const outside =
            event.clientX < box.left ||
            event.clientX > box.right ||
            event.clientY < box.top ||
            event.clientY > box.bottom;

        if (outside) dialog.close();
        });
    }

    /* 3. GET START 延迟0.4秒后跳转 */
    const startLink = document.querySelector(".start-link");
    let waiting = false;

    if (startLink) {
        startLink.addEventListener("click", function (event) {
        // 保留 Ctrl / Command 点击等默认行为
        if (
            event.ctrlKey || event.metaKey ||
            event.shiftKey || event.altKey
        ) return;

        const target = document.getElementById("welcome");
        if (!target) return;

        event.preventDefault();
        if (waiting) return;

        waiting = true;
        startLink.classList.add("is-starting");

        setTimeout(function () {
            const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
            ).matches;

            target.scrollIntoView({
            behavior: reduceMotion ? "instant" : "smooth",
            block: "start"
            });

            // 键盘焦点也移动到欢迎区域
            if (!target.hasAttribute("tabindex")) {
            target.setAttribute("tabindex", "-1");
            }
            target.focus({ preventScroll: true });

            startLink.classList.remove("is-starting");
            waiting = false;
        }, 400);
        });
    }
    })();
(() => {
    const drawer = document.querySelector('#more-panel');
    document.querySelectorAll('[data-more]').forEach(button => {
        button.addEventListener('click', () => drawer.showModal());
    });
    drawer.addEventListener('click', event => {
        if (event.target.closest('a') || event.clientX < drawer.getBoundingClientRect().left) drawer.close();
    });
})();
(() => {
    const hero = document.querySelector('.intro-pages > .hero');
    if (!hero) return;
    // A tall hero scrolls normally until its bottom reaches the viewport.
    function updatePinPosition() {
        const top = Math.min(0, window.innerHeight - hero.offsetHeight);
        hero.style.setProperty('--hero-pin-top', top + 'px');
    }
    const welcome = document.querySelector('.intro-pages > .welcome');
    const mobile = matchMedia('(max-width: 999px)');
    let frame = 0;
    let lastProgress = '';
    let previousTop = null;
    function updateZoom() {
        frame = 0;
        const height = window.innerHeight;
        const top = welcome.getBoundingClientRect().top;
        const floating = window.scrollY > 0 && top <= height * 0.5;
        document.body.classList.toggle('show-floating-menu', floating);
        const trigger = height * 0.25;
        if (!mobile.matches && previousTop !== null && previousTop > trigger && top <= trigger && top > 0 &&
            !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            window.scrollBy({ top, behavior: 'smooth' });
        }
        previousTop = top;
        const progress = Math.max(0, Math.min(1, (0.89 - top / height) / 0.64));
        const eased = progress * progress * (3 - 2 * progress);
        const startScale = mobile.matches ? 0.8 : 0.12;
        const scale = (startScale + (1 - startScale) * eased).toFixed(5);
        if (scale !== lastProgress) {
            welcome.style.setProperty('--welcome-scale', scale);
            lastProgress = scale;
        }
    }
    function scheduleZoom() {
        if (!frame) frame = requestAnimationFrame(updateZoom);
    }
    if (welcome) {
        updateZoom();
        window.addEventListener('scroll', scheduleZoom, { passive: true });
        window.addEventListener('resize', scheduleZoom);
        if ('ResizeObserver' in window) new ResizeObserver(scheduleZoom).observe(hero);
    }
    updatePinPosition();
    window.addEventListener('resize', updatePinPosition);
    if ('ResizeObserver' in window) new ResizeObserver(updatePinPosition).observe(hero);
})();
(() => {
    const cards = document.querySelectorAll('.interest-card[data-route]');
    const routes = window.NIGHT_ROUTES;
    const selected = document.querySelector('#selected-route');


    const status = document.querySelector('#route-status');
    const section = status.closest('#missions');
    const steps = section.querySelectorAll('.mission-step article');
    const photoDialog = document.querySelector('#place-photo-dialog');
    const photoImage = document.querySelector('#place-photo-image');
    const photoStatus = document.querySelector('#place-photo-status');
    let activeRoute = 'photo';
    let photoRequest = 0;
    async function openPhoto(index) {
        const stop = routes[activeRoute].stops[index];
        const photo = window.NIGHT_PLACES[stop.place];
        const request = ++photoRequest;
        document.querySelector('#place-photo-title').textContent = stop.place;
        document.querySelector('#place-photo-name').textContent = stop.chinese;
        document.querySelector('#place-photo-description').textContent = stop.task;
        document.querySelector('#place-photo-translation').textContent = stop.translation;
        document.querySelector('#place-photo-caption').textContent = photo.caption;
        const source = document.querySelector('#place-photo-source');
        source.href = photo.source;
        source.textContent = (photo.linkLabel ?? 'PHOTO SOURCE') + ' / ' + photo.credit;
        photoImage.hidden = true;
        photoImage.alt = photo.caption;
        photoStatus.hidden = false;
        photoStatus.textContent = 'Loading photo…';
        photoImage.src = photo.image;
        photoDialog.showModal();
        try {
            await photoImage.decode();
            if (request !== photoRequest) return;
            photoImage.hidden = false;
            photoStatus.hidden = true;
        } catch {
            if (request !== photoRequest) return;
            photoStatus.textContent = 'Photo could not load. You can still open the link below.';
        }
    }
    photoDialog.addEventListener('close', () => { photoRequest++; });
    photoDialog.addEventListener('click', event => {
        const box = photoDialog.getBoundingClientRect();
        if (event.target === photoDialog &&
            (event.clientX < box.left || event.clientX > box.right ||
             event.clientY < box.top || event.clientY > box.bottom)) {
            photoDialog.close();
        }
    });
    steps.forEach((step, index) => {
        const chinese = document.createElement('p');
        chinese.className = 'mission-place-chinese';
        chinese.lang = 'zh-CN';
        step.querySelector('h3').after(chinese);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'mission-photo-button';
        button.setAttribute('aria-haspopup', 'dialog');
        button.setAttribute('aria-controls', 'place-photo-dialog');
        const label = document.createElement('span');
        label.textContent = 'VIEW PHOTOS';
        button.append(label);
        button.addEventListener('click', () => openPhoto(index));
        step.append(button);
    });
    function renderRoute(type) {
        activeRoute = type;
        const route = routes[type];
        status.textContent = route.label + ' / ' + route.chinese;
        steps.forEach((step, index) => {
            const stop = route.stops[index];
            const time = step.querySelector('time');
            time.dateTime = stop.time;
            time.textContent = stop.time;
            step.querySelector('h3').textContent = stop.place;
            step.querySelector('.mission-place-chinese').textContent = stop.chinese;
            step.querySelector('p:not(.mission-place-chinese)').textContent = stop.task;
            step.querySelector('button').setAttribute('aria-label', 'View photos of ' + stop.place);
        });
        section.dispatchEvent(new Event('routechange'));
    }
    function chooseRoute(type) {
        for (const card of cards) {
            card.setAttribute('aria-pressed', String(card.dataset.route === type));
        }
        selected.textContent = routes[type].label + ' / ' + routes[type].chinese;
        renderRoute(type);
    }
    renderRoute('photo');
    for (const card of cards) {
        card.addEventListener('click', () => chooseRoute(card.dataset.route));
    }
    const requested = new URLSearchParams(window.location.search).get('type');
    if (Object.hasOwn(routes, requested)) chooseRoute(requested);
})();

(() => {
    const gallery = document.querySelector('#scenes');
    const toggle = document.querySelector('.nightlife-switch');
    if (!gallery || !toggle) return;
    const state = toggle.querySelector('.nightlife-switch-state');
    toggle.addEventListener('click', () => {
        const enabled = toggle.getAttribute('aria-checked') !== 'true';
        toggle.setAttribute('aria-checked', String(enabled));
        toggle.title = enabled ? 'Turn dark background off' : 'Turn dark background on';
        gallery.classList.toggle('is-background-off', !enabled);
        state.textContent = enabled ? 'ON' : 'OFF';
    });
    let pendingFrame = 0;
    function updateVisibility() {
        pendingFrame = 0;
        const bounds = gallery.getBoundingClientRect();
        const top = parseFloat(getComputedStyle(toggle).top);
        document.body.classList.toggle('is-nightlife-visible',
            bounds.top <= top && bounds.bottom > top + 140);
    }
    function scheduleVisibility() {
        if (!pendingFrame) pendingFrame = requestAnimationFrame(updateVisibility);
    }
    window.addEventListener('scroll', scheduleVisibility, { passive: true });
    window.addEventListener('resize', scheduleVisibility);
    window.addEventListener('load', scheduleVisibility);
    if ('ResizeObserver' in window) {
        new ResizeObserver(scheduleVisibility).observe(document.querySelector('main'));
    }
    updateVisibility();
})();
(() => {
    const trigger = document.querySelector('.contact-button');
    const panel = document.querySelector('#contact-page');
    const back = panel.querySelector('.contact-page-back');
    const logo = panel.querySelector('.contact-page-logo');
    let motion;
    let closing = false;
    const stickerStage = panel.querySelector('.contact-stickers');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const reduced = () => reducedMotion.matches;
    const { Bodies, Body, Composite, Engine, Events, Runner } = window.Matter ?? {};
    let stickerRunner;
    let stageWidth = 0;
    let stageHeight = 0;

    function resetStickers() {
        if (stickerRunner) Runner.stop(stickerRunner);
        stickerRunner = undefined;
        stickerStage.classList.remove('is-falling');
        for (const sticker of stickerStage.children) {
            sticker.style.removeProperty('transform');
            sticker.style.removeProperty('visibility');
        }
    }

    function dropStickers() {
        resetStickers();
        if (reduced() || !Engine) return;
        stageWidth = stickerStage.clientWidth;
        stageHeight = stickerStage.clientHeight;
        if (!stageWidth || !stageHeight) return;

        const edge = Math.max(14, Math.min(stageWidth * .043, 64));
        const floor = stageHeight - Math.max(17, Math.min(stageWidth * .015, 27));
        const wall = { isStatic: true, restitution: .42, friction: .48 };
        const engine = Engine.create({ enableSleeping: true, gravity: { x: 0, y: 1.25, scale: .001 } });
        Composite.add(engine.world, [
            Bodies.rectangle(stageWidth / 2, floor + 45, stageWidth, 90, wall),
            Bodies.rectangle(edge - 40, stageHeight / 2, 80, stageHeight + 400, wall),
            Bodies.rectangle(stageWidth - edge + 40, stageHeight / 2, 80, stageHeight + 400, wall)
        ]);

        const visible = Array.from(stickerStage.children).filter(sticker => sticker.offsetWidth);
        const pieces = visible.map((sticker, index) => {
            const style = getComputedStyle(sticker);
            const width = sticker.offsetWidth;
            const height = sticker.offsetHeight;
            const angle = parseFloat(style.getPropertyValue('--sticker-start-tilt')) * Math.PI / 180;
            const radius = Math.hypot(width, height) / 2;
            const x = Math.max(edge + radius, Math.min(sticker.offsetLeft, stageWidth - edge - radius));
            const body = Bodies.rectangle(x, -radius - (index % 3) * 16, width, height, {
                angle, restitution: .68 + (index % 4) * .035,
                friction: .43, frictionStatic: .54, frictionAir: .009
            });
            return { sticker, body, width, height,
                delay: parseFloat(style.getPropertyValue('--sticker-delay')),
                direction: index % 2 === 0 ? 1 : -1
            };
        }).sort((first, second) => first.delay - second.delay);

        stickerStage.classList.add('is-falling');
        const runner = Runner.create();
        stickerRunner = runner;
        let dropped = 0;
        Events.on(engine, 'beforeUpdate', ({ timestamp }) => {
            while (dropped < pieces.length && timestamp >= pieces[dropped].delay) {
                const { body, sticker, direction } = pieces[dropped++];
                Body.setVelocity(body, { x: direction * Math.min(3.4, stageWidth / 285), y: 1.4 });
                Body.setAngularVelocity(body, direction * .025);
                Composite.add(engine.world, body);
                sticker.style.visibility = 'visible';
            }
        });
        Events.on(engine, 'afterUpdate', ({ timestamp }) => {
            for (let index = 0; index < dropped; index++) {
                const { sticker, body, width, height } = pieces[index];
                const x = body.position.x - width / 2;
                const y = body.position.y - height / 2;
                sticker.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) rotate(' + body.angle.toFixed(4) + 'rad)';
            }
            if (timestamp >= 8000 || (dropped === pieces.length && pieces.every(({ body }) => body.isSleeping))) {
                Runner.stop(runner);
            }
        });
        Runner.run(runner, engine);
    }

    reducedMotion.addEventListener('change', () => { if (panel.open) dropStickers(); });
    if ('ResizeObserver' in window) {
        new ResizeObserver(() => {
            if (panel.open && !closing && !reduced() &&
                (stageWidth !== stickerStage.clientWidth || stageHeight !== stickerStage.clientHeight)) dropStickers();
        }).observe(stickerStage);
    }
    trigger.addEventListener('click', () => {
        if (panel.open) return;
        closing = false;
        panel.showModal();
        panel.scrollTop = 0;
        dropStickers();
        if (!reduced()) {
            motion = panel.animate([
                { transform: 'translateY(-100%)', offset: 0 },
                { transform: 'translateY(1.5%)', offset: 0.78 },
                { transform: 'translateY(0)', offset: 1 }
            ], { duration: 620, easing: 'cubic-bezier(.22,.8,.3,1)' });
        }
    });
    async function closeContact() {
        if (closing || !panel.open) return;
        closing = true;
        motion?.cancel();
        if (!reduced()) {
            motion = panel.animate([
                { transform: 'translateY(0)' },
                { transform: 'translateY(-100%)' }
            ], { duration: 320, easing: 'cubic-bezier(.55,0,.85,.4)' });
            await motion.finished.catch(() => {});
        }
        panel.close();
        closing = false;
    }
    back.addEventListener('click', closeContact);
    panel.addEventListener('cancel', event => {
        event.preventDefault();
        closeContact();
    });
    logo.addEventListener('click', async event => {
        event.preventDefault();
        await closeContact();
        document.querySelector('#hero').scrollIntoView({ behavior: reduced() ? 'instant' : 'smooth' });
    });
    panel.addEventListener('close', () => {
        resetStickers();
        motion?.cancel();
        closing = false;
        trigger.focus({ preventScroll: true });
    });
})();

(() => {
    const section = document.querySelector('#missions');
    const skateboard = section?.querySelector('.mission-skateboard');
    if (!skateboard) return;

    const tickets = Array.from(section.querySelectorAll('.mission-step'));
    const mobileRoad = section.querySelector('.mission-mobile-road');
    const context = mobileRoad.getContext('2d');
    const narrow = matchMedia('(max-width: 999px)');

    // Horizontal centre of img/image5.png every 1/64 of its height.
    const centreline = [
        .5475, .5486, .5479, .5449, .5389, .5296, .5167, .5008, .4826,
        .4646, .4487, .4378, .4295, .4274, .4295, .4363, .4482, .4644,
        .4836, .5039, .5239, .5415, .5558, .5655, .5689, .5720, .5696,
        .5627, .5515, .5363, .5183, .4996, .4809, .4639, .4504, .4412,
        .4380, .4360, .4400, .4487, .4626, .4808, .5010, .5214, .5398,
        .5549, .5658, .5725, .5756, .5750, .5711, .5637, .5527, .5390,
        .5234, .5074, .4920, .4785, .4676, .4595, .4543, .4530, .4489,
        .4537, .4537
    ];
    const roadStops = [.1794, .3725, .5602, .7573];
    let track;
    let frame = 0;
    let layoutChanged = true;
    let activeIndex = -1;

    function roadX(y) {
        const last = centreline.length - 1;
        const sample = Math.max(0, Math.min(last, y / track.height * last));
        const index = Math.floor(sample);
        const left = centreline[index];
        const right = centreline[Math.min(index + 1, last)];
        return track.centre + (left + (right - left) * (sample - index) - .5) * track.artWidth;
    }

    function drawMobileRoad() {
        const width = mobileRoad.clientWidth;
        const scale = Math.min(2, window.devicePixelRatio || 1);
        mobileRoad.width = Math.round(width * scale);
        mobileRoad.height = Math.round(track.height * scale);
        context.setTransform(scale, 0, 0, scale, 0, 0);
        context.beginPath();
        context.moveTo(roadX(0), 0);
        for (let y = 12; y < track.height; y += 12) {
            context.lineTo(roadX(y), y);
        }
        context.lineTo(roadX(track.height), track.height);
        context.lineJoin = 'round';
        context.lineWidth = 36;
        context.strokeStyle = '#111';
        context.stroke();
        context.lineWidth = 31;
        context.strokeStyle = '#4600ff';
        context.stroke();
        context.lineWidth = 3;
        context.lineCap = 'round';
        context.setLineDash([12, 15]);
        context.strokeStyle = '#fffdf5';
        context.stroke();
        context.setLineDash([]);
        context.lineWidth = 2;
        context.strokeStyle = '#111';
        context.fillStyle = '#e7ff52';
        for (const y of track.stops) {
            context.beginPath();
            context.arc(roadX(y), y, 11, 0, Math.PI * 2);
            context.fill();
            context.stroke();
        }
    }

    function measureTrack(bounds) {
        const mobile = narrow.matches && context;
        const height = mobile ? bounds.height : parseFloat(getComputedStyle(section, '::before').height);
        track = {
            height,
            end: mobile ? height - 8 : Math.min(bounds.height, height * .96),
            centre: mobile ? mobileRoad.clientWidth / 2 : bounds.width / 2,
            artWidth: mobile ? 220 : height * 3456 / 5865,
            stopRange: mobile ? 52 : 74,
            stops: mobile ? tickets.map(ticket => {
                const box = ticket.getBoundingClientRect();
                return box.top - bounds.top + box.height / 2;
            }) : roadStops.map(stop => stop * height)
        };
        if (mobile) drawMobileRoad();
    }

    function updatePosition() {
        frame = 0;
        const bounds = section.getBoundingClientRect();
        if (layoutChanged) {
            layoutChanged = false;
            measureTrack(bounds);
        }
        const y = window.innerHeight / 2 - bounds.top;
        const scrollRemaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
        const end = Math.min(track.end, y + Math.max(0, scrollRemaining));
        const lastStop = track.stops.at(-1);
        const fadeLength = Math.min(145, Math.max(36, end - lastStop - 20));
        const fade = Math.max(0, Math.min(1, y / 65, (end - y) / fadeLength));
        const nextIndex = fade > 0 ? track.stops.findIndex(stop => Math.abs(stop - y) < track.stopRange) : -1;
        skateboard.style.opacity = fade;
        if (fade > 0) {
            const proximity = nextIndex === -1 ? 0 : 1 - Math.abs(track.stops[nextIndex] - y) / track.stopRange;
            const easedProximity = proximity * proximity * (3 - 2 * proximity);
            const scale = 1 + easedProximity * (narrow.matches ? .22 : .52);
            const angle = Math.atan2(roadX(y - 18) - roadX(y + 18), 36);
            const x = bounds.left + roadX(y);
            skateboard.style.transform = 'translate3d(' + x + 'px,0,0) translate(-50%, -50%) rotate(' + angle + 'rad) scale(' + scale + ')';
        }
        if (nextIndex !== activeIndex) {
            tickets[activeIndex]?.classList.remove('is-skate-stop');
            tickets[nextIndex]?.classList.add('is-skate-stop');
            activeIndex = nextIndex;
        }
    }

    function schedulePosition() {
        if (!frame) frame = requestAnimationFrame(updatePosition);
    }
    function scheduleLayout() {
        layoutChanged = true;
        schedulePosition();
    }

    if (context) section.classList.add('has-mobile-road');
    window.addEventListener('scroll', schedulePosition, { passive: true });
    window.addEventListener('resize', scheduleLayout);
    section.addEventListener('routechange', scheduleLayout);
    if ('ResizeObserver' in window) {
        const observer = new ResizeObserver(scheduleLayout);
        observer.observe(section);
        observer.observe(section.closest('main'));
        tickets.forEach(ticket => observer.observe(ticket));
    }
    schedulePosition();
})();
