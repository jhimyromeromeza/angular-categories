import { Routes } from "@angular/router"

const categoryList = () => import('./category-list/category-list').then(m => m.CategoryList)
const categoryForm = () => import('./category-form/category-form').then(m => m.CategoryForm)
const courseList = () => import('./course-list/course-list').then(m => m.CourseList)
const courseForm = () => import('./course-form/course-form').then(m => m.CourseForm)
export const learningRoutes: Routes = [
    {path: 'categories', loadComponent: categoryList},
    {path: 'categories/new', loadComponent: categoryForm},
    {path: 'courses', loadComponent: courseList},
    {path: 'courses/new', loadComponent: courseForm}
]