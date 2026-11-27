(function () {
  var audio = document.getElementById("preview-audio");
  var playBtn = document.getElementById("play-btn");
  var progress = document.getElementById("progress");
  var currentEl = document.getElementById("current");
  var durationEl = document.getElementById("duration");
  var card = document.getElementById("audio-card");
  var sticky = document.getElementById("sticky-cta");
  var final = document.getElementById("get-access");

  function fmt(t) {
    if (!isFinite(t) || t < 0) t = 0;
    var m = Math.floor(t / 60);
    var s = Math.floor(t % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  if (audio && playBtn && progress) {
    card.classList.add("player-js-on");

    function syncDuration() {
      if (isFinite(audio.duration) && audio.duration > 0) {
        durationEl.textContent = fmt(audio.duration);
      }
    }

    playBtn.addEventListener("click", function () {
      if (audio.paused) audio.play();
      else audio.pause();
    });

    audio.addEventListener("play", function () {
      playBtn.setAttribute("aria-pressed", "true");
      playBtn.setAttribute("aria-label", "Pause preview");
    });
    audio.addEventListener("pause", function () {
      playBtn.setAttribute("aria-pressed", "false");
      playBtn.setAttribute("aria-label", "Play preview");
    });
    audio.addEventListener("ended", function () {
      playBtn.setAttribute("aria-pressed", "false");
      playBtn.setAttribute("aria-label", "Play preview");
      progress.value = 1000;
    });
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    audio.addEventListener("timeupdate", function () {
      if (!progress.dataset.dragging) {
        var d = audio.duration || 30;
        progress.value = Math.round((audio.currentTime / d) * 1000);
      }
      currentEl.textContent = fmt(audio.currentTime);
    });

    function seek() {
      var d = audio.duration || 30;
      audio.currentTime = (Number(progress.value) / 1000) * d;
    }
    progress.addEventListener("input", function () {
      progress.dataset.dragging = "1";
      seek();
    });
    progress.addEventListener("change", function () {
      delete progress.dataset.dragging;
      seek();
    });
  }

  if (sticky && final && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          sticky.classList.toggle("is-hidden", e.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );
    io.observe(final);
  }
})();
