import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProdutoService, Produto } from '../../services/produto';

@Component({
  selector: 'app-lista-produtos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-produtos.html'
})
export class ListaProdutos implements OnInit {
  private produtoService = inject(ProdutoService);
  produtos = signal<Produto[]>([]);

  ngOnInit(): void {
    this.produtoService.getProdutos().subscribe({
      next: (dados: Produto[]) => this.produtos.set(dados),
      error: (erro: any) => console.error('Erro ao buscar produtos:', erro)
    });
  }
}