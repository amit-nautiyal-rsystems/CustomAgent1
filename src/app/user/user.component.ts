
//USING SIGNAL APPROACH
//----------------------------------------------------------------------
// import { Component, computed, signal, Signal, input } from '@angular/core';
// import { DUMMY_USERS } from '../dummy-users';

// const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

// @Component({
//   selector: 'app-user',
//   standalone: true,
//   templateUrl: './user.component.html',
//   styleUrl: './user.component.css'
// })
// export class UserComponent {
//   //selectedUser = signal(DUMMY_USERS[randomIndex]);

//   avatar = input.required<string>();
//   name = input.required<string>();
//   imagePath = computed(() => 'assets/users/' + this.avatar());

//   onSelectUser() {
//     // const randomIndex = Math.floor(
//     //   Math.random() *
//     //   DUMMY_USERS.length);

//     //this.selectedUser.set(DUMMY_USERS[randomIndex]);
//   }
// }


// OLD Approach
//------------------------------------------------------------

import { Component, Input, Output, EventEmitter, output } from '@angular/core';
import { type User } from './user.model';
import { CardComponent } from "../shared/card/card.component";
// type User = {
//   id: string,
//   avatar: string,
//   name: string
// };



@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
  imports: [CardComponent]
})
export class UserComponent {
  // @Input({ required: true }) id!: string;
  // @Input({ required: true }) avatar!: string;
  // @Input({ required: true }) name!: string;
  // @Input({ required: true }) user!: {
  //   id: string,
  //   avatar: string,
  //   name: string
  // };
  @Input({ required: true }) user!: User;
  @Input({ required: true }) selected!: boolean;

  @Output() select = new EventEmitter<string>();
  //select = output<string>();

  get imagePath() {
    // return 'assets/users/' + this.avatar;
    return 'assets/users/' + this.user.avatar;

  }


  onSelectUser() {
    console.log("ID", this.user.id);
    this.select.emit(this.user.id);
  }
}

