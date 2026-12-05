// Sparkly Mouse Trail
document.addEventListener('mousemove', function(e) {
  if (Math.random() > 0.7) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.fontSize = (Math.random() * 12 + 10) + 'px';
    sparkle.style.transition = 'all 1s ease-out';
    sparkle.style.zIndex = '9999';
    document.body.appendChild(sparkle);

    setTimeout(() => {
      sparkle.style.transform = 'translateY(25px) scale(0)';
      sparkle.style.opacity = '0';
    }, 50);

    setTimeout(() => {
      sparkle.remove();
    }, 1050);
  }
});

// --- WAIT FOR PAGE TO LOAD BEFORE RUNNING AUDIO LOGIC ---
document.addEventListener("DOMContentLoaded", function() {
  const playlists = {
    "index.html": [
      { 
        title: "Waltz of the Flowers", 
        src: "https://github.com/The-BunBun/The-Celestial-Palace/releases/download/v1.0.0/Waltz-of-the-flowers.mp3" 
      },
      { 
        title: "Christmas Orchestra", 
        src: "https://github.com/The-BunBun/The-Celestial-Palace/releases/download/v1.0.0/christmas-orchestra.mp3" 
      },
      { 
        title: "Waltz no. 2", 
        src: "https://github.com/The-BunBun/The-Celestial-Palace/releases/download/v1.0.0/Dmitri_Shostakovich_-_Waltz_No._2_.mp3.pm.mp3" 
      },
      {
        title: "Waltz no. 2 | Music Box ed.",
        src: "https://github.com/The-BunBun/The-Celestial-Palace/releases/download/v1.0.0/Dmitri_Shostakovich_-_Waltz_No.2_Music_Box_ver._.mp3.pm.mp3"
      },
      {
        title: "Nocturne in C-Sharp Minor",
        src: "https://github.com/The-BunBun/The-Celestial-Palace/releases/download/v1.0.0/f-chopin--nocturne-in-c-sharp-minor-for-violin-and-piano-yueun-kim-violin--.-.--.-.mp3"
      }
    ],
    "knight.html": [
      {
        title: "Your First Knight Song",
        src: "PASTE-YOUR-GITHUB-RELEASE-MP3-LINK-HERE.mp3"
      },
      {
        title: "Your Second Knight Song",
        src: "PASTE-SECOND-MP3-LINK-HERE.mp3"
      }
    ]
  };

  const audioPlayer = document.getElementById("bg-music");
  const nowPlayingText = document.getElementById("now-playing");
  const playBtn = document.getElementById("play-btn");
  const skipBtn = document.getElementById("skip-btn");
  const progressBar = document.getElementById("progress-bar");

  if (audioPlayer) {
    let currentPage = window.location.pathname.split("/").pop();
    if (currentPage === "" || currentPage === "/") currentPage = "index.html";

    let currentPlaylist = playlists[currentPage] || playlists["index.html"];
    let currentTrackIndex = 0;

    function loadTrack(index) {
      audioPlayer.src = currentPlaylist[index].src;
      if (nowPlayingText) {
        nowPlayingText.innerText = "Now Playing: " + currentPlaylist[index].title;
      }
      audioPlayer.load();
    }

    loadTrack(currentTrackIndex);

    // Play / Pause Toggle
    playBtn.addEventListener("click", function() {
      if (audioPlayer.paused) {
        audioPlayer.play().catch(err => console.log("Playback blocked:", err));
      } else {
        audioPlayer.pause();
      }
    });

    // Skip Track Button
    skipBtn.addEventListener("click", function() {
      currentTrackIndex = (currentTrackIndex + 1) % currentPlaylist.length;
      loadTrack(currentTrackIndex);
      audioPlayer.play().catch(err => console.log("Playback blocked:", err));
    });

    // Update progress bar as song plays
    audioPlayer.addEventListener("timeupdate", function() {
      if (audioPlayer.duration) {
        const progressPercent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressBar.value = progressPercent;
      }
    });

    // Seek when user drags progress bar
    progressBar.addEventListener("input", function() {
      if (audioPlayer.duration) {
        const seekTime = (progressBar.value / 100) * audioPlayer.duration;
        audioPlayer.currentTime = seekTime;
      }
    });

    // Automatically play next song when current one finishes
    audioPlayer.addEventListener("ended", function() {
      currentTrackIndex = (currentTrackIndex + 1) % currentPlaylist.length;
      loadTrack(currentTrackIndex);
      audioPlayer.play().catch(err => console.log("Playback blocked:", err));
    });
  }
});

// --- UNLOCK ANIMATION LOGIC ---
document.addEventListener("DOMContentLoaded", function() {
  const unlockBtn = document.getElementById("unlock-btn");
  const overlay = document.getElementById("unlock-overlay");

  if (unlockBtn && overlay) {
    unlockBtn.addEventListener("click", function() {
      // Prevent double-clicking while unlocking
      if (overlay.classList.contains("unlocking")) return;

      // 1. Insert the key, turn it, and pop the shackle open
      overlay.classList.add("unlocking");

      // 2. Wait 1.15 seconds for the key turn & shackle pop, then open the doors!
      setTimeout(() => {
        overlay.classList.add("doors-open");

        // Start background music when doors swing open
        const audioPlayer = document.getElementById("bg-music");
        if (audioPlayer && audioPlayer.paused) {
          audioPlayer.play().catch(err => console.log("Audio autoplay blocked:", err));
        }
      }, 1150);
    });
  }
});

// --- ROYAL TEA BAR INTERACTIVITY ---
document.addEventListener("DOMContentLoaded", function() {
  const blendChips = document.querySelectorAll("#tea-blends .tea-chip");
  const garnishChips = document.querySelectorAll("#tea-garnishes .tea-chip");
  const brewBtn = document.getElementById("brew-btn");
  const teaLiquid = document.getElementById("tea-liquid");
  const floatingGarnish = document.getElementById("floating-garnish");
  const teaSteam = document.getElementById("tea-steam");
  const teaResult = document.getElementById("tea-result");

  if (!brewBtn) return;

 // --- ROYAL TEA BAR INTERACTIVITY ---
document.addEventListener("DOMContentLoaded", function() {
  const blendChips = document.querySelectorAll("#tea-blends .tea-chip");
  const garnishChips = document.querySelectorAll("#tea-garnishes .tea-chip");
  const brewBtn = document.getElementById("brew-btn");
  const teaLiquid = document.getElementById("tea-liquid");
  const floatingGarnish = document.getElementById("floating-garnish");
  const teaSteam = document.getElementById("tea-steam");
  const teaResult = document.getElementById("tea-result");

  if (!brewBtn) return;

  // Automatically read whichever tea starts out active in the HTML!
  const activeBlend = document.querySelector("#tea-blends .tea-chip.active");
  let selectedTea = {
    color: activeBlend ? activeBlend.dataset.color : "#E87A90",
    name: activeBlend ? activeBlend.dataset.name : "Rose Petal Hibiscus",
    vibe: activeBlend ? activeBlend.dataset.vibe : "A romantic, ruby-pink infusion kissed with morning dew."
  };

  const activeGarnish = document.querySelector("#tea-garnishes .tea-chip.active");
  let selectedGarnish = {
    icon: activeGarnish ? activeGarnish.dataset.garnish : "🌹",
    name: activeGarnish ? activeGarnish.dataset.garnishName : "Edible Rosebuds"
  };

  // Blend selection buttons
  blendChips.forEach(chip => {
    chip.addEventListener("click", () => {
      blendChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      selectedTea = {
        color: chip.dataset.color,
        name: chip.dataset.name,
        vibe: chip.dataset.vibe
      };
    });
  });

  // Garnish selection buttons
  garnishChips.forEach(chip => {
    chip.addEventListener("click", () => {
      garnishChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      selectedGarnish = {
        icon: chip.dataset.garnish,
        name: chip.dataset.garnishName
      };
    });
  });

  // Brew action
  brewBtn.addEventListener("click", () => {
    // Briefly empty cup to re-pour smoothly
    teaLiquid.classList.remove("filled");
    teaLiquid.style.height = "0%";
    teaSteam.classList.remove("steaming");

    setTimeout(() => {
      teaLiquid.style.backgroundColor = selectedTea.color;
      floatingGarnish.textContent = selectedGarnish.icon;
      teaLiquid.style.height = "78%";
      teaLiquid.classList.add("filled");
      teaSteam.classList.add("steaming");

      teaResult.innerHTML = `<strong>Freshly brewed:</strong> ${selectedTea.name} topped with ${selectedGarnish.name}.<br><span style="color:#7A6265;">"${selectedTea.vibe}"</span>`;
    }, 220);
  });
});

  let selectedGarnish = {
    icon: "🌹",
    name: "Edible Rosebuds"
  };

  // Blend selection buttons
  blendChips.forEach(chip => {
    chip.addEventListener("click", () => {
      blendChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      selectedTea = {
        color: chip.dataset.color,
        name: chip.dataset.name,
        vibe: chip.dataset.vibe
      };
    });
  });

  // Garnish selection buttons
  garnishChips.forEach(chip => {
    chip.addEventListener("click", () => {
      garnishChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      selectedGarnish = {
        icon: chip.dataset.garnish,
        name: chip.dataset.garnishName
      };
    });
  });

  // Brew action
  brewBtn.addEventListener("click", () => {
    // Briefly empty cup to re-pour smoothly
    teaLiquid.classList.remove("filled");
    teaLiquid.style.height = "0%";
    teaSteam.classList.remove("steaming");

    setTimeout(() => {
      teaLiquid.style.backgroundColor = selectedTea.color;
      floatingGarnish.textContent = selectedGarnish.icon;
      teaLiquid.style.height = "78%";
      teaLiquid.classList.add("filled");
      teaSteam.classList.add("steaming");

      teaResult.innerHTML = `<strong>Freshly brewed:</strong> ${selectedTea.name} topped with ${selectedGarnish.name}.<br><span style="color:#7A6265;">"${selectedTea.vibe}"</span>`;
    }, 220);
  });
});
