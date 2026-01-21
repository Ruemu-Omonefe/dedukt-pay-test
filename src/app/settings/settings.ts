import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {

  isEditing: boolean = false;
  isEditingInitDay: boolean = false;
  channel = 'Slack'
  emails: string[] = [];
  isSuccessful: boolean = false;
  initDay: number = 22;

  channelOptions = [
    {
      id: 1,
      name: 'Slack'
    },
    {
      id: 2,
      name: 'Email'
    }
  ]

  saveInitDay(){
    this.isSuccessful = true;
    this.isEditingInitDay = false;
  }

  editEmail(){
    this.isEditing = true
    this.emails.push('');
  }

  addMore(){
    this.emails.push('');
  }

  saveEmails() {
    this.isSuccessful = true;
    this.isEditing = false;
  }


}
