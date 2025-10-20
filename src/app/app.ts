import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Pagina1 } from "./pagina1/pagina1";
import { Pagina2 } from "./pagina2/pagina2";
import { Pagina3 } from "./pagina3/pagina3";
import { Pagina4 } from "./pagina4/pagina4";
import { Pagina5 } from "./pagina5/pagina5";
import { Pagina6 } from "./pagina6/pagina6";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Pagina1, Pagina2, Pagina3, Pagina4, Pagina5, Pagina6],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('PAGINA_TAREA_03');
}
