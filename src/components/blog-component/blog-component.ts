import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-blog-component',
  imports: [CommonModule],
  templateUrl: './blog-component.html',
  styleUrl: './blog-component.css',
})
export class BlogComponent {
  // ✅ Multiple Polls (Dynamic)
  polls: Poll[] = [
    {
      title: 'Your Best Mukhiya Candidate',
      members: [
        { name: 'Md Afroz', votes: 0 },
        { name: 'Md Shahid', votes: 0 },
        { name: 'Md Guddu', votes: 0 },
        { name: 'Others', votes: 0 },
      ],
    },
    {
      title: 'Your Best Sarpanch Candidate',
      members: [
        { name: 'Candidate A', votes: 0 },
        { name: 'Candidate B', votes: 0 },
        { name: 'Candidate C', votes: 0 },
        { name: 'Candidate D', votes: 0 },
      ],
    },
    {
      title: 'Your Best Samiti Member',
      members: [
        { name: 'Candidate A', votes: 0 },
        { name: 'Candidate B', votes: 0 },
        { name: 'Candidate C', votes: 0 },
        { name: 'Candidate D', votes: 0 },
      ],
    },
  ];

  // ✅ Vote
  castVote(member: Member): void {
    member.votes++;
  }

  // ✅ Total votes
  getTotalVotes(members: Member[]): number {
    return members.reduce((sum, m) => sum + m.votes, 0);
  }

  // ✅ Percentage
  getPercentage(votes: number, members: Member[]): number {
    const total = this.getTotalVotes(members);
    return total === 0 ? 0 : (votes / total) * 100;
  }
}
interface Member {
  name: string;
  votes: number;
}

interface Poll {
  title: string;
  members: Member[];
}
