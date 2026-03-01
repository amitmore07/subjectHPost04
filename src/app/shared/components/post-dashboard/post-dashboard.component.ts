import { Component, OnInit } from '@angular/core';

import { PostService } from '../../services/post.service';
import { SnackBarService } from '../../services/snack-bar.service';
import { Ipost } from '../../models/posts';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  postArr : Array<Ipost> = []

  constructor(
    private _post : PostService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
    this.getData()
    this.newPost()
    this.removePost()
    this.updatePost()
  }

  getData(){
    this._post.fetchData()
    .subscribe(post=>{
      this.postArr = post
      console.log(post)
    })
  }

  newPost(){
    this._post.newPostObj$
     .subscribe(post => {
      this.postArr.unshift(post)
      this._snackBar.openSnackBar(`The post with id ${post.id} is added successfully !!!`)
     })
  }

  removePost(){
    this._post.removePostObj$
    .subscribe(id=>{
      let getIndex = this.postArr.findIndex(p => p.id === id)
      this.postArr.splice(getIndex,1)
      this._snackBar.openSnackBar(`The post with id ${id} is removed Successfully !!!`)
    })
  }

  updatePost(){
   this._post.updatePostObs$
    .subscribe(post => {
      let getIndex = this.postArr.findIndex(p => p.id === post.id)
      this.postArr[getIndex] = post
      this._snackBar.openSnackBar(`The post with id ${post.id} is updated successfully !!!`)
    }) 
  }

}
