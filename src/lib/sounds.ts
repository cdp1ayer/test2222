
/**
 * 蚕宝宝声音引擎
 * 提供简单的交互音效和语音朗读功能
 */

class SoundEngine {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }

  // 播放简单的合成音效
  playNote(freq: number, duration: number, type: OscillatorType = 'sine') {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
    
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  // 点击音效
  playPop() { this.playNote(600, 0.1); }
  
  // 成功音效
  playSuccess() {
    this.playNote(523.25, 0.1);
    setTimeout(() => this.playNote(659.25, 0.1), 100);
    setTimeout(() => this.playNote(783.99, 0.2), 200);
  }

  // 咀嚼音效 (类似)
  playMunch() { this.playNote(150, 0.05, 'square'); }
}

export const sound = new SoundEngine();
