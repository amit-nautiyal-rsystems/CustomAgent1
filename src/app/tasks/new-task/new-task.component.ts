import {
  Component,
  EventEmitter,
  Output,
  inject,
  Input,
} from '@angular/core';
import { FormsModule } from "@angular/forms"
import { NewTaskData } from "../task/task.model"
import { TaskService } from "../task.service"

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  @Input({ required: true }) userId!: string;
  @Output() close = new EventEmitter();
  @Output() add = new EventEmitter<NewTaskData>();

  enteredTitle: string = '';
  enteredSummary: string = '';
  enteredDate: string = '';

  private taskService: TaskService = inject(TaskService);

  //Using SIGNALS....
  // enteredTitle = signal('');
  // enteredSummary = signal('');
  // enteredDate = signal('');

  onCancel() {
    //console.log("title:", this.enteredTitle());

    this.close.emit();
  }
  onSubmit() {
    console.log('Form submitted!');
    this.taskService.addTask(
      {
        title: this.enteredTitle,
        summary: this.enteredSummary,
        date: this.enteredDate,
      },
      this.userId,
    );

    //  this.add.emit({
    //   title: this.enteredTitle,
    //   summary: this.enteredSummary,
    //   date: this.enteredDate
    // });

    // this.add.emit({
    //   title: this.enteredTitle,
    //   summary: this.enteredSummary,
    //   date: this.enteredDate
    // });

    this.close.emit();
  }
}
