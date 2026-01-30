import { LitElement, css, html, type TemplateResult } from 'lit';
import { customElement } from 'lit/decorators.js';

import '@babylonjs/inspector';
import {
  Engine,
  Scene,
  Vector3,
  HemisphericLight,
  MeshBuilder,
  StandardMaterial,
  Color3,
  FreeCamera,
} from '@babylonjs/core';

@customElement('home-page')
export class HomePage extends LitElement {
  private _engine!: Engine;
  private _scene!: Scene;

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('resize', this._handleResize.bind(this));
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener('resize', this._handleResize);
    this._engine.dispose();
  }

  firstUpdated(): void {
    this._initBabylon();
  }

  private get _gameCanvas(): HTMLCanvasElement | null {
    return this.renderRoot?.querySelector('#gameCanvas') ?? null;
  }

  private _initBabylon(): void {
    if (!this._gameCanvas) {
      return;
    }

    this._engine = new Engine(this._gameCanvas, true);
    this._scene = new Scene(this._engine);

    // Setup Camera
    const camera = new FreeCamera(
      'camera1',
      new Vector3(0, 5, -10),
      this._scene
    );
    camera.setTarget(Vector3.Zero());
    camera.attachControl(this._gameCanvas, true);

    // Setup lighting and sphere
    new HemisphericLight('light1', new Vector3(1, 1, 0), this._scene);
    const sphere = MeshBuilder.CreateSphere(
      'sphere',
      { diameter: 2, segments: 32 },
      this._scene
    );
    sphere.position.y = 1;

    // Setup ground
    const groundMaterial = new StandardMaterial('Ground Material', this._scene);
    groundMaterial.diffuseColor = Color3.Red();
    const ground = MeshBuilder.CreateGround(
      'ground',
      { width: 6, height: 6 },
      this._scene
    );
    ground.material = groundMaterial;

    // Start render loop
    this._engine.runRenderLoop(() => {
      this._scene.render();
    });
  }

  private _handleResize(): void {
    this._engine?.resize();
  }

  render(): TemplateResult {
    return html`<canvas id="gameCanvas"></canvas>`;
  }

  static styles = css`
    :host {
      width: 100vw;
      height: 100vh;
    }

    #gameCanvas {
      width: 100%;
      height: 100%;
      outline: none;
    }
  `;
}
declare global {
  interface HTMLElementTagNameMap {
    'home-page': HomePage;
  }
}
