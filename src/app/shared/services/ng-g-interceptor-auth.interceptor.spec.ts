import { TestBed } from '@angular/core/testing';

import { NgGInterceptorAuthInterceptor } from './ng-g-interceptor-auth.interceptor';

describe('NgGInterceptorAuthInterceptor', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [
      NgGInterceptorAuthInterceptor
      ]
  }));

  it('should be created', () => {
    const interceptor: NgGInterceptorAuthInterceptor = TestBed.inject(NgGInterceptorAuthInterceptor);
    expect(interceptor).toBeTruthy();
  });
});
