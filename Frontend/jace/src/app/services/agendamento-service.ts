import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Agendamento } from '../models/agendamento';
import { Observable } from 'rxjs';

@Service()
export class AgendamentoService {

    // estabelecimento dos parametros de conexão com o backend
    httpClient = inject(HttpClient);
    API = "http://localhost:8081/api/agendamento/";

    // Serviços para agendamento

    // busca todos
    buscaAgendamentos(): Observable<Agendamento[]>{
        return this.httpClient.get<Agendamento[]>(this.API+"buscatodos");
    }

    // busca por id
    buscaAgendamentoId(index: number): Observable<Agendamento>{
        return this.httpClient.get<Agendamento>(this.API+"busca/"+index);
    }

    // remover por id
    removeAgendamentoId(index: number): Observable<string>{
        return this.httpClient.delete<string>(this.API+"remover/"+index, {responseType: 'text' as 'json'});
    }

    // editar por id
    editarAgendamento(index: number, agendamento: Agendamento): Observable<string>{
        return this.httpClient.put<string>(this.API+"editar/"+index, agendamento, {responseType: 'text' as 'json'});
    }

    // Registrar novo
    registaAgendamento(agendamento: Agendamento): Observable<string>{
        return this.httpClient.post<string>(this.API+"novo", agendamento,{responseType: 'text' as 'json'});
    }


}

