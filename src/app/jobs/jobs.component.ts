import { Component, OnInit } from '@angular/core';
import { debounceTime, delay, forkJoin, fromEvent, interval, map, Observable, of, switchMap } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { JobsService } from '../services/jobs.service';
import { Job } from '../interfaces/job.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-jobs',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.scss'
})
export class JobsComponent implements OnInit {
  currentPage = 0;
  pageIDs: number[] = [];
  jobs: Job[] = [];
  constructor(private readonly jobsService: JobsService) {}

  ngOnInit(): void {
    this.loadMoreJobs();

    const click$ = fromEvent<MouseEvent>(document, 'click');

    click$.pipe(
      map(event => `Mouse clicked at ${event.timeStamp}`)
    )
    .subscribe(console.log);
  }

  getIDs(currentPage: number, allIDs: number[], pageSize: number): number[] {
    const startIndex = currentPage * pageSize;
    const endIndex = startIndex + pageSize;
    return allIDs.slice(startIndex, endIndex);
  }

  loadMoreJobs(): void {
    this.jobsService.getIDs$().pipe(
      map(ids => this.getIDs(this.currentPage, ids, 6)),
      switchMap(pageIDs => {
        this.pageIDs = pageIDs;
        this.currentPage++;
        return forkJoin(this.jobsService.getJobsMap$(pageIDs))
      })
    )
    .subscribe(resultMap => {
      const pageJobs = this.pageIDs.map(pageID => resultMap[pageID])
        .map(pageJob => {
          return {
            ...pageJob,
            postedOn: Number(pageJob.time) * 1000
          }
        });
      this.jobs = [...this.jobs, ...pageJobs];
    });
  }
}
