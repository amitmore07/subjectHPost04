import { Component, Input, OnInit } from '@angular/core';

import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { filter } from 'rxjs/internal/operators/filter';
import { switchMap } from 'rxjs';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../models/posts';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
   
    @Input() postArr! : Ipost

  
  constructor(
    private _matDialog : MatDialog,
    private _post : PostService
  ) { }

  ngOnInit(): void {

  }

  onRemove(id:number){
    let matConfig = new MatDialogConfig();
    matConfig.width = '600px'
    matConfig.data = `Are you sure, you want to delete this post with id ${this.postArr.id}??`
    matConfig.disableClose = true
    let matDialogRef = this._matDialog.open(GetConfirmComponent,matConfig)
    matDialogRef.afterClosed().pipe(
      filter(Boolean),
      switchMap(() => { 
        return this._post.removePost(id) 
      })
    ).subscribe({
      next : data => {
        console.log(data)
        this._post.setRemovePost(id)
      },
      error  : err => {
        console.log(err)
      }
    })

  }


  onEdit(){
   this._post.setEditPost(this.postArr) 
  }

}
