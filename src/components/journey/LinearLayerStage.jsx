import ui from '../../content/portfolio/LinearLayerStage.json'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  Blocks,
  BrainCircuit,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Eye,
  Gamepad2,
  GitBranch,
  Handshake,
  MessageCircleMore,
  Network,
  Rocket,
  ScanEye,
  SearchCode,
  ServerCog,
  Settings2,
  Sparkles,
  Waypoints,
} from 'lucide-react'
import { cloudTools, modelServing, projects } from '../../data/portfolio'
import { StageHeading } from './Stage'

const toolsLayer = [
  {
    id: 'code',
    label: ui.programming,
    tooltipLabel: ui.toolset,
    detail: ui.programmingDetail,
    topics: [ui.python, ui.typescript, ui.go, ui.cpp],
    Icon: Code2,
  },
  {
    id: 'interfaces',
    label: ui.frameworks,
    tooltipLabel: ui.toolset,
    detail: ui.frameworksDetail,
    topics: [ui.react, ui.fastapi, ui.django, ui.elysia, ui.express],
    Icon: Blocks,
  },
  {
    id: 'data',
    label: ui.data,
    tooltipLabel: ui.toolset,
    detail: ui.dataDetail,
    topics: [ui.postgres, ui.cassandra, ui.mongo, ui.minio, ui.etl],
    Icon: Database,
  },
  {
    id: 'model-serving',
    label: modelServing.label,
    tooltipLabel: ui.toolset,
    detail: ui.servingDetail,
    topics: modelServing.skills,
    showTopics: true,
    Icon: ServerCog,
  },
  {
    id: 'cloud',
    label: cloudTools.label,
    tooltipLabel: ui.toolset,
    detail: ui.cloudDetail,
    topics: cloudTools.skills,
    showTopics: true,
    Icon: Cloud,
  },
]

const foundationLayer = [
  {
    id: 'ai-ml',
    label: ui.ai,
    tooltipLabel: ui.foundation,
    detail: ui.aiDetail,
    topics: [
      ui.objectives, ui.optimization, ui.reinforcementLearning, ui.attention,
      ui.languageModels, ui.visionTransformers, ui.evaluation,
    ],
    Icon: BrainCircuit,
  },
  {
    id: 'systems',
    label: ui.systems,
    tooltipLabel: ui.foundation,
    detail: ui.systemsDetail,
    topics: [ui.apiDesign, ui.serviceBoundaries, ui.dataModeling, ui.reliability, ui.scalability],
    Icon: Network,
  },
  {
    id: 'computer-science',
    label: ui.cs,
    tooltipLabel: ui.foundation,
    detail: ui.csDetail,
    topics: [ui.dataStructures, ui.algorithms, ui.concurrency, ui.networks],
    Icon: Cpu,
  },
  {
    id: 'operations',
    label: ui.operations,
    tooltipLabel: ui.foundation,
    detail: ui.operationsDetail,
    topics: [ui.containerIsolation, ui.serviceConfiguration, ui.deploymentWorkflows],
    Icon: Settings2,
  },
]

const activation = {
  id: 'activation',
  label: ui.working,
  detail: ui.workingDetail,
  Icon: Handshake,
}

const activationSignals = [
  { label: ui.align, Icon: Handshake },
  { label: ui.communicate, Icon: MessageCircleMore },
  { label: ui.iterate, Icon: Sparkles },
]

const projectLayer = projects.map((project) => ({
  ...project,
  label: project.title,
  detail: project.summary,
  Icon: {
    '01': Network,
    '02': BrainCircuit,
    '03': Waypoints,
    '04': MessageCircleMore,
    '05': Rocket,
  }[project.id] ?? GitBranch,
}))

const technologyIcons = {
  PostgreSQL: Database,
  REST: ServerCog,
  Docker: Container,
  React: Blocks,
  Python: Code2,
  Django: ServerCog,
  Tailwind: Sparkles,
  'AI/ML': BrainCircuit,
  'Applied AI': BrainCircuit,
  'LLM API': BrainCircuit,
  'Knowledge Graphs': Network,
  Web: Network,
  RAG: SearchCode,
  'Semantic Search': SearchCode,
  Transformers: BrainCircuit,
  NLP: MessageCircleMore,
  'Reinforcement Learning': BrainCircuit,
  'OpenAI Gym': Gamepad2,
  Optimization: Cpu,
  'Computer Vision': Eye,
  'Raspberry Pi': Cpu,
  YOLOv3: ScanEye,
}

function curveToOutput(start, end) {
  const verticalDistance = Math.max(0, end.y - start.y)
  const control = Math.min(110, Math.max(54, verticalDistance * 0.42))
  return `M ${start.x} ${start.y} C ${start.x} ${start.y + control}, ${end.x} ${end.y - control}, ${end.x} ${end.y}`
}

function curveThrough(start, end) {
  const isSameRow = Math.abs(start.y - end.y) < 6
  const targetY = isSameRow ? start.y : end.y
  const direction = end.x >= start.x ? 1 : -1
  const control = Math.max(28, Math.abs(end.x - start.x) * 0.52)
  return `M ${start.x} ${start.y} C ${start.x + direction * control} ${start.y}, ${end.x - direction * control} ${targetY}, ${end.x} ${targetY}`
}

function curveVertical(start, end) {
  const dy = Math.max(10, end.y - start.y)
  const control = Math.min(65, Math.max(18, dy * 0.46))
  return `M ${start.x} ${start.y} C ${start.x} ${start.y + control}, ${end.x} ${end.y - control}, ${end.x} ${end.y}`
}

function LayerNode({ item, activeId, onPreview, onSelect, nodeRef }) {
  const Icon = item.Icon
  const isActive = activeId === item.id
  const toolNames = item.showTopics ? item.topics.join(' · ') : null

  return (
    <button
      ref={nodeRef}
      type="button"
      className={`layer-node${isActive ? ' is-active' : ''}`}
      aria-label={toolNames ? `${item.label}, ${item.topics.join(', ')}` : item.label}
      aria-expanded={isActive}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') onPreview(item) }}
      onPointerLeave={() => onPreview(null)}
      onFocus={() => onPreview(item)}
      onBlur={() => onPreview(null)}
      onClick={() => onSelect(item)}
    >
      <span className="layer-node-icon">
        <Icon aria-hidden="true" size={18} strokeWidth={1.7} />
      </span>
      <span className="layer-node-copy">
        <strong>{item.label}</strong>
        {toolNames && <small className="layer-node-tools">{toolNames}</small>}
      </span>
      {isActive && (
        <span className="skill-node-tooltip" role="status">
          <small>{item.tooltipLabel ?? ui.knowledge}</small>
          <strong>{item.label}</strong>
          <span>{item.detail}</span>
          {!toolNames && (
            <span className="skill-topics-row">
              {item.topics.map((topic) => (
                <span className="skill-topic-chip" key={topic}>{topic}</span>
              ))}
            </span>
          )}
        </span>
      )}
    </button>
  )
}

function ProjectCard({ item }) {
  const Icon = item.Icon

  return (
    <article className="project-card">
      <header>
        <span className="project-card-icon">
          <Icon aria-hidden="true" size={22} strokeWidth={1.7} />
        </span>
        <small>{item.id} / {item.period}</small>
      </header>
      <div className="project-card-copy">
        <span>{item.type}</span>
        <h3>{item.label}</h3>
        <p>{item.detail}</p>
        <div className="project-card-contribution">
          <small>{ui.contribution}</small>
          <p>{item.contribution}</p>
        </div>
      </div>
      <footer>
        {item.stack.map((technology) => {
          const TechnologyIcon = technologyIcons[technology] ?? Code2
          const languageMark = { TypeScript: ui.tsMark, Python: ui.pythonMark, JavaScript: ui.jsMark }[technology]
          return (
            <span
              className={`tech-badge ${languageMark ? 'tech-badge-language' : ''}`}
              data-technology={technology}
              aria-label={technology}
              title={technology}
              key={technology}
            >
              {languageMark ? <b aria-hidden="true">{languageMark}</b> : <TechnologyIcon aria-hidden="true" size={15} strokeWidth={1.75} />}
            </span>
          )
        })}
      </footer>
    </article>
  )
}

export default function LinearLayerStage() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [previewItem, setPreviewItem] = useState(null)
  const activeItem = previewItem ?? selectedItem
  const [diagram, setDiagram] = useState({ width: 0, height: 0, paths: [] })
  const mapRef = useRef(null)
  const nodeRefs = useRef({})

  const handleSelect = (item) => {
    setSelectedItem((current) => current === item ? null : item)
    setPreviewItem(null)
  }

  useEffect(() => {
    const handleDocumentClick = (event) => {
      const node = event.target.closest?.('.layer-node, .activation-gate')
      if (!node || !mapRef.current?.contains(node)) {
        setSelectedItem(null)
        setPreviewItem(null)
      }
    }
    document.addEventListener('click', handleDocumentClick)
    return () => document.removeEventListener('click', handleDocumentClick)
  }, [])

  useLayoutEffect(() => {
    const map = mapRef.current
    if (!map) return undefined

    let animationFrame

    const measure = () => {
      const mapBounds = map.getBoundingClientRect()
      const mapWidth = map.clientWidth
      const mapHeight = map.clientHeight
      if (!mapBounds.width || !mapBounds.height || !mapWidth || !mapHeight) return

      const scaleX = mapBounds.width / mapWidth
      const scaleY = mapBounds.height / mapHeight

      const pointFor = (id, edge = 'center', offsetY = 0) => {
        const node = nodeRefs.current[id]
        if (!node) return null
        const bounds = node.getBoundingClientRect()
        let x = bounds.left - mapBounds.left + bounds.width / 2
        let y = bounds.top - mapBounds.top + bounds.height / 2

        if (edge === 'left') x = bounds.left - mapBounds.left
        else if (edge === 'right') x = bounds.right - mapBounds.left
        else if (edge === 'top') y = bounds.top - mapBounds.top
        else if (edge === 'bottom') y = bounds.bottom - mapBounds.top

        return {
          x: x / scaleX,
          y: y / scaleY + offsetY,
        }
      }

      const isMobile = window.innerWidth <= 980
      const paths = []

      if (isMobile) {
        // Mobile & Tab vertical neural layout
        const foundationOutputs = foundationLayer.map((item) => ({ id: item.id, point: pointFor(item.id, 'bottom') }))
        const toolInputs = toolsLayer.map((item) => ({ id: item.id, point: pointFor(item.id, 'top') }))
        const toolOutputs = toolsLayer.map((item) => ({ id: item.id, point: pointFor(item.id, 'bottom') }))
        const activationInput = pointFor(activation.id, 'top')

        if (foundationOutputs.every(({ point }) => point) && toolInputs.every(({ point }) => point)) {
          foundationOutputs.forEach(({ id: sourceId, point: start }) => {
            toolInputs.forEach(({ id: targetId, point: end }) => paths.push({
              id: `${sourceId}-${targetId}`,
              source: sourceId,
              target: targetId,
              related: [sourceId, targetId],
              kind: 'rail',
              isVertical: true,
              d: curveVertical(start, end),
            }))
          })
        }

        if (toolOutputs.every(({ point }) => point) && activationInput) {
          toolOutputs.forEach(({ id, point }) => paths.push({
            id: `${id}-activation`,
            source: id,
            target: activation.id,
            related: [id, activation.id],
            kind: 'rail',
            isVertical: true,
            d: curveVertical(point, activationInput),
          }))
        }

        const outputStart = pointFor(activation.id, 'bottom')
        const outputEnd = pointFor('project-output', 'top')
        if (outputStart && outputEnd) {
          paths.push({
            id: 'activation-project-output',
            source: activation.id,
            target: 'project-output',
            related: [activation.id],
            outputConnection: true,
            kind: 'output',
            isVertical: true,
            d: curveToOutput(outputStart, outputEnd),
          })
        }
      } else {
        // Desktop horizontal neural network layout (exact original calculation)
        const foundationOutputs = foundationLayer.map((item) => ({ id: item.id, point: pointFor(item.id, 'right') }))
        const toolInputs = toolsLayer.map((item) => ({ id: item.id, point: pointFor(item.id, 'left') }))
        const toolOutputs = toolsLayer.map((item) => ({ id: item.id, point: pointFor(item.id, 'right') }))
        const activationInput = pointFor(activation.id, 'left')

        if (foundationOutputs.every(({ point }) => point) && toolInputs.every(({ point }) => point)) {
          foundationOutputs.forEach(({ id: sourceId, point: start }) => {
            toolInputs.forEach(({ id: targetId, point: end }) => paths.push({
              id: `${sourceId}-${targetId}`,
              source: sourceId,
              target: targetId,
              related: [sourceId, targetId],
              kind: 'rail',
              isVertical: false,
              d: curveThrough(start, end),
            }))
          })
        }

        if (toolOutputs.every(({ point }) => point) && activationInput) {
          toolOutputs.forEach(({ id, point }) => paths.push({
            id: `${id}-activation`,
            source: id,
            target: activation.id,
            related: [id, activation.id],
            kind: 'rail',
            isVertical: false,
            d: curveThrough(point, activationInput),
          }))
        }

        const outputStart = pointFor(activation.id, 'bottom')
        const outputEnd = pointFor('project-output', 'top')
        if (outputStart && outputEnd) {
          paths.push({
            id: 'activation-project-output',
            source: activation.id,
            target: 'project-output',
            related: [activation.id],
            outputConnection: true,
            kind: 'output',
            isVertical: false,
            d: curveToOutput(outputStart, outputEnd),
          })
        }
      }

      setDiagram({ width: mapWidth, height: mapHeight, paths })
    }

    const scheduleMeasure = () => {
      window.cancelAnimationFrame(animationFrame)
      animationFrame = window.requestAnimationFrame(measure)
    }

    const resizeObserver = new ResizeObserver(scheduleMeasure)
    resizeObserver.observe(map)
    Object.values(nodeRefs.current).forEach((node) => node && resizeObserver.observe(node))
    document.fonts?.ready.then(scheduleMeasure)
    scheduleMeasure()

    return () => {
      window.cancelAnimationFrame(animationFrame)
      resizeObserver.disconnect()
    }
  }, [])

  const registerNode = (id) => (node) => {
    if (node) nodeRefs.current[id] = node
  }

  return (
    <>
      <StageHeading
        kicker={ui.kicker}
        title={ui.title}
        accent={ui.accent}
        description={ui.description}
      />

      <section className="linear-system" data-reveal aria-label={ui.region}>
        <div
          className="linear-map"
          ref={mapRef}
          onKeyDown={(event) => {
            if (event.key === 'Escape') handleSelect(null)
          }}
        >
          {diagram.width > 0 && (
            <svg
              className="linear-connections"
              viewBox={`0 0 ${diagram.width} ${diagram.height}`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="layer-link" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#39728a" stopOpacity=".7" />
                  <stop offset=".5" stopColor="#756c91" stopOpacity=".75" />
                  <stop offset="1" stopColor="#39728a" stopOpacity=".8" />
                </linearGradient>
                <linearGradient id="layer-link-vertical" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#39728a" stopOpacity=".7" />
                  <stop offset=".5" stopColor="#756c91" stopOpacity=".75" />
                  <stop offset="1" stopColor="#39728a" stopOpacity=".8" />
                </linearGradient>
                <linearGradient id="layer-link-active" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#FF7517" />
                  <stop offset=".5" stopColor="#c65f55" />
                  <stop offset="1" stopColor="#39728a" />
                </linearGradient>
                <filter id="neural-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#39728a" floodOpacity="0.4" />
                </filter>
                <filter id="neural-glow-active" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#FF7517" floodOpacity="0.6" />
                </filter>
              </defs>
              {diagram.paths.map((path) => {
                const active = activeItem && (
                  activeItem.id === activation.id || path.related?.includes(activeItem.id)
                )
                return (
                  <g
                    className={`${active ? 'is-active ' : ''}is-${path.kind} ${path.isVertical ? 'is-vertical' : 'is-horizontal'}`}
                    key={path.id}
                  >
                    <path
                      d={path.d}
                      vectorEffect="non-scaling-stroke"
                      filter={active ? 'url(#neural-glow-active)' : undefined}
                    />
                    {active && [0, 1].map((i) => (
                      <rect
                        className="data-packet"
                        key={`packet-${path.id}-${i}`}
                        width="7"
                        height="7"
                        rx="1"
                        fill="none"
                        stroke="var(--blue, #39728a)"
                        strokeWidth="1.5"
                        x="-3.5"
                        y="-3.5"
                      >
                        <animateMotion
                          dur="1.6s"
                          repeatCount="indefinite"
                          begin={`${i * 0.8}s`}
                          path={path.d}
                          rotate="auto"
                        />
                        <animate
                          attributeName="opacity"
                          values="0;1;1;1;0"
                          keyTimes="0;0.05;0.5;0.9;1"
                          dur="1.6s"
                          repeatCount="indefinite"
                          begin={`${i * 0.8}s`}
                        />
                      </rect>
                    ))}
                  </g>
                )
              })}
            </svg>
          )}

          <div className="linear-grid">
            <section className="linear-layer" aria-label={ui.foundations}>
              <header><span>01</span>{ui.foundations}</header>
              <div className="layer-stack">
                {foundationLayer.map((item) => (
                  <LayerNode
                    key={item.id}
                    item={item}
                    activeId={activeItem?.id}
                    onPreview={setPreviewItem}
                    onSelect={handleSelect}
                    nodeRef={registerNode(item.id)}
                  />
                ))}
              </div>
            </section>

            <section className="linear-layer" aria-label={ui.toolsLabel}>
              <header><span>02</span>{ui.tools}</header>
              <div className="layer-stack layer-stack-tools">
                {toolsLayer.map((item) => (
                  <LayerNode
                    key={item.id}
                    item={item}
                    activeId={activeItem?.id}
                    onPreview={setPreviewItem}
                    onSelect={handleSelect}
                    nodeRef={registerNode(item.id)}
                  />
                ))}
              </div>
            </section>

            <section className="linear-activation" aria-label={ui.collaboration}>
              <header><span>03</span>{ui.collaboration}</header>
              <button
                ref={registerNode(activation.id)}
                type="button"
                className={activeItem?.id === activation.id ? 'activation-gate is-active' : 'activation-gate'}
                onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPreviewItem(activation) }}
                onPointerLeave={() => setPreviewItem(null)}
                onFocus={() => setPreviewItem(activation)}
                onBlur={() => setPreviewItem(null)}
                onClick={() => handleSelect(activation)}
              >
                <span className="activation-port" aria-hidden="true" />
                <span className="activation-gate-core"><Handshake size={25} strokeWidth={1.6} /></span>
                <strong>{ui.teamTitle}</strong>
                <span className="activation-signals">
                  {activationSignals.map(({ label, Icon }) => (
                    <i key={label}><Icon size={14} />{label}</i>
                  ))}
                </span>
              </button>
            </section>

            <section className="linear-layer linear-layer-output" aria-label={ui.outputLabel}>
              <header ref={registerNode('project-output')}><span>04</span>{ui.projects}</header>
              <div className="project-grid">
                {projectLayer.map((project) => (
                  <ProjectCard item={project} key={project.id} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  )
}
