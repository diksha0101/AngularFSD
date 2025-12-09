import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Food } from './components/food/food';
import { Veg } from './veg/veg';
import { NonVeg } from './non-veg/non-veg';
import { Dessert } from './dessert/dessert';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { Dashboard } from './dashboard/dashboard';

const routes: Routes = [
// { path: '', component:Login},
{ path: '', redirectTo: 'login', pathMatch: 'full' },
{path:'home', component:Home},
{path:'dashboard', component:Dashboard},
{path:'login', component:Login},
{path:'signup', component:Signup},
{path:"logout", component:Login},
{path:'Food', component:Food},
{path:'Veg', component:Veg},
{path:'Non-Veg', component:NonVeg},
{path:'Dessert', component:Dessert}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
