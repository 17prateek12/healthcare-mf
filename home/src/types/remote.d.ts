declare module "shell/store";
declare module "shell/patientTypes" {
  export interface Patient {
    id: string;
    age: number;
    gender: string;
    condition: string;
    procedure: string;
    cost: number;
    lengthOfStay: number;
    readmission: boolean;
    outcome: string;
    satisfaction: number;
  }
}