import { Component, inject, signal } from "@angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatButtonModule } from "@angular/material/button";
import { learningStore } from "../../../application/learning.store";

@Component({
    selector: 'app-category-form',
    imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
    templateUrl: './category-form.html',
    styleUrl: './category-form.css'
})
export class CategoryForm {
    category = signal('')
    store = inject(learningStore)

    onInputChange(input: string) {
        this.category.set(input)
        console.log(input)
    }

    createCategory(e: Event) {
        e.preventDefault();
        this.store.createCategory(this.category())
    }


}