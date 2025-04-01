export interface StudentData {
  idstudent: number;
  name: string;
}

export interface iStudent {
  name: string;
  studentNumber: number;
}

export interface Trip {
  days: Array<{ distance: number; emissionType: string; date: number }>;
  business: boolean;
}
