import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';

export const activityHeaderInterceptor: HttpInterceptorFn = (req, next) => {
  const startTime = performance.now();
  const cloned = req.clone({
    setHeaders: {
      'X-Activity-Client': 'ng-activity',
      Accept: 'application/json'
    }
  });

  return next(cloned).pipe(
    finalize(() => {
      const duration = performance.now() - startTime;
      console.info(`[HTTP] ${cloned.method} ${cloned.urlWithParams} - ${duration.toFixed(0)}ms`);
    })
  );
};

