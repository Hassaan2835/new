# 🎵 Background Music Instructions

## How to Add Romantic Background Music

This romantic New Year website is designed to play beautiful background music as your lover explores each page. Follow these steps to add your own music:

### Step 1: Get Royalty-Free Romantic Music

Download romantic instrumental or love songs from these free sources:

1. **Free Music Archive**: https://freemusicarchive.org/
2. **Pixabay Music**: https://pixabay.com/music/
3. **Mixkit**: https://mixkit.co/free-stock-music/
4. **Uppbeat**: https://uppbeat.io/

**Suggested search terms:**
- "Romantic piano"
- "Love song instrumental"
- "Romantic background music"
- "Wedding music"
- "Emotional love"

### Step 2: Download and Rename

1. Download your chosen song in MP3 format
2. Rename it to something simple like: `romantic-song.mp3`
3. Place it in this `audio` folder

### Step 3: Update the HTML

Open `index.html` and find this section near the bottom:

```html
<!-- Audio Elements (Placeholder - User to add actual music files) -->
<audio id="bgMusic" loop preload="auto">
    <!-- Add your romantic music file here -->
    <!-- <source src="audio/romantic-song.mp3" type="audio/mpeg"> -->
</audio>
```

Uncomment and update the source line:

```html
<audio id="bgMusic" loop preload="auto">
    <source src="audio/romantic-song.mp3" type="audio/mpeg">
</audio>
```

### Step 4: Test

1. Open the website in a browser
2. Click anywhere on the page or the "Enter Our Love Story" button
3. Music should start playing
4. Use the 🎵 button in the top-right to mute/unmute

## 💕 Recommended Songs

Here are some types of romantic music that work beautifully:

- **Soft Piano Instrumentals** - Perfect for the emotional letter page
- **Romantic String Music** - Great for the promises section  
- **Light Acoustic Guitar** - Lovely for the memories timeline
- **Cinematic Love Themes** - Perfect for the landing and final pages

## Notes

- **Browser Autoplay Policy**: Modern browsers block autoplay of audio. The music will start when the user interacts with the page (clicking the "Enter Our Love Story" button).
- **Volume**: The default volume is set to 50%. You can adjust this in `app.js` in the `playBackgroundMusic()` function.
- **Looping**: The music automatically loops for a seamless experience.

---

💖 **Made with love for your special someone** 💖
