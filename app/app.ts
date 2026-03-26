import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { RecipeSearchComponent } from './recipe-search/recipe-search';
import { RecipeService } from './Services/recipe.service';
import { RecipeList } from './recipe-list/recipe-list';

@Component({
  selector: 'app-root',
  imports: [RecipeList,RecipeSearchComponent,FormsModule,MatCardModule,MatInputModule,MatButtonModule,MatListModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
  providers: [RecipeService]
})
export class App {
  // connects UI to services
  constructor(private recipeServices: RecipeService){}
}
