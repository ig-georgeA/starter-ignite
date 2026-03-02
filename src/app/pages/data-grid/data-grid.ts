import { Component, signal } from '@angular/core';
import { IgxGridComponent, IGX_GRID_DIRECTIVES } from 'igniteui-angular/grids/grid';
import { IgxBadgeComponent } from 'igniteui-angular/badge';

export interface Employee {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  salary: number;
  hireDate: Date;
  active: boolean;
}

@Component({
  selector: 'app-data-grid',
  imports: [IgxGridComponent, IGX_GRID_DIRECTIVES, IgxBadgeComponent],
  templateUrl: './data-grid.html',
  styleUrl: './data-grid.scss',
})
export class DataGridComponent {
  protected employees = signal<Employee[]>([
    { id: 1,  name: 'Alice Martin',   email: 'alice@example.com',   role: 'Engineer',   department: 'Engineering', salary: 95000,  hireDate: new Date('2021-03-15'), active: true  },
    { id: 2,  name: 'Bob Chen',       email: 'bob@example.com',     role: 'Designer',   department: 'Design',      salary: 82000,  hireDate: new Date('2020-07-01'), active: true  },
    { id: 3,  name: 'Carol Singh',    email: 'carol@example.com',   role: 'Manager',    department: 'Engineering', salary: 115000, hireDate: new Date('2019-01-20'), active: true  },
    { id: 4,  name: 'David Kim',      email: 'david@example.com',   role: 'Analyst',    department: 'Finance',     salary: 78000,  hireDate: new Date('2022-06-10'), active: false },
    { id: 5,  name: 'Eva Lopez',      email: 'eva@example.com',     role: 'Engineer',   department: 'Engineering', salary: 98000,  hireDate: new Date('2021-09-05'), active: true  },
    { id: 6,  name: 'Frank Müller',   email: 'frank@example.com',   role: 'DevOps',     department: 'Ops',         salary: 102000, hireDate: new Date('2020-02-14'), active: true  },
    { id: 7,  name: 'Grace Park',     email: 'grace@example.com',   role: 'QA',         department: 'Engineering', salary: 75000,  hireDate: new Date('2022-11-30'), active: true  },
    { id: 8,  name: 'Henry Osei',     email: 'henry@example.com',   role: 'PM',         department: 'Product',     salary: 108000, hireDate: new Date('2018-08-22'), active: false },
    { id: 9,  name: 'Iris Zhang',     email: 'iris@example.com',    role: 'Engineer',   department: 'Engineering', salary: 91000,  hireDate: new Date('2021-04-18'), active: true  },
    { id: 10, name: 'Jake Torres',    email: 'jake@example.com',    role: 'Sales',      department: 'Sales',       salary: 68000,  hireDate: new Date('2023-01-09'), active: true  },
    { id: 11, name: 'Karen White',    email: 'karen@example.com',   role: 'HR',         department: 'HR',          salary: 72000,  hireDate: new Date('2020-05-16'), active: true  },
    { id: 12, name: 'Liam Nguyen',    email: 'liam@example.com',    role: 'Engineer',   department: 'Engineering', salary: 87000,  hireDate: new Date('2022-03-25'), active: false },
    { id: 13, name: 'Maya Patel',     email: 'maya@example.com',    role: 'Designer',   department: 'Design',      salary: 79000,  hireDate: new Date('2021-12-01'), active: true  },
    { id: 14, name: 'Noah Brown',     email: 'noah@example.com',    role: 'Analyst',    department: 'Finance',     salary: 83000,  hireDate: new Date('2020-10-07'), active: true  },
    { id: 15, name: 'Olivia Scott',   email: 'olivia@example.com',  role: 'Manager',    department: 'Sales',       salary: 112000, hireDate: new Date('2017-06-30'), active: true  },
    { id: 16, name: 'Paul Johnson',   email: 'paul@example.com',    role: 'DevOps',     department: 'Ops',         salary: 99000,  hireDate: new Date('2021-07-19'), active: false },
    { id: 17, name: 'Quinn Davis',    email: 'quinn@example.com',   role: 'QA',         department: 'Engineering', salary: 74000,  hireDate: new Date('2023-04-03'), active: true  },
    { id: 18, name: 'Rachel Adams',   email: 'rachel@example.com',  role: 'PM',         department: 'Product',     salary: 104000, hireDate: new Date('2019-09-11'), active: true  },
    { id: 19, name: 'Sam Wilson',     email: 'sam@example.com',     role: 'Engineer',   department: 'Engineering', salary: 93000,  hireDate: new Date('2020-12-28'), active: true  },
    { id: 20, name: 'Tina Rivera',    email: 'tina@example.com',    role: 'Sales',      department: 'Sales',       salary: 71000,  hireDate: new Date('2022-08-15'), active: false },
  ]);
}
