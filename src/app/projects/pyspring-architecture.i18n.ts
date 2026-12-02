import { pendingTranslation } from '../i18n/pending-translation';
import { Localized } from '../i18n/language';

const en = {
  diagramLabel: 'Architecture diagram of the PySpring framework core',
  applicationCodeTitle: 'APPLICATION CODE',
  bootstrapAppSub: 'app-config · lifecycle',
  classScannerTitle: 'Class scanner',
  classScannerSub: 'AST scan · import',
  applicationRegistryTitle: 'Application registry',
  applicationRegistrySub: 'Routes · listeners',
  bootstrapTitle: 'BOOTSTRAP',
  iocContainerTitle: 'IOC CONTAINER · APPLICATION CONTEXT',
  componentManagerTitle: 'Component manager',
  componentManagerSub: 'Singleton · prototype',
  beanManagerTitle: 'Bean manager',
  beanManagerSub: 'create* factories',
  propertiesManagerTitle: 'Properties manager',
  propertiesManagerSub: 'JSON · YAML · env vars',
  fieldInjectorTitle: 'Field injector',
  fieldInjectorSub: 'Annotations · qualifiers',
  iocAnnotationResolve: 'Abstract types resolve to a single implementation, or an explicit qualifier.',
  iocAnnotationLifecycle: 'Lifecycle hooks: post_construct on startup, pre_destroy on shutdown.',
  webRuntimeTitle: 'WEB RUNTIME',
  routeMetadataTitle: 'Route metadata',
  fastApiRoutersTitle: 'FastAPI routers',
  fastApiRoutersSub: 'Bound controller methods',
  uvicornTitle: 'Uvicorn ASGI server',
  uvicornSub: 'HTTP entry point',
  webAnnotationMiddleware: 'Ordered Starlette middleware wraps every request.',
  webAnnotationOpenApi: 'FastAPI generates OpenAPI and Swagger UI from forwarded route metadata.',
  eventSystemTitle: 'EVENT SYSTEM',
  publisherTitle: 'Publisher',
  workerThreadTitle: 'Worker thread',
  workerThreadSub: 'Queue consumer',
  eventAnnotationSequential: 'Listeners registered with @EventListener run sequentially,',
  eventAnnotationIsolation: 'off the request thread, isolating publishers from handlers.',
  scanEdge: 'scan',
  registerEdge: 'register',
  noteLine1: 'Starter modules contribute components, beans, properties, and controllers',
  noteLine2: 'through Python entry points, extending the container without touching the core'
};

export type PySpringArchitectureLabels = typeof en;

const zhTW: PySpringArchitectureLabels = pendingTranslation(en);

export const PYSPRING_ARCHITECTURE_LABELS: Localized<PySpringArchitectureLabels> = { en, 'zh-TW': zhTW };
