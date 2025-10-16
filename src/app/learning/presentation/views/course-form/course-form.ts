import { Component, inject, OnInit, signal } from "@angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSelectModule } from "@angular/material/select";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { learningStore } from "../../../application/learning.store";

@Component({
    selector: 'app-course-form',
    imports: [MatFormFieldModule, MatSelectModule, MatInputModule, MatButtonModule],
    templateUrl: './course-form.html',
    styleUrl: './course-form.css'
})
export class CourseForm implements OnInit{

  coursesOptions = signal([]);
  store = inject(learningStore)
  description = signal('');
  title = signal('');
  categoryId = signal(null);

  courses : any = this.store.categories();

  ngOnInit(): void {
    this.store.fetchCategories();
  }

  handleSubmit(e: Event) {
    e.preventDefault();
    console.log({
      title: this.title(),
      description: this.description(),
      categoryId: this.categoryId()
    })
  }
}