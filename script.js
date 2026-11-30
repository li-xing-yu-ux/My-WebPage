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