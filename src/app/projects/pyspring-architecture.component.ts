import { Component } from '@angular/core';
import { injectLocalized } from '../i18n/inject-localized';
import { PYSPRING_ARCHITECTURE_LABELS } from './pyspring-architecture.i18n';

/** Core runtime architecture verified from the pyspring-core repository. */
@Component({
  selector: 'app-pyspring-architecture',
  standalone: true,
  template: `
    <svg
      class="diagram"
      viewBox="0 0 980 560"
      role="img"
      [attr.aria-label]="t().diagramLabel"
    >
      <defs>
        <marker id="ps-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" class="arrow-head" />
        </marker>
      </defs>

      <!-- Application code -->
      <rect class="boundary" x="24" y="28" width="212" height="222" rx="14" />
      <text class="boundary-title" x="42" y="52">{{ t().applicationCodeTitle }}</text>

      <rect class="box" x="42" y="68" width="176" height="34" rx="8" />
      <text class="title" x="130" y="90">Component</text>

      <rect class="box" x="42" y="110" width="176" height="34" rx="8" />
      <text class="title" x="130" y="132">RestController</text>

      <rect class="box" x="42" y="152" width="176" height="34" rx="8" />
      <text class="title" x="130" y="174">Properties · BeanCollection</text>

      <rect class="box" x="42" y="194" width="176" height="34" rx="8" />
      <text class="title" x="130" y="216">Middleware · Starter</text>

      <!-- Bootstrap -->
      <rect class="boundary accent-boundary" x="286" y="28" width="222" height="222" rx="14" />
      <text class="boundary-title accent-text" x="304" y="52">{{ t().bootstrapTitle }}</text>

      <rect class="box accent" x="304" y="68" width="186" height="58" rx="9" />
      <text class="title" x="397" y="92">PySpringApplication</text>
      <text class="sub" x="397" y="110">{{ t().bootstrapAppSub }}</text>

      <rect class="box" x="304" y="140" width="186" height="46" rx="9" />
      <text class="title" x="397" y="162">{{ t().classScannerTitle }}</text>
      <text class="sub" x="397" y="178">{{ t().classScannerSub }}</text>

      <rect class="box" x="304" y="196" width="186" height="46" rx="9" />
      <text class="title" x="397" y="218">{{ t().applicationRegistryTitle }}</text>
      <text class="sub" x="397" y="234">{{ t().applicationRegistrySub }}</text>

      <!-- IoC container -->
      <rect class="boundary accent-boundary" x="558" y="28" width="398" height="222" rx="14" />
      <text class="boundary-title accent-text" x="576" y="52">{{ t().iocContainerTitle }}</text>

      <rect class="box accent" x="576" y="68" width="176" height="58" rx="9" />
      <text class="title" x="664" y="92">{{ t().componentManagerTitle }}</text>
      <text class="sub" x="664" y="110">{{ t().componentManagerSub }}</text>

      <rect class="box" x="764" y="68" width="176" height="58" rx="9" />
      <text class="title" x="852" y="92">{{ t().beanManagerTitle }}</text>
      <text class="sub" x="852" y="110">{{ t().beanManagerSub }}</text>

      <rect class="box" x="576" y="140" width="176" height="58" rx="9" />
      <text class="title" x="664" y="164">{{ t().propertiesManagerTitle }}</text>
      <text class="sub" x="664" y="182">{{ t().propertiesManagerSub }}</text>

      <rect class="box accent" x="764" y="140" width="176" height="58" rx="9" />
      <text class="title" x="852" y="164">{{ t().fieldInjectorTitle }}</text>
      <text class="sub" x="852" y="182">{{ t().fieldInjectorSub }}</text>

      <text class="annotation" x="576" y="224">{{ t().iocAnnotationResolve }}</text>
      <text class="annotation" x="576" y="240">{{ t().iocAnnotationLifecycle }}</text>

      <!-- Web runtime -->
      <rect class="boundary" x="24" y="292" width="560" height="152" rx="14" />
      <text class="boundary-title" x="42" y="316">{{ t().webRuntimeTitle }}</text>

      <rect class="box" x="42" y="332" width="160" height="58" rx="9" />
      <text class="title" x="122" y="356">{{ t().routeMetadataTitle }}</text>
      <text class="sub" x="122" y="374">&#64;GetMapping · &#64;PostMapping</text>

      <rect class="box accent" x="216" y="332" width="160" height="58" rx="9" />
      <text class="title" x="296" y="356">{{ t().fastApiRoutersTitle }}</text>
      <text class="sub" x="296" y="374">{{ t().fastApiRoutersSub }}</text>

      <rect class="box" x="390" y="332" width="176" height="58" rx="9" />
      <text class="title" x="478" y="356">{{ t().uvicornTitle }}</text>
      <text class="sub" x="478" y="374">{{ t().uvicornSub }}</text>

      <text class="annotation" x="42" y="414">{{ t().webAnnotationMiddleware }}</text>
      <text class="annotation" x="42" y="430">{{ t().webAnnotationOpenApi }}</text>

      <!-- Event system -->
      <rect class="boundary" x="608" y="292" width="348" height="152" rx="14" />
      <text class="boundary-title" x="626" y="316">{{ t().eventSystemTitle }}</text>

      <rect class="box" x="626" y="332" width="142" height="58" rx="9" />
      <text class="title" x="697" y="356">{{ t().publisherTitle }}</text>
      <text class="sub" x="697" y="374">publish(event)</text>

      <rect class="box accent" x="790" y="332" width="148" height="58" rx="9" />
      <text class="title" x="864" y="356">{{ t().workerThreadTitle }}</text>
      <text class="sub" x="864" y="374">{{ t().workerThreadSub }}</text>

      <text class="annotation" x="626" y="414">{{ t().eventAnnotationSequential }}</text>
      <text class="annotation" x="626" y="430">{{ t().eventAnnotationIsolation }}</text>

      <!-- Connections -->
      <path class="link" d="M236 139 H286" marker-end="url(#ps-arrow)" />
      <text class="edge-label" x="261" y="130">{{ t().scanEdge }}</text>

      <path class="link" d="M508 139 H558" marker-end="url(#ps-arrow)" />
      <text class="edge-label" x="533" y="130">{{ t().registerEdge }}</text>

      <path class="link" d="M397 250 V292 H122 V332" marker-end="url(#ps-arrow)" />
      <path class="link accent-link" d="M852 250 V292 H697 V332" marker-end="url(#ps-arrow)" />

      <path class="link" d="M202 361 H216" marker-end="url(#ps-arrow)" />
      <path class="link" d="M376 361 H390" marker-end="url(#ps-arrow)" />
      <path class="link" d="M768 361 H790" marker-end="url(#ps-arrow)" />

      <!-- Extension note -->
      <rect class="note" x="24" y="480" width="932" height="46" rx="10" />
      <text class="note-text" x="490" y="502">{{ t().noteLine1 }}</text>
      <text class="note-text" x="490" y="518">{{ t().noteLine2 }}</text>
    </svg>
  `,
  styles: [`
    .diagram {
      display: block;
      width: 100%;
      height: auto;
    }

    .boundary {
      fill: color-mix(in oklab, var(--color-base-content) 3%, transparent);
      stroke: color-mix(in oklab, var(--color-base-content) 20%, transparent);
      stroke-width: 1;
      stroke-dasharray: 6 5;
    }

    .accent-boundary {
      fill: color-mix(in oklab, var(--color-primary) 4%, transparent);
      stroke: color-mix(in oklab, var(--color-primary) 30%, transparent);
    }

    .boundary-title {
      fill: color-mix(in oklab, var(--color-base-content) 68%, transparent);
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.09em;
    }

    .accent-text {
      fill: var(--color-primary);
    }

    .box {
      fill: color-mix(in oklab, var(--color-base-100) 92%, transparent);
      stroke: color-mix(in oklab, var(--color-base-content) 18%, transparent);
      stroke-width: 1;
    }

    .box.accent {
      fill: color-mix(in oklab, var(--color-primary) 9%, transparent);
      stroke: color-mix(in oklab, var(--color-primary) 52%, transparent);
    }

    .title {
      fill: var(--color-base-content);
      font-size: 12px;
      font-weight: 700;
      text-anchor: middle;
    }

    .sub {
      fill: color-mix(in oklab, var(--color-base-content) 64%, transparent);
      font-size: 10.5px;
      text-anchor: middle;
    }

    .annotation {
      fill: color-mix(in oklab, var(--color-base-content) 62%, transparent);
      font-size: 10.5px;
    }

    .note {
      fill: color-mix(in oklab, var(--color-primary) 7%, transparent);
      stroke: color-mix(in oklab, var(--color-primary) 22%, transparent);
      stroke-width: 1;
    }

    .note-text {
      fill: color-mix(in oklab, var(--color-base-content) 70%, transparent);
      font-size: 10.5px;
      font-weight: 600;
      text-anchor: middle;
    }

    .link {
      fill: none;
      stroke: color-mix(in oklab, var(--color-base-content) 42%, transparent);
      stroke-width: 1.5;
    }

    .accent-link {
      stroke: color-mix(in oklab, var(--color-primary) 68%, transparent);
    }

    .arrow-head {
      fill: color-mix(in oklab, var(--color-base-content) 56%, transparent);
    }

    .edge-label {
      fill: color-mix(in oklab, var(--color-base-content) 58%, transparent);
      font-size: 9.5px;
      text-anchor: middle;
    }
  `]
})
export class PySpringArchitectureComponent {
  protected readonly t = injectLocalized(PYSPRING_ARCHITECTURE_LABELS);
}
