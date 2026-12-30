---
name: remotion
description: Cria vídeos programáticos com React usando Remotion. Animações com useCurrentFrame + interpolate, composições, assets (imagens, áudio, vídeo), Google Fonts, legendas, transições e render. Use quando precisar criar ou editar vídeos programáticos, motion graphics ou animações React. Skills oficiais da Remotion (remotion.dev).
---

# Remotion — Programmatic Video with React

> Vídeos são React components. Animações via código, não timeline.
> CSS transitions são PROIBIDAS — use `useCurrentFrame()` + `interpolate()`.

## Quando usar
- "Crie um vídeo animado de X"
- "Adicione animação a este componente"
- "Gere vídeo programaticamente"
- "Crie motion graphics para Y"
- Qualquer tarefa envolvendo Remotion

---

## Setup rápido

```bash
# Criar projeto
npx create-video@latest --yes --blank --no-tailwind my-video

# Preview (Studio)
npx remotion studio

# Render frame único (debug)
npx remotion still [compositionId] --scale=0.25 --frame=30

# Render vídeo completo
npx remotion render [compositionId] out/video.mp4
```

---

## Estrutura de projeto

```
src/
├── Root.tsx          # Registro de composições
├── Composition.tsx   # Componente principal
└── components/       # Sub-componentes animados

public/
├── images/           # Assets estáticos
├── audio/            # Arquivos de áudio
└── video/            # Clipes de vídeo
```

---

## Conceitos fundamentais

### useCurrentFrame + interpolate
```tsx
import { useCurrentFrame, interpolate } from 'remotion';

const MyComponent = () => {
  const frame = useCurrentFrame();

  // Anima opacity de 0 para 1 entre frames 0-30
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return <div style={{ opacity }}>Olá!</div>;
};
```

### Composição (Root.tsx)
```tsx
import { Composition } from 'remotion';

export const RemotionRoot = () => (
  <Composition
    id="MyVideo"
    component={MyComposition}
    durationInFrames={150}  // 5 segundos a 30fps
    fps={30}
    width={1920}
    height={1080}
    defaultProps={{}}
  />
);
```

### Metadados dinâmicos
```tsx
<Composition
  id="DynamicVideo"
  component={MyComposition}
  durationInFrames={150}
  fps={30}
  width={1920}
  height={1080}
  calculateMetadata={async ({ props }) => {
    // Calcule duração dinamicamente
    return { durationInFrames: props.text.length * 10 };
  }}
/>
```

---

## ⚠️ REGRAS CRÍTICAS

```
✗ NUNCA use CSS transitions/animations — não renderizam corretamente
✗ NUNCA use setTimeout/setInterval — frame-based only
✗ NUNCA use Date.now() para timing — use useCurrentFrame()

✓ SEMPRE anime via useCurrentFrame() + interpolate()
✓ SEMPRE use staticFile() para assets locais
✓ SEMPRE use <Img>, <Video>, <Audio> (não img, video, audio HTML)
✓ SEMPRE use spring() para animações físicas naturais
```

---

## Funções de animação

```tsx
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

// Linear interpolation
const x = interpolate(frame, [0, 60], [0, 100]);

// Spring (física natural)
const scale = spring({
  frame,
  fps,
  config: { damping: 200, stiffness: 100 },
});

// Easing
import { Easing } from 'remotion';
const eased = interpolate(frame, [0, 60], [0, 1], {
  easing: Easing.bezier(0.25, 0.46, 0.45, 0.94),
  extrapolateRight: 'clamp',
});
```

---

## Assets

```tsx
import { Img, Audio, Video, staticFile } from 'remotion';

// Imagem local (pasta public/)
<Img src={staticFile('logo.png')} />

// URL remota (suportada diretamente)
<Img src="https://example.com/image.jpg" />

// Áudio
<Audio src={staticFile('music.mp3')} volume={0.5} />

// Vídeo (com trim)
<Video src={staticFile('clip.mp4')} startFrom={30} endAt={90} />
```

---

## Sequências e timing

```tsx
import { Sequence, AbsoluteFill } from 'remotion';

// Sequence: componente aparece a partir de um frame específico
const MyVideo = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={60}>
      <Intro />
    </Sequence>
    <Sequence from={60} durationInFrames={90}>
      <MainContent />
    </Sequence>
    <Sequence from={150}>
      <Outro />
    </Sequence>
  </AbsoluteFill>
);
```

---

## Google Fonts

```tsx
import { loadFont } from '@remotion/google-fonts/Inter';

const { fontFamily } = loadFont();

const Title = () => (
  <div style={{ fontFamily, fontSize: 80 }}>Título</div>
);
```

---

## Legendas (Captions)

```tsx
import { Caption } from '@remotion/captions';

// Captions sincronizadas com frame atual
<Caption
  transcript={transcriptData}
  frame={frame}
  fps={fps}
/>
```

---

## Transições

```tsx
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { fade, slide } from '@remotion/transitions/fade';

<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={60}>
    <Scene1 />
  </TransitionSeries.Sequence>
  <TransitionSeries.Transition
    presentation={fade()}
    timing={springTiming({ config: { damping: 200 } })}
  />
  <TransitionSeries.Sequence durationInFrames={90}>
    <Scene2 />
  </TransitionSeries.Sequence>
</TransitionSeries>
```

---

## Dimensões comuns

| Formato | Width | Height | Uso |
|---------|-------|--------|-----|
| Full HD | 1920 | 1080 | YouTube, apresentações |
| 4K | 3840 | 2160 | Alta qualidade |
| Instagram quadrado | 1080 | 1080 | Feed Instagram |
| Stories/Reels | 1080 | 1920 | Stories, TikTok |
| Twitter/X | 1280 | 720 | Posts Twitter |

---

## Tópicos avançados (consultar docs remotion.dev)

- Audio visualization · FFmpeg integration
- Silence detection · Voiceover sync
- 3D content (Three.js) · Canvas operations
- Lottie animations · GIF support
- Maps integration · Parameterized videos
- Text measurement · Font loading
- Lambda render (cloud) · Player embedding
