// Small WebAudio cues generated in code: dial clicks, a watery plink, a
// chime for solved steps, and a soft rain loop. No audio files anywhere.

window.RG = window.RG || {};

RG.audio = (function () {
  let ctx = null;
  let rainNodes = null;

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return true;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      return true;
    } catch (err) {
      return false;
    }
  }

  function tone(freq, dur, type, gain, slideTo) {
    if (RG.state.muted || !ensure()) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(gain || 0.08, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  return {
    click: function () { tone(660, 0.06, 'square', 0.03); },
    dial: function () { tone(880, 0.05, 'square', 0.035, 620); },
    plink: function () { tone(1240, 0.22, 'sine', 0.07, 740); },
    thock: function () { tone(190, 0.12, 'triangle', 0.09, 120); },
    chime: function () {
      tone(784, 0.5, 'sine', 0.06);
      setTimeout(function () { tone(1046, 0.6, 'sine', 0.05); }, 120);
    },
    startRain: function () {
      if (RG.state.muted || !ensure() || rainNodes) return;
      const len = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.04 * white) / 1.04;
        data[i] = last * 3.2;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 900;
      const g = ctx.createGain();
      g.gain.value = 0.05;
      src.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      src.start();
      rainNodes = { src: src, gain: g };
    },
    stopRain: function () {
      if (!rainNodes) return;
      try { rainNodes.src.stop(); } catch (err) { /* already stopped */ }
      rainNodes = null;
    },
  };
})();
