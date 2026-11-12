// src/lib/users.ts

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "User";
  status: "Active" | "Suspended" | "Pending";
  lastLogin: string;
}

export const mockUsers: User[] = [
  {
    id: "usr_1",
    name: "Luke Skywalker",
    email: "luke@rebelalliance.org",
    role: "Admin",
    status: "Active",
    lastLogin: "2026-09-04 10:30",
  },
  {
    id: "usr_2",
    name: "Darth Vader",
    email: "vader@empire.gov",
    role: "Admin",
    status: "Suspended",
    lastLogin: "2026-09-01 14:15",
  },
  {
    id: "usr_3",
    name: "Leia Organa",
    email: "leia@rebelalliance.org",
    role: "Manager",
    status: "Active",
    lastLogin: "2026-09-04 11:00",
  },
  {
    id: "usr_4",
    name: "Han Solo",
    email: "han@millenniumfalcon.com",
    role: "User",
    status: "Pending",
    lastLogin: "2026-08-28 09:45",
  },
  {
    id: "usr_5",
    name: "Chewbacca",
    email: "chewie@kashyyyk.net",
    role: "User",
    status: "Active",
    lastLogin: "2026-09-03 18:22",
  },
  {
    id: "usr_6",
    name: "Lando Calrissian",
    email: "lando@cloudcity.io",
    role: "Manager",
    status: "Active",
    lastLogin: "2026-09-02 21:05",
  },
];
