import { Component, inject, signal } from '@angular/core';
import { DatePipe, SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AgendamentoService } from '../../services/agendamento-service';
import { Agendamento } from '../../models/agendamento';
import { IniciaisPipe } from '../../shared/iniciais-pipe';
import { RotuloPipe } from '../../shared/rotulo-pipe';

@Component({
  imports: [RouterLink, DatePipe, SlicePipe, IniciaisPipe, RotuloPipe],
  selector: 'app-agendamento-list',
  styleUrl: './agendamento-list.scss',
  templateUrl: './agendamento-list.html',
})
export class AgendamentoList {
  agServ = inject(AgendamentoService);

  agendamentos = signal<Agendamento[]>([]);
  buscando = signal<boolean>(true);
  erro = signal('');

  constructor() {
    this.buscaAgendamentos();
  }

  buscaAgendamentos() {
    this.buscando.set(true);
    this.erro.set('');

    this.agServ.buscaAgendamentos().subscribe({
      next: (agenda) => {
        console.log(agenda)
        this.agendamentos.set(agenda);
        this.buscando.set(false);
      },
      error: (erro) => {
        console.error(erro);
        this.buscando.set(false); // sem isso o esqueleto ficaria na tela para sempre
        this.erro.set('Verifique sua conexão e tente novamente.');
      },
    });
  }

  remover(id: number) {
    if (!confirm('Remover este agendamento? Essa ação não pode ser desfeita.')) return;

    this.agServ.removeAgendamentoId(id).subscribe({
      next: () => {
        alert('Removido com sucesso!');
        this.buscaAgendamentos();
      },
      error: (erro) => {
        console.error(erro);
      },
    });
  }
}
