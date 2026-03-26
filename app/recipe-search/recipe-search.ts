import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { RecipeService } from '../Services/recipe.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-search',
  imports: [CommonModule,FormsModule,MatCardModule,MatInputModule,MatButtonModule,MatListModule],
  templateUrl: './recipe-search.html',
  styleUrl: './recipe-search.css',
})
export class RecipeSearchComponent {
  constructor(private recipeService: RecipeService){}
  keyword: string = '';
  results: any[] = [];

  search(){
    console.log("Searching--", this.keyword);
    this.results = this.recipeService.searchRecipe(this.keyword);
    console.log("Results--", this.results)
  }
}
