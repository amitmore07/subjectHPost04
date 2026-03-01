import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

import { PostService } from '../../services/post.service';
import { Ipost } from '../../models/posts';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  editId! : number

  isInEditMode : boolean = false


  @ViewChild('postForm') postForm! : NgForm
  constructor(
    private _post : PostService
  ) { }

  ngOnInit(): void {
    this.patchData()
  }

  onPostAdd(){
    if(this.postForm.valid){
      let Post_Obj : Ipost = {
        ... this.postForm.value
      }
      this._post.craetPost(Post_Obj)
        .subscribe({
          next : data =>{
            this.postForm.reset()
            this._post.setNewPost({...Post_Obj, id : data.name})
          },
          error : err =>{
            console.log(err)
          }
        })
  }
}

patchData(){
  this._post.editPostObs$
  .subscribe(res => {
    if(res){
      this.postForm.form.patchValue(res)
      this.isInEditMode = true
      this.editId = res.id

    }
  })
}

onUpdate(){
  if(this.postForm.valid){
    let Updated_Obj : Ipost = {
      ...this.postForm.value,
      id : this.editId
    }
    this.postForm.reset()
    this.isInEditMode = false 
    this._post.updatePost(Updated_Obj)
      .subscribe({
        next : data => {
          console.log(data)
          this._post.setUpdatePost(Updated_Obj)
        },
        error : err => {
          console.log(err)
        }
      })
  }
}

}