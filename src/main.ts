import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app/app';
import { HomeComponent }           from './app/home-component/home-component';
import { ProdutoComponent }        from './app/produto-component/produto-component';
import { ProdutoDetalheComponent } from './app/produto-detalhe-component/produto-detalhe-component';
import { SobreComponent }          from './app/sobre-component/sobre-component';

bootstrapApplication(App, {
  providers: [
    provideRouter([
      { path: 'home',                component: HomeComponent },
      { path: 'produtos',            component: ProdutoComponent },
      { path: 'produto-detalhe/:id', component: ProdutoDetalheComponent },
      { path: 'sobre',               component: SobreComponent },
      { path: '',                    redirectTo: 'home', pathMatch: 'full' },
    ]),
  ],
});
