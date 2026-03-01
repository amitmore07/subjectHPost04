import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../models/posts';


@Injectable({
  providedIn: 'root'
})
export class PostService {



  constructor(
    private _http : HttpClient
  ) { }

 BASE_URL : string = environment.BASE_URL
 POST_URL : string = `${this.BASE_URL}/posts.json`




private newPostSub$ : Subject<Ipost> = new Subject<Ipost>()
private removePostSub$ : Subject<number> = new Subject<number>()
private editPostSub$ : Subject<Ipost> = new Subject<Ipost>()
private updatePostSub$  :Subject<Ipost> = new Subject<Ipost>()




newPostObj$ : Observable<Ipost> = this.newPostSub$.asObservable()
removePostObj$ : Observable<number> = this.removePostSub$.asObservable()
editPostObs$ : Observable<Ipost> = this.editPostSub$.asObservable()
updatePostObs$ : Observable<Ipost> = this.updatePostSub$.asObservable()










 fetchData():Observable<any>{
  return this._http.get<any>(this.POST_URL).pipe(
    map((obj:any)=>{
      let postArr : Array<Ipost> = []
      for(const key in obj){
        postArr.unshift({...obj[key], id:key})
      }
      return postArr
    })
  )
 }

 craetPost(post : Ipost): Observable<any>{
  return this._http.post<any>(this.POST_URL,post)
 }

 setNewPost(post : Ipost){
  this.newPostSub$.next(post)
 }

removePost(id : number):Observable<any>{
  let REMOVE_URL = `${this.BASE_URL}/posts${id}.json`
  return this._http.delete<any>(REMOVE_URL)
}

setRemovePost(id:number){
  this.removePostSub$.next(id)
}


setEditPost(post : Ipost){
  this.editPostSub$.next(post)
}

setUpdatePost(post : Ipost){
  this.updatePostSub$.next(post)
}

updatePost(post : Ipost):Observable<any>{
  let UPDATE_URL = `${this.BASE_URL}/post
  /${post.id}.json`
  return this._http.patch<any>(UPDATE_URL,post)
}


}


  
