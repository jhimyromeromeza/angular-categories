import { Component, inject, OnInit, signal } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { learningStore } from "../../../application/learning.store";
import { MatButtonModule } from "@angular/material/button";

@Component({
    selector: 'app-course-list',
    imports: [ MatTableModule, MatButtonModule],
    templateUrl: 'course-list.html'
})
export class CourseList implements OnInit{
    courses = signal([]);
    store = inject(learningStore);

    ngOnInit(): void {
        this.store.getCourses();
    }

    navigateToForm() {
        this.store.router.navigate(['/learning/courses/new'])
    }
 }