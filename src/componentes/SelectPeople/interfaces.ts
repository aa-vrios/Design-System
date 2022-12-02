export interface ISelectPeople {
  typologyMaxCapacity: number;
  aceptaMascotas: boolean;
  capacity?: {
    adults: number | null;
    children: number | null;
    babies: number | null;
  };
  persons: {
    adults: number;
    children: number;
    babies: number;
    total: number;
    mascotas: boolean;
  };
  changeProps: (key: string, value: unknown) => void;
  handleClose: (value: boolean) => void;
  /*   totalPeople?: number | null; */ //this property will be assigned later
}
