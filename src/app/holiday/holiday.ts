import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Holiday {
  name: string;
  date: string;
  description: string;
  isOver: boolean;
}

@Component({
  selector: 'app-holiday',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './holiday.html',
  styleUrls: ['./holiday.css']
})
export class HolidayComponent {
  holidays: Holiday[] = [
    { name: 'New Year', date: '2025-01-01', description: 'Celebration of the new year beginning.', isOver: true },
    { name: 'Republic Day', date: '2025-01-26', description: 'India’s constitution came into effect on this day.', isOver: true },
    { name: 'Holi', date: '2025-03-14', description: 'Festival of colors celebrated across India.', isOver: true },
    { name: 'Good Friday', date: '2025-04-18', description: 'Christian day to remember Jesus’ sacrifice on the cross.', isOver: true },
    { name: 'Eid al-Fitr', date: '2025-03-31', description: 'Islamic festival marking the end of Ramadan.', isOver: true },
    { name: 'Independence Day', date: '2025-08-15', description: 'India celebrates its independence from British rule.', isOver: false },
    { name: 'Gandhi Jayanti', date: '2025-10-02', description: 'Birthday of Mahatma Gandhi, celebrated across India.', isOver: false },
    { name: 'Diwali', date: '2025-10-20', description: 'Festival of Lights celebrated with joy and fireworks.', isOver: false },
    { name: 'Christmas', date: '2025-12-25', description: 'Celebration of the birth of Jesus Christ.', isOver: false }
  ];

  selectedHoliday?: Holiday;

  selectHoliday(holiday: Holiday) {
    this.selectedHoliday = holiday;
  }

  toggleHolidayStatus(holiday: Holiday) {
    holiday.isOver = !holiday.isOver;
  }
}