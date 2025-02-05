export type UserType = 'tourist' | 'partner' | 'lead' | 'admin';
export interface IUser {
  id: string;
  email?: string;
  type: UserType;
}
export interface IUserSurveyData {
  urlSurvey: string;
  type: string;
  user: IUser;
  version: string;
  listing_id: string;
  listing_type?: string;
}
export interface ISurveyData {
  type: string;
  score: number;
  user: IUser;
  version: string;
  free_text: string;
  listing_id: string;
  listing_type?: string;
}
export interface IFeedback {
  score: number;
  message: string;
}
export interface IFeedbackData {
  codigoReserva: string;
  feedback: IFeedback;
}
