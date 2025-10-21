import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section class="hero">
      <div class="conteudo">
        <h1>Experimente o Novo Porsche 911 Turbo S</h1>
        <p>
          O equilíbrio perfeito entre potência bruta e elegância moderna. Um ícone que redefine a
          performance.
        </p>
        <a href="#configurar" class="botao">Configurar agora</a>
      </div>
    </section>
  `,
  styleUrls: ['./hero.css'],
})
export class HeroComponent {}
