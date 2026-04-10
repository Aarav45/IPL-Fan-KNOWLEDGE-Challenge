class AudioEngine {
  ctx: AudioContext | null = null;
  isMuted = false;
  bgmAudio: HTMLAudioElement | null = null;
  bgmMasterGain: GainNode | null = null;
  bgmMediaGain: GainNode | null = null;
  bgmStarted = false;
  bgmTimer: number | null = null;

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.startBGM();
  }

  startBGM() {
    if (this.bgmStarted) return;
    this.bgmStarted = true;
    
    // Using a local energetic track
    this.bgmAudio = new Audio('/bgm.mp3');
    this.bgmAudio.loop = true;
    
    if (this.ctx) {
      try {
        const source = this.ctx.createMediaElementSource(this.bgmAudio);
        this.bgmMediaGain = this.ctx.createGain();
        this.bgmMediaGain.gain.value = this.isMuted ? 0 : 1.0; // 100% volume
        source.connect(this.bgmMediaGain);
        this.bgmMediaGain.connect(this.ctx.destination);
      } catch (e) {
        console.log('Audio routing failed, falling back to standard volume control');
        this.bgmAudio.volume = this.isMuted ? 0 : 1.0;
      }
    } else {
      this.bgmAudio.volume = this.isMuted ? 0 : 1.0;
    }
    
    // Fallback if the browser blocks the audio element (common in iframes)
    this.bgmAudio.addEventListener('error', () => {
      console.log('External audio failed to load. Falling back to synth.');
      this.startFallbackBGM();
    });

    this.bgmAudio.play().catch(err => {
      console.log('BGM playback blocked by browser:', err);
      this.startFallbackBGM();
    });
  }

  startFallbackBGM() {
    if (!this.ctx || this.bgmMasterGain) return;
    
    this.bgmMasterGain = this.ctx.createGain();
    this.bgmMasterGain.gain.value = this.isMuted ? 0 : 0.15;
    this.bgmMasterGain.connect(this.ctx.destination);

    const notes = [
      261.63, 329.63, 392.00, 523.25,
      349.23, 440.00, 523.25, 698.46,
      392.00, 493.88, 587.33, 783.99,
      261.63, 329.63, 392.00, 523.25
    ];
    
    let step = 0;
    const tempo = 110;
    const stepTime = (60 / tempo) / 2;
    let nextNoteTime = this.ctx.currentTime + 0.1;

    const schedule = () => {
      if (!this.ctx) return;
      while (nextNoteTime < this.ctx.currentTime + 0.1) {
        this.playBGMNote(notes[step], nextNoteTime, stepTime);
        nextNoteTime += stepTime;
        step = (step + 1) % notes.length;
      }
      this.bgmTimer = window.setTimeout(schedule, 25);
    };

    schedule();
  }

  playBGMNote(freq: number, time: number, duration: number) {
    if (!this.ctx || !this.bgmMasterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.1, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.8);
    osc.connect(gain);
    gain.connect(this.bgmMasterGain);
    osc.start(time);
    osc.stop(time + duration);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.bgmMediaGain && this.ctx) {
      this.bgmMediaGain.gain.setTargetAtTime(this.isMuted ? 0 : 1.0, this.ctx.currentTime, 0.5);
    } else if (this.bgmAudio) {
      this.bgmAudio.volume = this.isMuted ? 0 : 1.0;
    }
    if (this.bgmMasterGain && this.ctx) {
      this.bgmMasterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.15, this.ctx.currentTime, 0.5);
    }
  }

  playTick() {
    if (this.isMuted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  playCorrect() {
    if (this.isMuted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
    osc.frequency.setValueAtTime(659.25, this.ctx.currentTime + 0.1); // E5
    osc.frequency.setValueAtTime(783.99, this.ctx.currentTime + 0.2); // G5
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }

  playWrong() {
    if (this.isMuted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }
}

export const audio = new AudioEngine();
