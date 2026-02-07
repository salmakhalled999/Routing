import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { Blog } from './Components/blog/blog';
import { NotFound } from './Components/not-found/not-found';

export const routes: Routes = [
{path:"" , redirectTo:'home', pathMatch:'full'},
{path:"home" , component:Home ,title:"الصفحه الرئيسيه"},
{path:"blog" , component:Blog , title:"المدونة"},
{path:"**" , component: NotFound }


];
