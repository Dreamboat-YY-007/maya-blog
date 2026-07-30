<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'

type Remaining = { h: number; m: number; s: number }

const inputH = ref<number | null>(0)
const inputM = ref<number | null>(0)
const inputS = ref<number | null>(10)
const remaining = ref<Remaining | null>(null)
const running = ref(false)
const finished = ref(false)
const errorMsg = ref('')
const showFireworks = ref(false)

let timer: number | null = null
let rafId: number | null = null
let fireworksCanvas: HTMLCanvasElement | null = null

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function computeRemaining(targetMs: number): Remaining {
  const diff = Math.max(0, targetMs - Date.now())
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return { h, m, s }
}

function clearTimer() {
  if (timer !== null) {
    window.clearInterval(timer)
    timer = null
  }
}

function start() {
  errorMsg.value = ''
  const h = Number(inputH.value) || 0
  const m = Number(inputM.value) || 0
  const s = Number(inputS.value) || 0

  if (h < 0 || m < 0 || s < 0) {
    errorMsg.value = '时间不能为负数'
    return
  }
  const totalMs = (h * 3600 + m * 60 + s) * 1000
  if (totalMs <= 0) {
    errorMsg.value = '请输入大于 0 的时长'
    return
  }

  const targetMs = Date.now() + totalMs
  finished.value = false
  running.value = true
  remaining.value = computeRemaining(targetMs)

  clearTimer()
  timer = window.setInterval(() => {
    const r = computeRemaining(targetMs)
    remaining.value = r
    if (r.h === 0 && r.m === 0 && r.s === 0) {
      clearTimer()
      running.value = false
      finished.value = true
      launchFireworks()
    }
  }, 1000)
}

function reset() {
  clearTimer()
  running.value = false
  finished.value = false
  remaining.value = null
  errorMsg.value = ''
  stopFireworks()
}

// ─── 烟花效果 ───────────────────────────────────────────────
interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  alpha: number
  color: string
  size: number
  life: number
}

const particles: Particle[] = []
const colors = ['#f472b6', '#a78bfa', '#38bdf8', '#facc15', '#fb7185', '#34d399', '#f97316']

function spawnFirework(canvas: HTMLCanvasElement) {
  const x = Math.random() * canvas.width
  const y = Math.random() * canvas.height * 0.6 + canvas.height * 0.1
  const color = colors[Math.floor(Math.random() * colors.length)]
  const count = 60 + Math.floor(Math.random() * 40)
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count
    const speed = 2 + Math.random() * 4
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color,
      size: 2 + Math.random() * 2,
      life: 1,
    })
  }
}

function animateFireworks() {
  if (!fireworksCanvas) return
  const ctx = fireworksCanvas.getContext('2d')
  if (!ctx) return

  ctx.fillStyle = 'rgba(0, 0, 0, 0.18)'
  ctx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height)

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]
    p.vy += 0.04
    p.x += p.vx
    p.y += p.vy
    p.vx *= 0.99
    p.vy *= 0.99
    p.life -= 0.012
    p.alpha = Math.max(0, p.life)

    ctx.globalAlpha = p.alpha
    ctx.fillStyle = p.color
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fill()

    if (p.life <= 0) particles.splice(i, 1)
  }
  ctx.globalAlpha = 1

  rafId = window.requestAnimationFrame(animateFireworks)
}

let spawnTimer: number | null = null
let stopTimer: number | null = null

function launchFireworks() {
  showFireworks.value = true
  window.requestAnimationFrame(() => {
    fireworksCanvas = document.getElementById('maya-fireworks-canvas') as HTMLCanvasElement | null
    if (!fireworksCanvas) return
    fireworksCanvas.width = window.innerWidth
    fireworksCanvas.height = window.innerHeight

    spawnFirework(fireworksCanvas)
    spawnTimer = window.setInterval(() => {
      if (fireworksCanvas) spawnFirework(fireworksCanvas)
    }, 450)

    animateFireworks()

    stopTimer = window.setTimeout(() => {
      stopFireworks()
    }, 8000)
  })
}

function stopFireworks() {
  if (spawnTimer !== null) {
    window.clearInterval(spawnTimer)
    spawnTimer = null
  }
  if (stopTimer !== null) {
    window.clearTimeout(stopTimer)
    stopTimer = null
  }
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
  particles.length = 0
  showFireworks.value = false
  fireworksCanvas = null
}

onBeforeUnmount(() => {
  clearTimer()
  stopFireworks()
})
</script>

<template>
  <section class="maya-countdown">
    <div class="countdown-card glass-card">
      <div class="countdown-form">
        <div class="time-inputs">
          <label class="time-field">
            <input
              v-model.number="inputH"
              type="number"
              min="0"
              max="999"
              class="countdown-input num-input"
              :disabled="running"
            />
            <span class="field-label">时</span>
          </label>
          <span class="field-colon">:</span>
          <label class="time-field">
            <input
              v-model.number="inputM"
              type="number"
              min="0"
              max="59"
              class="countdown-input num-input"
              :disabled="running"
            />
            <span class="field-label">分</span>
          </label>
          <span class="field-colon">:</span>
          <label class="time-field">
            <input
              v-model.number="inputS"
              type="number"
              min="0"
              max="59"
              class="countdown-input num-input"
              :disabled="running"
            />
            <span class="field-label">秒</span>
          </label>
        </div>
        <div class="action-row">
          <button
            class="countdown-btn primary"
            :disabled="running"
            @click="start"
          >
            {{ running ? '倒计时中…' : '开始倒计时' }}
          </button>
          <button
            class="countdown-btn ghost"
            :disabled="!running && !finished && !remaining"
            @click="reset"
          >
            重置
          </button>
        </div>
      </div>

      <p v-if="errorMsg" class="countdown-error">{{ errorMsg }}</p>

      <div v-if="remaining" class="countdown-display">
        <div class="unit">
          <span class="num">{{ pad(remaining.h) }}</span>
          <span class="label">时</span>
        </div>
        <div class="sep">:</div>
        <div class="unit">
          <span class="num">{{ pad(remaining.m) }}</span>
          <span class="label">分</span>
        </div>
        <div class="sep">:</div>
        <div class="unit">
          <span class="num">{{ pad(remaining.s) }}</span>
          <span class="label">秒</span>
        </div>
      </div>

      <p v-if="finished" class="countdown-finished">🎆 时间到！烟花为你绽放 🎆</p>
    </div>

    <Teleport to="body">
      <div v-if="showFireworks" class="fireworks-layer">
        <canvas id="maya-fireworks-canvas"></canvas>
        <div class="fireworks-text">🎉 恭喜！时间到 🎉</div>
      </div>
    </Teleport>
  </section>
</template>

<style scoped lang="scss">
.maya-countdown {
  max-width: 1152px;
  margin: 32px auto 48px;
  padding: 0 24px;
  box-sizing: border-box;
}

@media (max-width: 768px) {
  .maya-countdown {
    margin: 20px auto 32px;
    padding: 0 16px;
  }
}

.countdown-card {
  text-align: center;
  padding: 40px 32px;
  box-sizing: border-box;
}

@media (max-width: 640px) {
  .countdown-card {
    padding: 24px 16px;
  }
}

.countdown-title {
  margin: 0 0 8px;
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 800;
  line-height: 1.4;
  padding: 4px 0;
  background: var(--maya-gradient-text);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% auto;
  animation: gradient-shift 5s linear infinite;
}

.countdown-desc {
  color: var(--vp-c-text-2);
  margin: 0 0 24px;
  font-size: 0.95rem;
}

.countdown-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  margin-bottom: 16px;
}

.time-inputs {
  display: flex;
  align-items: flex-end;
  gap: 10px;
}

.time-field {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.field-label {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  letter-spacing: 0.1em;
}

.field-colon {
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--maya-color-b);
  padding-bottom: 28px;
}

.action-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.countdown-input {
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--maya-glass-border);
  background: rgba(255, 255, 255, 0.6);
  color: var(--vp-c-text-1);
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: var(--maya-color-b);
    box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.25);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.num-input {
  width: 80px;
  text-align: center;
  font-size: 1.3rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  -moz-appearance: textfield;

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
}

:global(.dark) .countdown-input {
  background: rgba(30, 15, 60, 0.5);
}

.countdown-btn {
  padding: 10px 22px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.95rem;
  border: none;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:not(:disabled):hover {
    transform: translateY(-2px);
  }

  &.primary {
    color: #fff;
    background: var(--maya-gradient-text);
    background-size: 200% auto;
    animation: gradient-shift 5s linear infinite;

    &:not(:disabled):hover {
      box-shadow: 0 6px 20px rgba(124, 58, 237, 0.35);
    }
  }

  &.ghost {
    background: transparent;
    color: var(--maya-color-b);
    border: 1px solid var(--maya-glass-border);

    &:not(:disabled):hover {
      background: rgba(167, 139, 250, 0.12);
    }
  }
}

.countdown-error {
  color: #f43f5e;
  font-size: 0.9rem;
  margin: 4px 0 16px;
}

.countdown-display {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 8px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.unit {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 72px;
  padding: 14px 10px;
  border-radius: 14px;
  background: var(--maya-gradient-card);
  border: 1px solid var(--maya-glass-border);
  box-shadow: var(--maya-shadow-card);

  .num {
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    font-weight: 900;
    font-variant-numeric: tabular-nums;
    background: var(--maya-gradient-text);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    background-size: 200% auto;
    animation: gradient-shift 5s linear infinite;
    line-height: 1.1;
  }

  .label {
    margin-top: 4px;
    font-size: 0.8rem;
    color: var(--vp-c-text-2);
    letter-spacing: 0.1em;
  }
}

.sep {
  font-size: 2rem;
  font-weight: 800;
  color: var(--maya-color-b);
  padding-bottom: 20px;
}

.countdown-finished {
  margin-top: 20px;
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--maya-color-a);
}

.fireworks-layer {
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;

  canvas {
    width: 100%;
    height: 100%;
    display: block;
    background: rgba(5, 2, 15, 0.55);
  }
}

.fireworks-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: clamp(2rem, 6vw, 4rem);
  font-weight: 900;
  color: #fff;
  text-shadow:
    0 0 20px rgba(244, 114, 182, 0.8),
    0 0 40px rgba(167, 139, 250, 0.6);
  letter-spacing: 0.1em;
  animation: pop 0.6s ease-out;
}

@keyframes pop {
  0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.6); }
  60%  { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
  100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}
</style>
