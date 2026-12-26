// Episode 3: a reusable dark Victorian bedroom scene for all narration beats.
// Original fan-made visual adaptation; keep the same Klein-inspired avatar throughout.
import {
  setThree, T, Classic, indoor, box, texturize, direct, grade, renderShot, loadFonts
} from '../lib/blocky/index.js'

function addDesk() {
  const g = new T.Group()
  box(g, 4.2, 0.24, 2.3, '#493326', 0, 1.55, 0)
  for (const x of [-1.75, 1.75]) for (const z of [-0.88, 0.88]) {
    box(g, 0.22, 1.55, 0.22, '#30231e', x, 0.76, z)
  }
  // A worn journal, a photograph and a small crimson mark.
  box(g, 1.12, 0.10, 1.38, '#24252b', -0.62, 1.72, -0.05)
  box(g, 0.88, 0.025, 1.12, '#d1c6ae', -0.62, 1.78, -0.05)
  box(g, 0.70, 0.07, 0.88, '#332d2b', 0.86, 1.72, -0.22)
  box(g, 0.52, 0.018, 0.68, '#c9bea7', 0.86, 1.765, -0.22)
  box(g, 0.14, 0.025, 0.14, '#8d3039', 0.86, 1.79, -0.22)
  g.userData.carried = true
  texturize(g)
  return g
}

function addWindow(scene) {
  const g = new T.Group()
  const glass = new T.Mesh(
    new T.PlaneGeometry(4.2, 3.0),
    new T.MeshBasicMaterial({ color: '#172338', transparent: true, opacity: 0.62 })
  )
  glass.position.set(0, 3.35, -3.65)
  g.add(glass)
  for (const x of [-2.15, 2.15]) box(g, 0.16, 3.2, 0.18, '#30241f', x, 3.35, -3.58)
  for (const y of [1.78, 4.92]) box(g, 4.45, 0.16, 0.18, '#30241f', 0, y, -3.58)
  box(g, 0.12, 3.0, 0.18, '#30241f', 0, 3.35, -3.54)
  box(g, 4.2, 0.12, 0.18, '#30241f', 0, 3.35, -3.54)
  // Quiet block silhouettes outside the window.
  for (let i = 0; i < 9; i++) {
    const x = -5.0 + i * 1.25
    const h = 2.4 + ((i * 7) % 5) * 0.72
    box(g, 0.92, h, 0.35, '#111824', x, 0.8 + h / 2, -5.8)
  }
  scene.add(g)
  return g
}

export default {
  async create({ THREE, scene }) {
    setThree(THREE)
    await loadFonts()

    scene.background = new T.Color('#080a10')
    scene.fog = new T.Fog('#080a10', 17, 42)
    scene.add(new T.HemisphereLight('#8790a5', '#211711', 1.15))

    const key = new T.DirectionalLight('#d5c2a3', 2.0)
    key.position.set(-4, 8, 6)
    key.castShadow = true
    scene.add(key)

    const crimson = new T.PointLight('#8e2935', 1.1, 12)
    crimson.position.set(3, 3.0, -1.8)
    scene.add(crimson)

    const room = indoor({ kind: 'bedroom', at: [0, 0, 0], seed: 13 })
    scene.add(room)

    const desk = addDesk()
    desk.position.set(0, 0, -2.0)
    scene.add(desk)
    addWindow(scene)

    const klein = Classic({
      name: 'Klein',
      skin: '#e0bea2',
      top: { kind: 'hoodie', color: '#29272a' },
      pants: { kind: 'jeans' },
      hair: { style: 'messy', color: '#211b19' },
      scale: 0.95,
      seed: 17
    })
    scene.add(klein.root)

    return { klein, tone: 'night' }
  },

  update(env) {
    const { state: S, raw, index } = env
    const d = direct(env, [S.klein])

    if (index === 0) {
      d.show(S.klein, 0.25, 0, 1.35, 0, 'worried')
      S.klein.pose({ head: [8, 0, 0], armL: [12, 0], armR: [12, 0] })
      d.cam([3.8, 4.2, 8.4], [0, 2.0, 0.2], 43, 7, { move: 'push', amt: 0.08 })
    } else if (index === 1) {
      d.show(S.klein, 0.35, 0, 0.65, 0, 'uneasy')
      S.klein.pose({ head: [20, 0, 0], armR: [48, 5] })
      d.cam([2.8, 3.4, 6.0], [0.1, 2.0, -1.2], 40, 6, { move: 'arc', amt: 0.06, side: -1 })
    } else if (index === 2) {
      d.allowEmpty()
      d.cam([2.4, 3.0, 1.4], [0.1, 1.8, -2.0], 38, 5, { move: 'push', amt: 0.09 })
    } else if (index === 3) {
      d.allowEmpty()
      d.cam([1.8, 2.45, 0.4], [0.85, 1.82, -2.22], 34, 4, { move: 'push', amt: 0.07 })
    } else if (index === 4) {
      d.allowEmpty()
      d.cam([1.3, 2.2, 0.0], [0.86, 1.80, -2.22], 31, 3, { move: 'push', amt: 0.10 })
    } else if (index === 5) {
      d.allowEmpty()
      d.cam([0.0, 4.0, 5.4], [0, 3.25, -3.6], 43, 8, { move: 'pull', amt: 0.06 })
    } else if (index === 6) {
      d.show(S.klein, 0.1, 0, 1.2, 12, 'worried')
      S.klein.pose({ head: [14, 0, 0], armL: [8, 0], armR: [8, 0] })
      d.cam([3.0, 3.8, 7.2], [0, 2.15, 0.0], 40, 6, { move: 'arc', amt: 0.08, side: 1 })
    } else {
      d.show(S.klein, 0.1, 0, 1.55, 0, 'stare')
      S.klein.pose({ head: [5, 0, 0] })
      d.cam([1.45, 3.0, 5.2], [0.1, 2.25, 1.45], 34, 4, { move: 'push', amt: 0.12 })
    }

    S.tone = 'night'
    d.done()
  },

  render({ renderer, scene, camera, state }) {
    renderShot(renderer, scene, camera, { dof: state.dof, screenBlur: state.screenBlur ?? 0 })
  },

  overlay(env) {
    grade(env.ctx, env.W, env.H, { look: env.state.tone ?? 'night' })
  }
}
