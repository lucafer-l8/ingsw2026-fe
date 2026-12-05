export interface Game {

  barcode: string;

  title: string;

  subtitle: string;

  description: string;

  genre: string;

  minPlayers: number;

  maxPlayers: number;

  minAge: number;

  duration: Date;

  //hasBoard: boolean;

  //hasCards: boolean;

  //hasDice: boolean;

  //hasPieces: boolean;

  copies: number;

  mainGameBarcode: string;

  expansionBarcodes: Set<string>;

  reviewIds: Set<number>;

}
