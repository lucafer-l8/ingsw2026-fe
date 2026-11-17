import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { Game } from "../../model/game.model";
import { GameService } from "../../service/game.service";

@Component({
  selector: 'app-game-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './game-form.component.html',
  styleUrl: './game-form.component.css'
})
export class GameFormComponent implements OnInit {

  existing: Game[] = [];
  game: Partial<Game> = {};
  edit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gameService: GameService,
  ) {}

  ngOnInit() {
    this.gameService.getGames().subscribe(
      games => { this.existing = games; }
    );
    /* If the 'barcode' parameter is specified in the route,
    then the form is being used to edit an existing article
    rather than publish a new one */
    const barcode = this.route.snapshot.paramMap.get('barcode');
    if (barcode) {
      this.edit = true;
      this.gameService.getGameByBarcode(barcode).subscribe(
        game => { this.game = game; }
      );
    }
  }

  save() {
    const payload = this.game as Game;
    if (this.edit && payload.barcode != null) {
      this.gameService.updateGame(payload.barcode, payload).subscribe(
        () => { this.router.navigate(['/games']); }
      );
    } else {
      this.gameService.addGame(payload).subscribe(
        () => { this.router.navigate(['/games']); }
      );
    }
  }

  cancel() {
    this.router.navigate(['/games']);
  }

}
