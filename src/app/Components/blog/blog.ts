import { Component } from '@angular/core';
import { Navbar } from "../home/navbar/navbar";
import { BodyBlog } from "./body-blog/body-blog";
import { Footer } from "../home/footer/footer";
;

@Component({
  selector: 'app-blog',
  imports: [ BodyBlog],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {

}
