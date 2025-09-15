import { Component, OnInit } from '@angular/core';
import { JobsService } from '../jobs.service';
import { debounceTime, interval, map, of, switchMap } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-jobs',
  imports: [ReactiveFormsModule],
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.scss'
})
export class JobsComponent implements OnInit {
  input = new FormControl('');
  constructor(private readonly jobsService: JobsService) {}


  ngOnInit(): void {
    this.input.valueChanges.pipe(
      debounceTime(500)
    )
    .subscribe(console.log);
  }
}
