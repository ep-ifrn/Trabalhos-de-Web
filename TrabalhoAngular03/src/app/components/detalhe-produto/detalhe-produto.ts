import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProdutoService, Produto } from '../../services/produto';

@Component({
  selector: 'app-detalhe-produto',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detalhe-produto.html'
})
export class DetalheProduto implements OnInit {
  private route = inject(ActivatedRoute);
  private produtoService = inject(ProdutoService);
  produto = signal<Produto | undefined>(undefined);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.produtoService.getProdutoPorId(id).subscribe({
        next: (dados: Produto) => this.produto.set(dados),
        error: (erro: any) => console.error('Erro ao buscar detalhes:', erro)
      });
    }
  }
}