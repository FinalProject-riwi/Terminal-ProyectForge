import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import './App.css'

type TerminalLine = {
  kind: 'accent' | 'ascii' | 'command' | 'muted' | 'success' | 'warning'
  text: string
}

type JourneyStep = {
  eyebrow: string
  title: string
  intro: string
  bullets: string[]
  terminal: {
    title: string
    badge: string
    command: string
    prompt?: string
    lines: TerminalLine[]
  }
}

const metrics = [
  { value: '5 preguntas', label: 'para generar un proyecto' },
  { value: 'Minutos', label: 'en lugar de dias o semanas' },
  { value: 'GitHub + deploy', label: 'entrega completa' },
  { value: 'IA con respaldo', label: 'si un proveedor falla' },
]

const journeySteps: JourneyStep[] = [
  {
    eyebrow: '1. Installation',
    title: 'Instalacion',
    intro:
      'El primer paso es simple: el usuario instala el CLI y en segundos ya tiene la puerta de entrada a TabBuilder.',
    bullets: [
      'Un solo comando para comenzar',
      'Instalacion global y directa',
      'Sin configuracion manual previa',
    ],
    terminal: {
      title: 'Installation',
      badge: 'zsh -- 80x24',
      command: 'npm install -g tabbuilder-cmd-develop',
      lines: [
        { kind: 'success', text: 'added 129 packages in 3s' },
        { kind: 'muted', text: '12 packages are looking for funding' },
        { kind: 'muted', text: 'run `npm fund` for details' },
        { kind: 'success', text: 'installed 1 package in 3s' },
      ],
    },
  },
  {
    eyebrow: '2. Verify Installation',
    title: 'TabBuilder Doctor',
    intro:
      'TabBuilder Doctor revisa el sistema y marca con claridad qué herramientas están listas y cuáles faltan.',
    bullets: [
      'Resumen claro del entorno',
      'Estados de OK y faltantes',
      'Advertencia final compacta',
    ],
    terminal: {
      title: 'TabBuilder Doctor',
      badge: 'doctor',
      command: 'tabbuilder doctor',
      prompt: 'csharp@P3M1-0833:~$',
      lines: [
        { kind: 'ascii', text: 'TabBuilder Doctor — herramientas del sistema' },
        { kind: 'muted', text: '' },
        {
          kind: 'ascii',
          text: '┌─────────────┬────────┬──────────────────────────────────────────────┐',
        },
        {
          kind: 'ascii',
          text: '│ Herramienta │ Estado │ Versión                                      │',
        },
        {
          kind: 'ascii',
          text: '├─────────────┼────────┼──────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ Node.js     │ ✔      │ v22.17.0                                     │',
        },
        {
          kind: 'ascii',
          text: '├─────────────┼────────┼──────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ npm         │ ✔      │ 11.18.0                                      │',
        },
        {
          kind: 'ascii',
          text: '├─────────────┼────────┼──────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ Git         │ ✔      │ git version 2.43.0                           │',
        },
        {
          kind: 'ascii',
          text: '├─────────────┼────────┼──────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ Java        │ ✖      │ no encontrado en el PATH                     │',
        },
        {
          kind: 'ascii',
          text: '├─────────────┼────────┼──────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ .NET        │ ✖      │ no encontrado en el PATH                     │',
        },
        {
          kind: 'ascii',
          text: '├─────────────┼────────┼──────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ PHP         │ ✔      │ PHP 8.3.6 (cli) (NTS)                        │',
        },
        {
          kind: 'ascii',
          text: '├─────────────┼────────┼──────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ Composer    │ ✔      │ Composer 2.7.1                               │',
        },
        {
          kind: 'ascii',
          text: '├─────────────┼────────┼──────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ Python      │ ✔      │ Python 3.12.3                                │',
        },
        {
          kind: 'ascii',
          text: '├─────────────┼────────┼──────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ Maven       │ ✔      │ Apache Maven 3.8.7                           │',
        },
        {
          kind: 'ascii',
          text: '└─────────────┴────────┴──────────────────────────────────────────────┘',
        },
        {
          kind: 'muted',
          text: '',
        },
        {
          kind: 'warning',
          text: '⚠ Faltan 2 herramienta(s): Java, .NET.',
        },
        {
          kind: 'muted',
          text: 'Solo necesitas instalar las que correspondan al lenguaje/framework que vayas a usar.',
        },
      ],
    },
  },
  {
    eyebrow: '3. Show CLI Information',
    title: 'Mostrar informacion del CLI',
    intro:
      'El comando info presenta identidad, version, descripcion, autor y pagina oficial para que el usuario se ubique al instante.',
    bullets: [
      'Marca y version visibles',
      'Descripcion clara del producto',
      'Datos del equipo y homepage',
    ],
    terminal: {
      title: 'Show CLI Information',
      badge: 'info',
      command: 'tabbuilder info',
      lines: [
        { kind: 'ascii', text: 'TABBUILDER' },
        { kind: 'ascii', text: 'TabBuilder CLI' },
        { kind: 'muted', text: 'Version: 1.0.0' },
        {
          kind: 'muted',
          text: 'Description: CLI tool to build amazing browser tabs',
        },
        { kind: 'muted', text: 'Author: TabBuilder Team' },
        { kind: 'muted', text: 'Homepage: https://tabbuilder.dev' },
        { kind: 'muted', text: 'License: MIT' },
      ],
    },
  },
  {
    eyebrow: '4. Catálogo de frameworks',
    title: 'Frameworks soportados',
    intro:
      'TabBuilder puede partir de distintos stacks modernos y mostrar un catálogo claro de frameworks para cada lenguaje.',
    bullets: [
      'Catálogo breve por lenguaje',
      'Opciones populares y listas para usar',
      'Salida compacta y fácil de leer',
    ],
    terminal: {
      title: 'Catalogo de frameworks',
      badge: 'catalog',
      command: 'tabbuilder frameworks',
      lines: [
        { kind: 'ascii', text: 'Catálogo de frameworks' },
        { kind: 'muted', text: '' },
        { kind: 'ascii', text: 'Java' },
        {
          kind: 'ascii',
          text: '┌─────────────┬─────────────┬─────────┬────────────────────────────────────────────────────────┐',
        },
        {
          kind: 'ascii',
          text: '│ Framework   │ ID          │ Versión │ Descripción                                            │',
        },
        {
          kind: 'ascii',
          text: '├─────────────┼─────────────┼─────────┼────────────────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ Spring Boot │ spring-boot │ 4.x     │ Framework empresarial para Java con auto-configuración │',
        },
        {
          kind: 'ascii',
          text: '└─────────────┴─────────────┴─────────┴────────────────────────────────────────────────────────┘',
        },
        { kind: 'ascii', text: 'Python' },
        {
          kind: 'ascii',
          text: '┌───────────┬─────────┬─────────┬────────────────────────────────────────────────────────┐',
        },
        {
          kind: 'ascii',
          text: '│ Framework │ ID      │ Versión │ Descripción                                            │',
        },
        {
          kind: 'ascii',
          text: '├───────────┼─────────┼─────────┼────────────────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ Django    │ django  │ 5.x     │ Framework web completo con ORM y admin incluidos     │',
        },
        {
          kind: 'ascii',
          text: '├───────────┼─────────┼─────────┼────────────────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ FastAPI   │ fastapi │ 0.115+  │ API rápida con tipado y documentación                │',
        },
        {
          kind: 'ascii',
          text: '└───────────┴─────────┴─────────┴────────────────────────────────────────────────────────┘',
        },
        { kind: 'ascii', text: 'C# / .NET' },
        {
          kind: 'ascii',
          text: '┌──────────────┬────────────┬─────────┬──────────────────────────────────────────────┐',
        },
        {
          kind: 'ascii',
          text: '│ Framework    │ ID         │ Versión │ Descripción                                  │',
        },
        {
          kind: 'ascii',
          text: '├──────────────┼────────────┼─────────┼──────────────────────────────────────────────┤',
        },
        {
          kind: 'ascii',
          text: '│ ASP.NET Core │ aspnetcore │ 8.x     │ APIs y servicios modernos                    │',
        },
        {
          kind: 'ascii',
          text: '└──────────────┴────────────┴─────────┴──────────────────────────────────────────────┘',
        },
        { kind: 'muted', text: 'Use: tabbuilder new --framework <id>' },
      ],
    },
  },
  {
    eyebrow: '5. Create a New Project',
    title: 'Crear un proyecto nuevo',
    intro:
      'Aqui aparece el wizard: preguntas simples, decisiones guiadas y un proyecto completo en proceso de construccion.',
    bullets: [
      'Preguntas simples y guiadas',
      'Dependencias, estructura y configuracion',
      'Proyecto listo con buenas practicas',
    ],
    terminal: {
      title: 'Create a New Project',
      badge: 'wizard',
      command: 'tabbuilder new',
      lines: [
        { kind: 'accent', text: '? Project name: my-new-tab' },
        { kind: 'accent', text: '? Select a template: dashboard' },
        { kind: 'accent', text: '? Use TypeScript? No' },
        { kind: 'accent', text: '? Use Tailwind CSS? Yes' },
        { kind: 'success', text: 'Creating your project...' },
        { kind: 'success', text: 'Creating project structure' },
        { kind: 'success', text: 'Installing dependencies' },
        { kind: 'success', text: 'Setting up configuration' },
        { kind: 'success', text: 'Project ready!' },
        {
          kind: 'success',
          text: 'Your project has been created at: ./my-new-tab',
        },
      ],
    },
  },
  {
    eyebrow: '6. Open Configuration',
    title: 'Abrir configuracion',
    intro:
      'Todo queda editable en un archivo de configuracion para ajustar el proyecto sin perder control ni frenar el flujo.',
    bullets: [
      'Configuracion accesible en JSON',
      'Se abre en el editor por defecto',
      'Cambios rapidos y mantenibles',
    ],
    terminal: {
      title: 'Open Configuration',
      badge: 'config',
      command: 'tabbuilder config',
      lines: [
        { kind: 'accent', text: 'Opening TabBuilder configuration...' },
        {
          kind: 'success',
          text: 'Configuration file: /Users/macbook-pro/.tabbuilder/config.json',
        },
        { kind: 'muted', text: '(Opened in your default editor)' },
      ],
    },
  },
]

const valuePoints = [
  {
    title: 'Ahorra tiempo real',
    description:
      'Lo que normalmente toma dias o semanas, aqui toma minutos.',
  },
  {
    title: 'Reduce errores humanos',
    description:
      'La base del proyecto sale con buenas practicas desde el primer commit.',
  },
  {
    title: 'Democratiza el buen diseno',
    description:
      'Un desarrollador junior recibe recomendaciones similares a las de un arquitecto senior.',
  },
  {
    title: 'Flexible de verdad',
    description:
      'No ata al cliente a una sola tecnologia y cubre practicamente cualquier stack moderno.',
  },
  {
    title: 'IA de respaldo',
    description:
      'Usa varios proveedores de IA con reemplazo automatico si uno falla.',
  },
  {
    title: 'Listo para entregar',
    description:
      'No solo genera codigo: documenta, publica y puede desplegar en el servidor del cliente.',
  },
]

const audiencePoints = [
  {
    title: 'Estudiantes y bootcamps',
    description: 'Aprenden buenas practicas desde el dia uno.',
  },
  {
    title: 'Freelancers y consultoras',
    description: 'Arrancan proyectos nuevos para distintos clientes sin perder velocidad.',
  },
  {
    title: 'Equipos internos',
    description: 'Estandarizan la forma de construir microservicios y productos nuevos.',
  },
  {
    title: 'Startups',
    description: 'Se mueven rapido sin sacrificar calidad tecnica ni estructura.',
  },
]

function TerminalWindow({
  step,
  spinKey,
  direction,
  draggable = false,
  onBarPointerDown,
  onBarPointerMove,
  onBarPointerUp,
  onBarPointerCancel,
}: {
  step: JourneyStep
  spinKey: number
  direction: 'left' | 'right'
  draggable?: boolean
  onBarPointerDown?: (event: ReactPointerEvent<HTMLDivElement>) => void
  onBarPointerMove?: (event: ReactPointerEvent<HTMLDivElement>) => void
  onBarPointerUp?: (event: ReactPointerEvent<HTMLDivElement>) => void
  onBarPointerCancel?: (event: ReactPointerEvent<HTMLDivElement>) => void
}) {
  const hasWideTable = step.terminal.lines.some(
    (line) => line.kind === 'ascii' && line.text.length > 60,
  )

  return (
    <div className={`terminal-shell terminal-shell--${direction}`} key={spinKey}>
      <div className={`terminal-window terminal-window--${direction}`}>
        <div
          className={`terminal-window__bar${draggable ? ' terminal-window__bar--draggable' : ''}`}
          onPointerDown={onBarPointerDown}
          onPointerMove={onBarPointerMove}
          onPointerUp={onBarPointerUp}
          onPointerCancel={onBarPointerCancel}
        >
          <span className="traffic-lights" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="terminal-window__title">
            macbook-pro -- {step.terminal.badge}
          </span>
          <span className="terminal-window__step">{step.terminal.title}</span>
        </div>

        <div className="terminal-window__body">
          <div className="terminal-command">
            <span className="terminal-command__prompt">
              {step.terminal.prompt ?? 'macbook-pro@MacBook-Pro ~ %'}
            </span>
            <span className="terminal-command__text">{step.terminal.command}</span>
          </div>

          {hasWideTable && (
            <span className="terminal-scroll-hint">
              ⇆ Desliza para ver la tabla completa
            </span>
          )}

          <div className="terminal-output">
            {step.terminal.lines.map((line, index) => (
              <div className={`terminal-line terminal-line--${line.kind}`} key={`${step.title}-${index}`}>
                {line.text}
              </div>
            ))}
          </div>

          <div className="terminal-prompt">
            <span className="terminal-prompt__user">macbook-pro@MacBook-Pro</span>
            <span className="terminal-prompt__shell"> ~ %</span>
            <span className="terminal-prompt__cursor" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}

function getDefaultFloatPosition() {
  if (typeof window === 'undefined') {
    return { x: 16, y: 16 }
  }

  const width = Math.min(window.innerWidth * 0.82, 300)
  const estimatedHeight = 300

  return {
    x: Math.max(10, window.innerWidth - width - 16),
    y: Math.max(10, window.innerHeight - estimatedHeight - 96),
  }
}

function clampFloatPosition(
  x: number,
  y: number,
  box: HTMLDivElement | null,
) {
  const width = box?.offsetWidth ?? 260
  const height = box?.offsetHeight ?? 240
  const maxX = Math.max(8, window.innerWidth - width - 8)
  const maxY = Math.max(8, window.innerHeight - height - 8)

  return {
    x: Math.min(Math.max(8, x), maxX),
    y: Math.min(Math.max(8, y), maxY),
  }
}

function FloatingTerminal({
  step,
  spinKey,
  direction,
}: {
  step: JourneyStep
  spinKey: number
  direction: 'left' | 'right'
}) {
  const boxRef = useRef<HTMLDivElement | null>(null)
  const [position, setPosition] = useState(getDefaultFloatPosition)
  const dragState = useRef<{
    pointerId: number
    offsetX: number
    offsetY: number
  } | null>(null)

  // Re-clamp once mounted, using the real measured size instead of the estimate.
  useEffect(() => {
    setPosition((current) => clampFloatPosition(current.x, current.y, boxRef.current))
  }, [])

  useEffect(() => {
    const onResize = () => {
      setPosition((current) => clampFloatPosition(current.x, current.y, boxRef.current))
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [])

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return

    dragState.current = {
      pointerId: event.pointerId,
      offsetX: event.clientX - position.x,
      offsetY: event.clientY - position.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragState.current
    if (!drag || drag.pointerId !== event.pointerId) return

    const next = clampFloatPosition(
      event.clientX - drag.offsetX,
      event.clientY - drag.offsetY,
      boxRef.current,
    )
    setPosition(next)
  }

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragState.current
    if (!drag || drag.pointerId !== event.pointerId) return

    dragState.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <div
      ref={boxRef}
      className="terminal-float"
      aria-label="Terminal flotante, arrastrable"
      style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
    >
      <TerminalWindow
        step={step}
        spinKey={spinKey}
        direction={direction}
        draggable
        onBarPointerDown={handlePointerDown}
        onBarPointerMove={handlePointerMove}
        onBarPointerUp={endDrag}
        onBarPointerCancel={endDrag}
      />
    </div>
  )
}

function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [spinKey, setSpinKey] = useState(0)
  const [railOffset, setRailOffset] = useState(0)
  const stepRefs = useRef<Array<HTMLElement | null>>([])

  const handleBackToTop = () => {
    setActiveIndex(0)
    setSpinKey((value) => value + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | undefined

        for (const entry of entries) {
          if (!entry.isIntersecting) continue

          if (
            !bestEntry ||
            entry.intersectionRatio > bestEntry.intersectionRatio
          ) {
            bestEntry = entry
          }
        }

        if (!bestEntry) return

        const nextIndex = Number(
          (bestEntry.target as HTMLElement).dataset.stepIndex ?? 0,
        )

        setActiveIndex((current) => (current === nextIndex ? current : nextIndex))
      },
      {
        threshold: [0.35, 0.5, 0.65],
        rootMargin: '-18% 0px -48% 0px',
      },
    )

    stepRefs.current.forEach((node) => {
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setSpinKey((value) => value + 1)
  }, [activeIndex])

  useEffect(() => {
    let frame = 0

    const updateRailOffset = () => {
      const isDesktop = window.innerWidth > 1120
      if (!isDesktop) {
        setRailOffset(0)
        return
      }

      setRailOffset(window.scrollY)
    }

    const onScroll = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(updateRailOffset)
    }

    updateRailOffset()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const activeStep = journeySteps[activeIndex] ?? journeySteps[0]
  const terminalDirection = activeIndex % 2 === 0 ? 'right' : 'left'
  const storyShellClass =
    terminalDirection === 'left'
      ? 'story-shell story-shell--terminal-left'
      : 'story-shell story-shell--terminal-right'

  return (
    <main className="page">
      <div className="page__aurora" aria-hidden="true" />
      <div className="page__grain" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="TabBuilder home">
          <img
            className="brand__mark"
            src="/logo.jpg"
            alt=""
            aria-hidden="true"
          />
          <span className="brand__name">TabBuilder</span>
        </a>

        <nav className="topbar__nav" aria-label="Primary">
          <a href="#que-es">Que es</a>
          <a href="#solucion">Solucion</a>
          <a href="#valor">Valor</a>
          <a href="#audiencia">Audiencia</a>
        </nav>

      </header>

      <section className={storyShellClass} id="top">
        <div className="story-shell__copy">
          <section className="hero" id="que-es">
            <p className="eyebrow">TabBuilder - Presentacion comercial</p>
            <h1>De semanas de trabajo tecnico a minutos de entrega.</h1>
            <p className="hero__lede">
              TabBuilder convierte el arranque de un proyecto en un wizard de 5
              preguntas. El resultado es un proyecto de software completo,
              funcional, documentado, subido a GitHub y listo para desplegar.
            </p>

            <div className="hero__actions">
              <a className="button button--primary" href="#solucion">
                Ver el wizard
              </a>
            </div>

            <dl className="metrics" aria-label="Product metrics">
              {metrics.map((metric) => (
                <div className="metrics__item" key={metric.label}>
                  <dt>{metric.value}</dt>
                  <dd>{metric.label}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="chapter-list" id="solucion">
            {journeySteps.map((step, index) => (
              <article
                className={`chapter ${activeIndex === index ? 'is-active' : ''}`}
                key={step.title}
                data-step-index={index}
                ref={(node) => {
                  stepRefs.current[index] = node
                }}
              >
                <div className="chapter__top">
                  <p className="eyebrow">{step.eyebrow}</p>
                  <span className="chapter__index">0{index + 1}</span>
                </div>

                <div className="chapter__grid">
                  <div className="chapter__copy">
                    <h2>{step.title}</h2>
                    <p>{step.intro}</p>

                    <ul className="chapter__bullets">
                      {step.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="chapter__panel">
                    <span className="chapter__panel-label">
                      Paso {index + 1} en vivo
                    </span>
                    <p>
                      Cuando este bloque entra en foco, la terminal de la
                      derecha gira en 3D y muestra el siguiente comando.
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section className="section-block" id="valor">
            <div className="section-heading">
              <p className="eyebrow">Por que es valioso</p>
              <h2>Automatiza la base tecnica sin sacrificar calidad.</h2>
            </div>

            <div className="card-grid card-grid--dense">
              {valuePoints.map((point) => (
                <article className="info-card" key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section-block" id="audiencia">
            <div className="section-heading">
              <p className="eyebrow">A quien le sirve</p>
              <h2>Para cualquiera que necesite arrancar rapido y bien.</h2>
            </div>

            <div className="card-grid">
              {audiencePoints.map((point) => (
                <article className="info-card" key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="cta" id="contacto">
            <div>
              <p className="eyebrow">De la idea al servidor</p>
              <h2>Responde 5 preguntas y deja que TabBuilder haga el resto.</h2>
            </div>

            <p className="cta__text">
              La plataforma genera el proyecto, lo documenta, crea el
              repositorio, aplica buenas practicas y puede desplegarlo en el
              servidor del cliente mientras ves el progreso en tiempo real.
            </p>

            <div className="cta__actions">
              <button
                className="button button--secondary"
                type="button"
                onClick={handleBackToTop}
              >
                Volver arriba
              </button>
            </div>
          </section>
        </div>

        <aside className="story-shell__rail" aria-label="Terminal preview">
          <div
            className="rail-sticky"
            style={{ transform: `translate3d(0, ${railOffset}px, 0)` }}
          >
            <div className="rail-sticky__label">Scroll-driven terminal</div>
            <TerminalWindow
              step={activeStep}
              spinKey={spinKey}
              direction={terminalDirection}
            />
          </div>
        </aside>
      </section>

      <FloatingTerminal
        step={activeStep}
        spinKey={spinKey}
        direction={terminalDirection}
      />
    </main>
  )
}

export default App
