import { Component, OnInit } from '@angular/core';
import { RecipeService } from '../Services/recipe.service';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-list',
  imports: [CommonModule,FormsModule,MatCardModule,MatInputModule,MatButtonModule,MatListModule],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css',
})
export class RecipeList  implements OnInit{
recipes: any[] = [];

  constructor(private reipeService: RecipeService){}

  ngOnInit(){
    this.recipes = this.reipeService.getRecipe();
  }

}
