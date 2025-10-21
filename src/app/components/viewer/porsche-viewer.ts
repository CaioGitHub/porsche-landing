import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild
} from '@angular/core';
import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  DirectionalLight,
  AmbientLight,
  Object3D,
  Group
} from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-porsche-viewer',
  standalone: true,
  template: `<canvas #canvas></canvas>`,
  styleUrls: ['./porsche-viewer.css']
})
export class PorscheViewer implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private scene = new Scene();
  private camera!: PerspectiveCamera;
  private renderer!: WebGLRenderer;
  private model?: Object3D;
  private pivot = new Group();

  ngAfterViewInit(): void {
    gsap.registerPlugin(ScrollTrigger);
    this.initScene();
    this.loadModel();
    this.animate();
  }

  ngOnDestroy() {
    this.renderer.dispose();
  }

  private initScene() {
    const canvas = this.canvasRef.nativeElement;
    this.camera = new PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 0, 3);

    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);

    const ambient = new AmbientLight(0xffffff, 1.5);
    const light = new DirectionalLight(0xffffff, 2);
    light.position.set(5, 5, 10);
    this.scene.add(ambient, light);

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  private loadModel() {
    const loader = new GLTFLoader();
    loader.load(
      'assets/models/porsche.glb',
      (gltf: GLTF) => {
        this.model = gltf.scene;
        this.model.scale.setScalar(50);

        // 🚗 Exibição de perfil (horizontal)
        this.model.rotation.set(0, Math.PI / 2, 0); // 90° → carro de lado, perfil perfeito

        // 👇 Monta a hierarquia: pivot (y) -> model (x)
        this.pivot.add(this.model);
        this.scene.add(this.pivot);

        // 🔧 Ajuste leve na posição para centralizar na tela
        this.model.position.set(0, -0.25, 0);

        this.setupScrollAnimations();
      },
      undefined,
      (error: unknown) => console.error('❌ Erro ao carregar modelo:', error)
    );
  }

  private setupScrollAnimations() {
    if (!this.model) return;

    const sections = document.querySelectorAll('.porsche-step');

    sections.forEach((section, index) => {
      const rotationY = (index + 1) * Math.PI * -0.35; // ajuste o fator à vontade
      gsap.to(this.pivot.rotation, {
        y: rotationY,            // 🔄 só o eixo Y (horizontal)
        ease: 'power2.inOut',
        overwrite: false,        // não sobrescreve o x do modelo
        scrollTrigger: {
          trigger: section,
          start: 'top center',
          end: 'bottom center',
          scrub: true
        }
      });
    });
  }

  private animate = () => {
    requestAnimationFrame(this.animate);
    this.renderer.render(this.scene, this.camera);
  };
}
