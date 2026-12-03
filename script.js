//Sparkly Mouse Trail
document.addEventListener('mousemove', function(e) {
  // Only creates a sparkle occasionally so it doesn't lag
  if (Math.random() > 0.7) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.pointerEvents = 'none'; // Lets you still click buttons underneath
    sparkle.style.fontSize = (Math.random() * 12 + 10) + 'px';
    sparkle.style.transition = 'all 1s ease-out';
    sparkle.style.zIndex = '9999';
    document.body.appendChild(sparkle);

    // Makes the sparkle float down and fade away
    setTimeout(() => {
      sparkle.style.transform = 'translateY(25px) scale(0)';
      sparkle.style.opacity = '0';
    }, 50);

    // Cleans up the sparkle after 1 second
    setTimeout(() => {
      sparkle.remove();
    }, 1050);
  }
});

// --- 1. DEFINE YOUR PLAYLISTS FOR DIFFERENT PAGES ---
const playlists = {
  // Playlist for your Homepage (index.html)
  "index.html": [
    { title: "First Fairytale Song", src: "song1.mp3" },
    { title: "Second Dreamy Song", src: "song2.mp3" }
  ],
  
  // Playlist for the Sul Palace (sul-palace.html)
  "sul-palace.html": [
    { title: "Sul Midnight Harp", src: "sul-song1.mp3" },
    { title: "Starlight Echoes", src: "sul-song2.mp3" }
  ],

  // Playlist for the Alonian Dimension (alonian.html)
  "alonian.html": [
    { title: "Forest Moss Lofi", src: "alonian1.mp3" }
  ]
};

// --- 2. AUTOMATIC PLAYLIST LOGIC ---
const audioPlayer = document.getElementById("bg-music");
const nowPlayingText = document.getElementById("now-playing");

if (audioPlayer) {
  // Figure out which page we are currently on
  let currentPage = window.location.pathname.split("/").pop();
  if (currentPage === "" || currentPage === "/") currentPage = "index.html";

  // Grab the playlist for this specific page (defaults to homepage if not found)
  let currentPlaylist = playlists[currentPage] || playlists["index.html"];
  let currentTrackIndex = 0;

  // Function to load and play a track
  function loadTrack(index) {
    audioPlayer.src = currentPlaylist[index].src;
    if (nowPlayingText) {
      nowPlayingText.innerText = "Now Playing: " + currentPlaylist[index].title;
    }
    audioPlayer.load();
  }

  // Load the first song when the page opens
  loadTrack(currentTrackIndex);

  // When a song finishes, automatically play the NEXT song in the playlist (Looping!)
  audioPlayer.addEventListener("ended", function() {
    currentTrackIndex = (currentTrackIndex + 1) % currentPlaylist.length; // Loops back to 0 when it reaches the end
    loadTrack(currentTrackIndex);
    audioPlayer.play();
  });
}

<script src="script.js"></script>