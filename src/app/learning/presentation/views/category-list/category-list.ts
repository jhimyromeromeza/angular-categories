import { HttpClient } from "@angular/common/http";
import { Component, inject, OnInit, signal } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { MatProgressSpinner } from "@angular/material/progress-spinner";
import { learningStore } from "../../../application/learning.store";
import { MatButtonModule } from "@angular/material/button";
import { Router } from "@angular/router";
import { MatPaginatorModule } from "@angular/material/paginator";

@Component({
    selector: 'app-category-list',
    imports: [MatTableModule, MatProgressSpinner,MatButtonModule,MatPaginatorModule],
    templateUrl: './category-list.html',
    styleUrl: './category-list.css'
})
export class CategoryList implements OnInit {
    router = inject(Router);
    loading = signal(false);
    store = inject(learningStore)
    http = inject(HttpClient)
    categories = signal([])
    displayedColumns = ['id', 'name'];
    
    ngOnInit(): void {
        this.store.fetchCategories();
    }

    navigateCategory() {
        this.router.navigate(['learning/categories/new'])
    }
}