import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { LearningApi } from "../infrastructure/learning.api";
import { Router } from "@angular/router";
import { map } from "rxjs";

interface category {
    id: string,
    name: string
}

@Injectable({
    providedIn: 'root'
})
export class learningStore {
    learningApi = inject(LearningApi);
    http = inject(HttpClient);
    categories = signal<category[]>([]);
    loading = signal(false);
    router = inject(Router)
    courses = signal([]);


    fetchCategories() {
        this.learningApi.requestEnpointCategories.getAll().subscribe({
            next: (data: any) => {
                console.log(data);
                this.categories.set(data);
            },
            error: (error) => {
                console.log(error);
            },
            complete: () => {
                this.loading.set(false)
            }
        })
    }

    createCategory(name: string) {
        const newId = (this.categories().length + 1).toString();
        const newCategory = {
            id: newId,
            name: name
        }

        this.http.post('http://localhost:3000/categories', newCategory).subscribe({
            next: (data) => {
                console.log('creado exitoxamente: ', data)
            },
            error: (error) => {
                console.error(error)
                
            },
            complete: () => {
                this.router.navigate(['learning/categories'])
            }
        })
    }

    getCourses() {
        this.loading.set(true);
        this.learningApi.getCourses().subscribe({
            next: (data) => {
                console.log(data)
                this.courses.set(data)
            },
            error: (error) => {
                console.error(error)
            },
            complete: () => {
                console.log('finally')
                this.loading.set(false)
            }
        })
    }
}