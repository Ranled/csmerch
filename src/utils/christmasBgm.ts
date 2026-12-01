// Cozy, zero-dependency Web Audio Christmas Music-Box & Warm Bell BGM engine.
// Zero network download, smooth scheduling, very low CPU usage on phones & laptops.

interface NoteEvent {
  midi: number | null; // null = rest
  beats: number;
  bassMidi?: number;
}

export interface BgmTrack {
  id: string;
  title: string;
  tempo: number;
  notes: NoteEvent[];
}

const MIDI_FREQ = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

// Public-domain traditional holiday melodies arranged gently in warm keys
export const CHRISTMAS_TRACKS: BgmTrack[] = [
  {
    id: 'jingle-bells',
    title: 'Jingle Bells (Cozy Box)',
    tempo: 118,
    notes: [
      { midi: 64, beats: 1, bassMidi: 48 }, { midi: 64, beats: 1 }, { midi: 64, beats: 2, bassMidi: 55 },
      { midi: 64, beats: 1, bassMidi: 48 }, { midi: 64, beats: 1 }, { midi: 64, beats: 2, bassMidi: 55 },
      { midi: 64, beats: 1, bassMidi: 48 }, { midi: 67, beats: 1 }, { midi: 60, beats: 1.5, bassMidi: 52 }, { midi: 62, beats: 0.5 },
      { midi: 64, beats: 3, bassMidi: 48 }, { midi: null, beats: 1 },

      { midi: 65, beats: 1, bassMidi: 53 }, { midi: 65, beats: 1 }, { midi: 65, beats: 1.5, bassMidi: 57 }, { midi: 65, beats: 0.5 },
      { midi: 65, beats: 1, bassMidi: 48 }, { midi: 64, beats: 1 }, { midi: 64, beats: 1, bassMidi: 52 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 },
      { midi: 64, beats: 1, bassMidi: 50 }, { midi: 62, beats: 1 }, { midi: 62, beats: 1, bassMidi: 55 }, { midi: 64, beats: 1 },
      { midi: 62, beats: 2, bassMidi: 50 }, { midi: 67, beats: 2, bassMidi: 55 },

      { midi: 64, beats: 1, bassMidi: 48 }, { midi: 64, beats: 1 }, { midi: 64, beats: 2, bassMidi: 55 },
      { midi: 64, beats: 1, bassMidi: 48 }, { midi: 64, beats: 1 }, { midi: 64, beats: 2, bassMidi: 55 },
      { midi: 64, beats: 1, bassMidi: 48 }, { midi: 67, beats: 1 }, { midi: 60, beats: 1.5, bassMidi: 52 }, { midi: 62, beats: 0.5 },
      { midi: 64, beats: 3, bassMidi: 48 }, { midi: null, beats: 1 },

      { midi: 65, beats: 1, bassMidi: 53 }, { midi: 65, beats: 1 }, { midi: 65, beats: 1.5, bassMidi: 57 }, { midi: 65, beats: 0.5 },
      { midi: 65, beats: 1, bassMidi: 48 }, { midi: 64, beats: 1 }, { midi: 64, beats: 1, bassMidi: 52 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 },
      { midi: 67, beats: 1, bassMidi: 55 }, { midi: 67, beats: 1 }, { midi: 65, beats: 1, bassMidi: 53 }, { midi: 62, beats: 1 },
      { midi: 60, beats: 3.5, bassMidi: 48 }, { midi: null, beats: 0.5 },
    ],
  },
  {
    id: 'merry-christmas',
    title: 'We Wish You a Merry Xmas',
    tempo: 122,
    notes: [
      { midi: 62, beats: 1, bassMidi: 55 },
      { midi: 67, beats: 1, bassMidi: 55 }, { midi: 67, beats: 0.5 }, { midi: 69, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 66, beats: 0.5 },
      { midi: 64, beats: 1, bassMidi: 48 }, { midi: 64, beats: 1 }, { midi: 64, beats: 1 },
      { midi: 69, beats: 1, bassMidi: 50 }, { midi: 69, beats: 0.5 }, { midi: 71, beats: 0.5 }, { midi: 69, beats: 0.5 }, { midi: 67, beats: 0.5 },
      { midi: 66, beats: 1, bassMidi: 50 }, { midi: 62, beats: 1 }, { midi: 62, beats: 1 },

      { midi: 71, beats: 1, bassMidi: 52 }, { midi: 71, beats: 0.5 }, { midi: 72, beats: 0.5 }, { midi: 71, beats: 0.5 }, { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1, bassMidi: 48 }, { midi: 64, beats: 1 }, { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 },
      { midi: 64, beats: 1, bassMidi: 48 }, { midi: 69, beats: 1, bassMidi: 50 }, { midi: 66, beats: 1 },
      { midi: 67, beats: 2.5, bassMidi: 43 }, { midi: null, beats: 0.5 },
    ],
  },
  {
    id: 'silent-night',
    title: 'Silent Night (Winter Chime)',
    tempo: 88,
    notes: [
      { midi: 67, beats: 1.5, bassMidi: 48 }, { midi: 69, beats: 0.5 }, { midi: 67, beats: 1 },
      { midi: 64, beats: 3, bassMidi: 52 },
      { midi: 67, beats: 1.5, bassMidi: 48 }, { midi: 69, beats: 0.5 }, { midi: 67, beats: 1 },
      { midi: 64, beats: 3, bassMidi: 52 },

      { midi: 74, beats: 2, bassMidi: 55 }, { midi: 74, beats: 1 },
      { midi: 71, beats: 3, bassMidi: 50 },
      { midi: 72, beats: 2, bassMidi: 48 }, { midi: 72, beats: 1 },
      { midi: 67, beats: 3, bassMidi: 52 },

      { midi: 69, beats: 2, bassMidi: 53 }, { midi: 69, beats: 1 },
      { midi: 72, beats: 1.5, bassMidi: 57 }, { midi: 71, beats: 0.5 }, { midi: 69, beats: 1 },
      { midi: 67, beats: 1.5, bassMidi: 48 }, { midi: 69, beats: 0.5 }, { midi: 67, beats: 1 },
      { midi: 64, beats: 3, bassMidi: 52 },

      { midi: 74, beats: 2, bassMidi: 55 }, { midi: 74, beats: 1 },
      { midi: 77, beats: 1.5, bassMidi: 50 }, { midi: 74, beats: 0.5 }, { midi: 71, beats: 1 },
      { midi: 72, beats: 3, bassMidi: 48 },
      { midi: 76, beats: 3, bassMidi: 52 },
      { midi: 72, beats: 1.5, bassMidi: 48 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 1 },
      { midi: 67, beats: 1.5, bassMidi: 55 }, { midi: 65, beats: 0.5 }, { midi: 62, beats: 1 },
      { midi: 60, beats: 4, bassMidi: 48 }, { midi: null, beats: 1 },
    ],
  },
];

class ChristmasBgmEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private trackIndex = 0;
  private noteIndex = 0;
  private nextNoteTime = 0;
  private volume = 0.28;
  private onTrackChange?: (index: number) => void;

  public setOnTrackChange(cb: (index: number) => void) {
    this.onTrackChange = cb;
  }

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      // Gentle low-pass filter for warm music-box / lo-fi chime character
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 2600;
      this.filter.Q.value = 0.7;

      // Subtle cozy echo delay
      const delay = this.ctx.createDelay(0.6);
      delay.delayTime.value = 0.24;
      const delayGain = this.ctx.createGain();
      delayGain.gain.value = 0.18;

      this.filter.connect(this.masterGain);
      this.filter.connect(delay);
      delay.connect(delayGain);
      delayGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
  }

  private playChime(midi: number, startTime: number, durationSec: number, gainLevel: number, isBass = false) {
    if (!this.ctx || !this.filter) return;

    const freq = MIDI_FREQ(midi);
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = isBass ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = isBass ? 0.08 : 0.22;

    const attack = isBass ? 0.03 : 0.012;
    const decay = Math.min(durationSec * 1.35, isBass ? 1.4 : 1.15);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainLevel, startTime + attack);
    env.gain.exponentialRampToValueAtTime(0.0008, startTime + decay);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.filter);

    osc.start(startTime);
    overtone.start(startTime);
    const stopAt = startTime + decay + 0.05;
    osc.stop(stopAt);
    overtone.stop(stopAt);
  }

  private scheduler = () => {
    if (!this.ctx || !this.isPlaying || this.ctx.state !== 'running') return;

    // Prevent burst of catch-up notes if tab/app was backgrounded on mobile
    if (this.nextNoteTime < this.ctx.currentTime - 0.12) {
      this.nextNoteTime = this.ctx.currentTime + 0.05;
    }

    const scheduleAhead = 0.22;
    while (this.nextNoteTime < this.ctx.currentTime + scheduleAhead) {
      const track = CHRISTMAS_TRACKS[this.trackIndex];
      const evt = track.notes[this.noteIndex];
      const secondsPerBeat = 60 / track.tempo;
      const duration = evt.beats * secondsPerBeat;

      if (evt.midi !== null) {
        this.playChime(evt.midi, this.nextNoteTime, duration, 0.34, false);
      }
      if (evt.bassMidi !== undefined) {
        this.playChime(evt.bassMidi, this.nextNoteTime, duration * 1.5, 0.2, true);
      }

      this.nextNoteTime += duration;
      this.noteIndex += 1;

      if (this.noteIndex >= track.notes.length) {
        this.noteIndex = 0;
        this.trackIndex = (this.trackIndex + 1) % CHRISTMAS_TRACKS.length;
        this.nextNoteTime += 0.65; // soft breath between holiday tracks
        this.onTrackChange?.(this.trackIndex);
      }
    }
  };

  public async start(): Promise<boolean> {
    this.ensureContext();
    if (!this.ctx) return false;

    if (this.ctx.state === 'suspended') {
      try {
        await Promise.race([
          this.ctx.resume(),
          new Promise<void>((resolve) => window.setTimeout(resolve, 180)),
        ]);
      } catch {
        return false;
      }
    }

    if (this.ctx.state !== 'running') {
      return false;
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.nextNoteTime = this.ctx.currentTime + 0.06;
    this.timerId = window.setInterval(this.scheduler, 80);
    return true;
  }

  public pause() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  public nextTrack() {
    this.trackIndex = (this.trackIndex + 1) % CHRISTMAS_TRACKS.length;
    this.noteIndex = 0;
    if (this.ctx) {
      this.nextNoteTime = this.ctx.currentTime + 0.08;
    }
    this.onTrackChange?.(this.trackIndex);
    return this.trackIndex;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public getTrackIndex() {
    return this.trackIndex;
  }
}

export const bgmEngine = new ChristmasBgmEngine();
