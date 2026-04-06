import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Produto } from '../Produto.model';

@Component({
  selector: 'app-produto-detalhe',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  templateUrl: './produto-detalhe-component.html',
  styleUrls: ['./produto-detalhe-component.css'],
})
export class ProdutoDetalheComponent implements OnInit {
  produto: Produto | undefined;

  private catalogo: Produto[] = [
    { id: 1, nome: 'Headphone Pro X',        preco: 349.90,  descricao: 'Som imersivo com cancelamento de ruído ativo.',          emEstoque: true  },
    { id: 2, nome: 'Teclado Mecânico Z',      preco: 289.00,  descricao: 'Switches tácteis, retroiluminação RGB completa.',        emEstoque: true  },
    { id: 3, nome: 'Mouse Gamer Volt',        preco: 179.90,  descricao: '16000 DPI, 7 botões programáveis.',                      emEstoque: false },
    { id: 4, nome: 'Monitor 27" QHD',         preco: 1299.00, descricao: 'Painel IPS 165Hz, 1ms, HDR400.',                         emEstoque: true  },
    { id: 5, nome: 'Webcam 4K Ultra',         preco: 499.00,  descricao: 'Autofoco rápido, microfone duplo com redução de ruído.',  emEstoque: false },
    { id: 6, nome: 'Hub USB-C 7 em 1',        preco: 149.90,  descricao: 'HDMI 4K, 3× USB-A, SD, PD 100W.',                       emEstoque: true  },
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.catalogo.find((p) => p.id === id);
  }
}
