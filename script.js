// 1. Load Saved State (Checks localStorage before anything else)
function applySavedNavState() {
    const savedState = localStorage.getItem('navState');
    const nav = document.getElementById('glass-dock');
    const triggerWrap = document.querySelector('.magnetic-wrap');

    if (savedState === 'hamburger' && nav && triggerWrap) {
        nav.classList.add('no-transition');
        triggerWrap.classList.add('no-transition');
        
        nav.classList.add('hidden');
        triggerWrap.classList.add('visible-trigger');
        
        setTimeout(() => {
            nav.classList.remove('no-transition');
            triggerWrap.classList.remove('no-transition');
        }, 100);
    }
}

function startSite() {
    const audio = document.getElementById('bg-music');
    if (audio) {
        audio.volume = 1;
        audio.play();
    }

    const overlay = document.getElementById('overlay');
    if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 800);
    }
}

function activateVibe() {
    document.body.classList.add('visible');
    const player = document.getElementById('home-audio');
    if (player) {
        let currentSrc = player.src;
        const joiner = currentSrc.includes('?') ? '&' : '?';
        player.src = currentSrc + joiner + "autoplay=1";
    }
}

// 3. Updated Toggle Function
function toggleNav() {
    const nav = document.getElementById('glass-dock'); 
    const triggerWrap = document.querySelector('.magnetic-wrap');
    
    if (nav && triggerWrap) {
        const isHidden = nav.classList.toggle('hidden');
        triggerWrap.classList.toggle('visible-trigger');
        
        // Persist the choice
        if (isHidden) {
            localStorage.setItem('navState', 'hamburger');
        } else {
            localStorage.setItem('navState', 'dock');
        }
    }
}

window.addEventListener('DOMContentLoaded', function() {
    const loader = document.getElementById('vibe-loader');
    const vinylAnimation = document.querySelector('.vinyl-disc');
    
    if (loader) {
        // Force the loader to stay on screen for exactly 3 seconds (3000ms)
        setTimeout(() => {
            
            // Step 1: Trigger the fade-out transition
            loader.classList.add('fade-out');
            
            // Step 2: Clean up 0.8 seconds later (after the fade completes)
            setTimeout(() => {
                loader.style.display = 'none';
                
                // Pause the heavy rotation animation to save memory
                if (vinylAnimation) {
                    vinylAnimation.style.animationPlayState = 'paused';
                }
            }, 800); 
            
        }, 2000); // <-- This is the 3-second timer!
    }
});


    // Toggles the music player open and closed
    function toggleMusic() {
        const player = document.getElementById("music-container");
        if (player) {
            player.classList.toggle("hidden");
        }
    }

function filterVibe(vibe) {
    const items = document.querySelectorAll('.album-full-card');
    
    items.forEach(item => {
        // We use 'flex' here because your album-full-card 
        // likely uses flexbox for the image/text layout
        if (vibe === 'all') {
            item.style.display = 'flex'; 
        } else {
            const vibes = item.getAttribute('data-vibe');
            if (vibes && vibes.includes(vibe)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        }
    });
}

// Get the button
const topBtn = document.getElementById("backToTop");

// When the user scrolls down 400px from the top, show the button
window.onscroll = function() {
    if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
        topBtn.style.display = "flex";
    } else {
        topBtn.style.display = "none";
    }
};

// When the user clicks the button, scroll to the top smoothly
topBtn.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // This makes the scrolling look nice and fluid
    });
};

// Run state check on page load
window.addEventListener('DOMContentLoaded', applySavedNavState);
