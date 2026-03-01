import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from '../services/spinnner.service';


@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private _spinnner : SpinnerService
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

    this._spinnner.spinnerStatusSub$.next(true)

    const modiFiedReq = request.clone({
      setHeaders:{
        "Auth" : "JWT Tokken from LS"
      }
    })






    return next.handle(request).pipe(
      finalize(()=>{
        this._spinnner.spinnerStatusSub$.next(false)
      })
    )
  }
}
