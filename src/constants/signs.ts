export interface Sign {
  id: string;
  name: string;
  description: string;
  targetFingers: number[];
}

export const SIGNS: Sign[] = [
  { id: 'hello', name: 'Hello', description: 'Open palm, all fingers extended.', targetFingers: [100, 100, 100, 100, 100] },
  { id: 'peace', name: 'Peace', description: 'Index and middle fingers up, others closed.', targetFingers: [0, 100, 100, 0, 0] },
  { id: 'ok', name: 'OK', description: 'Thumb and index touching (closed), others up.', targetFingers: [0, 0, 100, 100, 100] },
  { id: 'good_job', name: 'Good Job', description: 'Thumb up (Thumbs up), others closed.', targetFingers: [100, 0, 0, 0, 0] },
  { id: 'point', name: 'Point', description: 'Index finger up, others closed.', targetFingers: [0, 100, 0, 0, 0] },
  { id: 'rock_on', name: 'Rock On', description: 'Index and pinky up, others closed.', targetFingers: [0, 100, 0, 0, 100] },
  { id: 'ily', name: 'I Love You', description: 'Thumb, index, and pinky up.', targetFingers: [100, 100, 0, 0, 100] },
  { id: 'call_me', name: 'Call Me', description: 'Thumb and pinky up, others closed.', targetFingers: [100, 0, 0, 0, 100] },
];
