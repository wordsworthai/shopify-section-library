if (!customElements.get('wwai-video-player')) {
  class WWAIVideoPlayer extends HTMLElement {
    constructor() {
      super();
      // Fix: Get the actual video element from your HTML structure
      this.video = this.querySelector('.video-element');
      this.source = this.querySelector('source[data-desktop-src], source[data-mobile-src]');
      this.posterImg = this.querySelector('.video-poster');
      this.playBtn = this.querySelector('.play-btn');
      this.muteBtn = this.querySelector('.mute-btn');
      this.progressBar = this.querySelector('.progress-bar');
      this.loaded = false;
  
      // Fix: Use the single video element for event listeners
      this.video?.addEventListener('click', () => this.togglePlayPause());
      this.playBtn?.addEventListener('click', () => this.togglePlayPause());
      this.muteBtn?.addEventListener('click', () => this.toggleMute());
      this.video?.addEventListener('loadeddata', () => this.hidePoster());
      
      // Add progress bar update
      this.video?.addEventListener('timeupdate', () => this.updateProgress());
  
      this._mq = window.matchMedia('(min-width: 769px)');
      this._mq.addEventListener('change', () => {
        this.updateSource(true);
        this.updatePoster();
      });

      this.videos = document.querySelectorAll('video');
    }
  
    // Fix: Simplified activeVideo getter
    get activeVideo() {
      return this.video;
    }
    
    pickSrc() {
      const isDesktop = this._mq.matches;
      const ds = this.source?.dataset.desktopSrc;
      const ms = this.source?.dataset.mobileSrc;
      return isDesktop ? (ds || ms || '') : (ms || ds || '');
    }
  
    pickPoster() {
      if (!this.posterImg) return '';
      const isDesktop = this._mq.matches;
      const ds = this.posterImg.dataset.desktopSrc;
      const ms = this.posterImg.dataset.mobileSrc;
      return isDesktop ? (ds || ms || '') : (ms || ds || '');
    }
  
    updateSource(force = false) {
      const video = this.activeVideo;
      if (!video || !this.source) return;

      const next = this.pickSrc();
      if (!next) return;
      
      if (force || !this.loaded || this.source.src !== next) {
        this.source.src = next;
        video.load();
        this.loaded = true;
        
        // Fix: Check for autoplay on the video element itself
        if (video.hasAttribute('autoplay')) {
          video.play().catch((err) => {
            console.log('Autoplay failed:', err);
          });
        }
      }
    }
  
    updatePoster() {
      if (!this.posterImg) return;
      const next = this.pickPoster();
      if (next && this.posterImg.src !== next) {
        this.posterImg.src = next;
      }
    }
  
    ensureLoaded() {
      if (this.loaded) return;
      this.updateSource(true);
      this.updatePoster();
    }
  
    togglePlayPause() {
      this.ensureLoaded();
      const video = this.activeVideo;
      if (!video) return;

      this.pauseOtherVideos(video);
  
      if (video.paused) {
        video.play().catch((err) => {
          console.error('Play failed:', err);
        });
        this.classList.add('played');
        this.muteBtn?.classList.remove('active');
        video.muted = false;
      } else {
        video.pause();
        this.classList.remove('played');
        this.muteBtn?.classList.add('active');
        video.muted = true;
      }
      this.updateButtons();
    }
  
    pauseOtherVideos(current) {
      this.videos.forEach(otherVideo => {
        if (otherVideo !== current) {
          otherVideo.pause();
          otherVideo.muted = true;
          const wrapper = otherVideo.closest('wwai-video-player');
          if (wrapper) {
            wrapper.classList.remove('played');
            const otherMuteBtn = wrapper.querySelector('.mute-btn');
            otherMuteBtn?.classList.add('active');
          }
        }
      });
    }
    
    toggleMute() {
      this.ensureLoaded();
      const video = this.activeVideo;
      if (!video) return;
      video.muted = !video.muted;
      this.muteBtn?.classList.toggle('active', video.muted);
      this.updateButtons();
    }
    
    updateProgress() {
      const video = this.activeVideo;
      if (!video || !this.progressBar) return;
      
      const progress = (video.currentTime / video.duration) * 100;
      this.progressBar.style.width = progress + '%';
      
      const progressContainer = this.querySelector('.video-progress');
      if (progressContainer) {
        progressContainer.setAttribute('aria-valuenow', Math.round(progress));
      }
    }
  
    updateButtons() {
      const video = this.activeVideo;
      if (!video) return;

      const isPaused = video.paused;
      const isMuted = video.muted;
  
      if (this.playBtn) {
        this.playBtn.setAttribute('aria-label', isPaused ? 'Play video' : 'Pause video');
        const t = this.playBtn.querySelector('.visually-hidden');
        if (t) t.textContent = isPaused ? 'Play video' : 'Pause video';
      }
      
      if (this.muteBtn) {
        this.muteBtn.setAttribute('aria-label', isMuted ? 'Unmute video' : 'Mute video');
        this.muteBtn.setAttribute('aria-pressed', String(isMuted));
        const t = this.muteBtn.querySelector('.visually-hidden');
        if (t) t.textContent = isMuted ? 'Unmute video' : 'Mute video';
      }
      
      const status = this.querySelector('[aria-live="polite"]');
      if (status) status.textContent = `Video is ${isPaused ? 'paused' : 'playing'} and ${isMuted ? 'muted' : 'unmuted'}`;
    }
  
    hidePoster() {
      if (this.posterImg) {
        this.posterImg.style.display = 'none';
      }
      this.video?.classList.remove('hidden');
    }
  
    connectedCallback() {
      window.addEventListener('resize', () => this.updateButtons());
  
      const video = this.activeVideo;
      const loading = video?.getAttribute('loading') || 'lazy';
      const isLazy = loading === 'lazy';
  
      if (isLazy) {
        const io = new IntersectionObserver((entries, obs) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              this.updateSource(true);
              this.updatePoster();
              obs.unobserve(this);
              break;
            }
          }
        }, { threshold: 0.15 });
        io.observe(this);
      } else {
        // Load immediately if not lazy
        this.updateSource(true);
        this.updatePoster();
      }
    }
  }
  
  customElements.define('wwai-video-player', WWAIVideoPlayer);
}