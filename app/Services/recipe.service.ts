import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})


export class RecipeService{

    private recipe =[
        {name: 'Panner Butter Masala', type: 'veg'},
        {name: 'Chicken Biryani', type: 'non-veg'},
        {name: 'Masala dosa', type: 'veg'},
        {name: 'Fish Fry', type: 'non-veg'},
    ];

    searchRecipe(keyword: string){
        return this.recipe.filter(recipe =>
            recipe.name.toLocaleLowerCase().includes(keyword.toLocaleLowerCase())
        )
    }

    getRecipe(){
        return this.recipe;
    }

}