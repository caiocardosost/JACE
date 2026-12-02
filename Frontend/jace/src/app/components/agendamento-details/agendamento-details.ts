import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AgendamentoService } from '../../services/agendamento-service';
import { Paciente } from '../../models/paciente';
import { Agendamento } from '../../models/agendamento';
import { PacienteService } from '../../services/paciente-service';
import { ProfissionalService } from '../../services/profissional-service';
import { ProcedimentoService } from '../../services/procedimento-service';
import { Procedimento } from '../../models/procedimento';
import { Profissional } from '../../models/profissional';

@Component({
  imports: [],
  selector: 'app-agendamento-details',
  styleUrl: './agendamento-details.scss',
  templateUrl: './agendamento-details.html',
})
export class AgendamentoDetails {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private agServ = inject(AgendamentoService);
  private pacServ = inject(PacienteService);
  private proServ = inject(ProfissionalService);
  private procServ = inject(ProcedimentoService);

  // Tudo que muda depois de uma chamada à API (ou que o HTML exibe) é signal
  agendamento = signal<Agendamento>(new Agendamento()); //agendamento a ser salvo
  paciente = signal<Paciente>(new Paciente()); //paciente a ser salvo no agendamento
  pacientesCadastrados = signal<Paciente[]>([]); // recebe os pacientes da api
  profissional = signal<Profissional>(new Profissional()); // profissional a ser salvo na api
  profissionaisCadastrados = signal<Profissional[]>([]); // recebe profissionais da api
  procedimentos = signal<Procedimento[]>([]); // procedimentos a serem salvos na api
  procedimentosCadastrados = signal<Procedimento[]>([]); // recebe lista de procedimentos da api
  modoEdicao = signal(false);
  carregando = signal(true);
  salvando = signal(false);
  erroServidor = signal('');

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id > 0) {
      this.modoEdicao.set(true);
      this.buscaAgendamento(id);
    }
    this.buscaPacientes();
    this.buscaProfissionais();
    this.buscaProcedimentos();
  }

  buscaAgendamento(id:number){
    
    this.agServ.buscaAgendamentoId(id).subscribe({
      next: (ag) => {
        console.log(ag);
        this.agendamento.set(ag);
      },
      error: (erro) => {
        console.error(erro);
        this.carregando.set(false);
        this.erroServidor.set('Não foi possível carregar o agendamento');
      },
    });

  }

  buscaPacientes(){
    this.pacServ.buscaPacientes().subscribe({
      next: (p) => {
        console.log(p);
        this.pacientesCadastrados.set(p);
      },
      error: (erro) => {
        console.error(erro);
        this.carregando.set(false);
        this.erroServidor.set('Não foi possível carregar os pacientes.');
      },
    });
  }

  buscaProfissionais(){
    this.proServ.buscaProfissionais().subscribe({
      next: (pro) => {
        console.log(pro);
        this.profissionaisCadastrados.set(pro);
      },
      error: (erro) => {
        console.error(erro);
        this.carregando.set(false);
        this.erroServidor.set('Não foi possível carregar os profissionais');
      },
    });
  }

  buscaProcedimentos(){
    this.procServ.buscaProcedimentos().subscribe({
      next: (proc) => {
        console.log(proc)
        this.procedimentosCadastrados.set(proc);
        this.carregando.set(false);
      },
      error: (erro) => {
        console.error(erro);
        this.carregando.set(false);
        this.erroServidor.set('Não foi possível carregar os procedimentos.');
      },
    });
  }
}
