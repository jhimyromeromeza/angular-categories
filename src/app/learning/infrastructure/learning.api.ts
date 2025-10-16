import { Injectable } from '@angular/core';
import { BaseEndpoint } from '../../shared/infrastructure/base-endpoint';
import { map, switchMap } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class LearningApi {
  requestEnpointCategories;
  requestEndpointCourses;

  constructor() {
    this.requestEnpointCategories = new BaseEndpoint('/categories');
    this.requestEndpointCourses = new BaseEndpoint('/courses');
  }

  getCourses() {
    return this.requestEndpointCourses.getAll().pipe(
      switchMap((courses) => {
        return this.requestEnpointCategories.getAll().pipe(
          map((categories) => {
            return courses.map((course: any) => {
              const category = categories.find((c: any) => Number(c.id) === Number(course.categoryId));
              return {
                ...course,
                categoryName: category ? category.name : 'Sin categoria',
              };
            });
          })
        );
      })
    );
  }
}
