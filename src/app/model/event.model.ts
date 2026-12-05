export interface Article {

  id: number;

  title: string;

  description: string;

  isPublic: boolean

  organizerCardNo: number;

  participantCardNos: Set<number>;

}
