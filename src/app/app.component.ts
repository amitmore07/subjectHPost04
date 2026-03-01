import { Component, OnInit } from '@angular/core';
import { SpinnerService } from './shared/services/spinnner.service';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'subjectHPost04';

  isLoading : boolean = false

  constructor (
    private _spinner : SpinnerService
  ) {}

ngOnInit(): void {
  this._spinner.spinnerStatusSub$.subscribe(flag => {
    this.isLoading = flag
  })
}

}
