import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { Food } from './components/food/food';
import { Ads } from './components/ads/ads';
import { Veg } from './veg/veg';
import { NonVeg } from './non-veg/non-veg';
import { Dessert } from './dessert/dessert';
import { Logout } from './logout/logout';
import { Dashboard } from './dashboard/dashboard';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    Home,
    Login,
    Signup,
    Food,
    Ads,
    Veg,
    NonVeg,
    Dessert,
    Logout,
    Dashboard
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
