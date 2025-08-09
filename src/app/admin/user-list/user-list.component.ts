import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';
import { UserResponse } from '../models/user-response.model';
import { UserRoleUpdateRequest } from '../models/user-role-update-request.model';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent implements OnInit {
  users: UserResponse[] = [];

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers(): void {
    this.adminService.getAllUsers().subscribe({
      next: (users) => {
        console.log(users);
        this.users = users;
      },
      error: (err) => {
        console.error('Failed to fetch users:', err);
      },
    });
  }

  onDeleteUser(userId: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.adminService.deleteUser(userId).subscribe({
        next: () => {
          this.users = this.users.filter((user) => user.id !== userId);
        },
        error: (err) => {
          console.error('Failed to delete user:', err);
        },
      });
    }
  }

  onToggleUserStatus(userId: number, isEnabled: boolean): void {
    const action = isEnabled ? 'enable' : 'disable';
    if (confirm(`Are you sure you want to ${action} this user?`)) {
      const apiCall = isEnabled
        ? this.adminService.enableUser(userId)
        : this.adminService.disableUser(userId);

      apiCall.subscribe({
        next: () => {
          const userToUpdate = this.users.find((user) => user.id === userId);
          if (userToUpdate) {
            userToUpdate.isEnabled = isEnabled;
          }
        },
        error: (err) => {
          console.error(`Failed to ${action} user:`, err);
        },
      });
    }
  }

  onUpdateUserRole(userId: number, newRole: string): void {
    if (
      confirm(`Are you sure you want to change this user's role to ${newRole}?`)
    ) {
      const request: UserRoleUpdateRequest = { newRole: newRole };
      this.adminService.updateUserRole(userId, request).subscribe({
        next: (updatedUser) => {
          const userToUpdate = this.users.find((user) => user.id === userId);
          if (userToUpdate) {
            // Assuming the backend returns the updated user with the new role
            userToUpdate.roles = [newRole];
          }
        },
        error: (err) => {
          console.error('Failed to update user role:', err);
        },
      });
    }
  }
}
