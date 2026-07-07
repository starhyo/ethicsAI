export type SoundEffectName = "select" | "correct" | "partial" | "wrong" | "stage-clear";

const SOUND_TONES: Record<SoundEffectName, number> = {
  select: 440,
  correct: 660,
  partial: 520,
  wrong: 180,
  "stage-clear": 760,
};

export function playSoundEffect(name: SoundEffectName): void {
  const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;

  if (!AudioContextClass) {
    return;
  }

  try {
    // 실제 음원 파일을 붙이지 않아도 나중에 이 함수만 교체하면 됩니다.
    const audioContext = new AudioContextClass();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.frequency.value = SOUND_TONES[name];
    oscillator.type = name === "wrong" ? "sawtooth" : "sine";
    gain.gain.setValueAtTime(0.001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.04, audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.16);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.18);
  } catch {
    // 브라우저 정책상 소리가 막히면 조용히 넘어갑니다.
  }
}
