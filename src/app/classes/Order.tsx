export interface Order {
    id: string;
    date: string;
    total: string;
    status: string;
    items: {
        name: string;
        quantity: number;
        price: string;
    }[];
};