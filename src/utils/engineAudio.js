// Web Audio API V8 Hypercar Engine Sound Synthesizer
let audioCtx = null;
let osc1 = null;
let osc2 = null;
let subOsc = null;
let gainNode = null;
let filterNode = null;
let isPlaying = false;

export function startEngineSound(baseFreq = 85) {
    try {
        if (isPlaying) return;

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!audioCtx) {
            audioCtx = new AudioContext();
        }

        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        // Master Gain
        gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(0.01, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.3, audioCtx.currentTime + 0.3);

        // Lowpass Filter for V8 Exhaust Resonant Tone
        filterNode = audioCtx.createBiquadFilter();
        filterNode.type = 'lowpass';
        filterNode.frequency.setValueAtTime(350, audioCtx.currentTime);
        filterNode.Q.setValueAtTime(4, audioCtx.currentTime);

        // Oscillator 1: Primary V8 Cylinder firing (Sawtooth)
        osc1 = audioCtx.createOscillator();
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(baseFreq, audioCtx.currentTime);

        // Oscillator 2: Twin Turbo harmonics (Square)
        osc2 = audioCtx.createOscillator();
        osc2.type = 'square';
        osc2.frequency.setValueAtTime(baseFreq * 1.5, audioCtx.currentTime);

        // Sub Oscillator: Deep exhaust bass rumble (Triangle)
        subOsc = audioCtx.createOscillator();
        subOsc.type = 'triangle';
        subOsc.frequency.setValueAtTime(baseFreq * 0.5, audioCtx.currentTime);

        // Routing
        osc1.connect(filterNode);
        osc2.connect(filterNode);
        subOsc.connect(filterNode);
        filterNode.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc1.start();
        osc2.start();
        subOsc.start();
        isPlaying = true;
    } catch (e) {
        console.error('Audio Synth Error:', e);
    }
}

export function revEngine(targetFreq = 420) {
    if (!isPlaying || !audioCtx || !osc1) return;
    try {
        const now = audioCtx.currentTime;
        // Pitch rev up
        osc1.frequency.cancelScheduledValues(now);
        osc1.frequency.exponentialRampToValueAtTime(targetFreq, now + 0.6);

        osc2.frequency.cancelScheduledValues(now);
        osc2.frequency.exponentialRampToValueAtTime(targetFreq * 1.5, now + 0.6);

        // Filter opening up for turbo whistle
        filterNode.frequency.cancelScheduledValues(now);
        filterNode.frequency.exponentialRampToValueAtTime(2500, now + 0.6);

        // Gain burst
        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.linearRampToValueAtTime(0.5, now + 0.3);
    } catch (e) {
        console.error('Rev Audio Error:', e);
    }
}

export function idleEngine(baseFreq = 85) {
    if (!isPlaying || !audioCtx || !osc1) return;
    try {
        const now = audioCtx.currentTime;
        // Drop back to idle
        osc1.frequency.cancelScheduledValues(now);
        osc1.frequency.exponentialRampToValueAtTime(baseFreq, now + 0.8);

        osc2.frequency.cancelScheduledValues(now);
        osc2.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + 0.8);

        filterNode.frequency.cancelScheduledValues(now);
        filterNode.frequency.exponentialRampToValueAtTime(350, now + 0.8);

        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.linearRampToValueAtTime(0.25, now + 0.8);
    } catch (e) {
        console.error('Idle Audio Error:', e);
    }
}

export function stopEngineSound() {
    if (!isPlaying || !gainNode || !audioCtx) return;
    try {
        const now = audioCtx.currentTime;
        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

        setTimeout(() => {
            if (osc1) { osc1.stop(); osc1.disconnect(); osc1 = null; }
            if (osc2) { osc2.stop(); osc2.disconnect(); osc2 = null; }
            if (subOsc) { subOsc.stop(); subOsc.disconnect(); subOsc = null; }
            isPlaying = false;
        }, 450);
    } catch (e) {
        console.error('Stop Audio Error:', e);
        isPlaying = false;
    }
}

export function playEngineRevBurst() {
    try {
        startEngineSound(90);
        setTimeout(() => {
            revEngine(480);
        }, 150);
        setTimeout(() => {
            idleEngine(90);
        }, 900);
        setTimeout(() => {
            stopEngineSound();
        }, 1800);
    } catch (e) {
        console.error('Rev burst error:', e);
    }
}
