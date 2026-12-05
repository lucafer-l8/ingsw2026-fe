export interface User {

  cardNo: number;

  cardExp: Date;

  name: string;

  surname: string;

  username: string;

  pwdHash: string;

  isAdmin: boolean;

  isGm: boolean;

  reviewIds: Set<number>;

  organizedEventIds: Set<number>;

  participatedEventIds: Set<number>;

}
