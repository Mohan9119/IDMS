import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InternListComponent } from './components/intern-list/intern-list.component';
import { InternFormComponent } from './components/intern-form/intern-form.component';
import { BatchListComponent } from './components/batch-list/batch-list.component';
import { BatchFormComponent } from './components/batch-form/batch-form.component';

const routes: Routes = [
  { path: 'interns', component: InternListComponent },
  { path: 'interns/new', component: InternFormComponent },
  { path: 'interns/edit/:id', component: InternFormComponent },
  { path: 'batches', component: BatchListComponent },
  { path: 'batches/new', component: BatchFormComponent },
  { path: 'batches/edit/:id', component: BatchFormComponent },
  { path: '', redirectTo: '/interns', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }