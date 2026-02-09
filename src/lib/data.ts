
export type ProductStatus = 'in-stock' | 'sold-out';

export interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    size: string;
    status: ProductStatus;
}

export const products: Product[] = [
    {
        id: '1',
        name: 'Air Force 1 Low "Supreme"',
        price: 1500,
        image: '/products/product-1.jpg',
        size: 'US 10',
        status: 'in-stock'
    },
    {
        id: '3',
        name: 'Air Force 1 "Off-White"',
        price: 1500,
        image: '/products/product-3.jpg',
        size: 'US 11',
        status: 'sold-out'
    },
    {
        id: '2',
        name: 'Air Force 1 "Travis Scott"',
        price: 1500,
        image: '/products/product-2.jpg',
        size: 'US 9.5',
        status: 'in-stock'
    },
    {
        id: '4',
        name: 'Air Force 1 "Utility"',
        price: 1500,
        image: '/products/product-4.jpg',
        size: 'US 10.5',
        status: 'in-stock'
    },
    {
        id: '5',
        name: 'Air Force 1 "Just Do It"',
        price: 1500,
        image: '/products/product-5.jpg',
        size: 'US 9',
        status: 'sold-out'
    },
    {
        id: '6',
        name: 'Air Force 1 "Gore-Tex"',
        price: 1500,
        image: '/products/product-6.jpg',
        size: 'US 12',
        status: 'in-stock'
    },
    {
        id: '7',
        name: 'Nike Dunk Low "Panda"',
        price: 1500,
        image: '/products/product-7.jpg',
        size: 'US 9',
        status: 'in-stock'
    },
    {
        id: '8',
        name: 'Jordan 1 High "Mocha"',
        price: 1500,
        image: '/products/product-8.jpg',
        size: 'US 10.5',
        status: 'in-stock'
    },
    {
        id: '9',
        name: 'Jordan 4 "Military Black"',
        price: 1500,
        image: '/products/product-9.jpg',
        size: 'US 11',
        status: 'sold-out'
    },
    {
        id: '10',
        name: 'Yeezy Boost 350 "Onyx"',
        price: 1500,
        image: '/products/product-10.jpg',
        size: 'US 9.5',
        status: 'in-stock'
    },
    {
        id: '11',
        name: 'New Balance 550',
        price: 1500,
        image: '/products/product-11.jpg',
        size: 'US 10',
        status: 'in-stock'
    },
    {
        id: '12',
        name: 'Nike SB Dunk "Mummy"',
        price: 1500,
        image: '/products/product-12.jpg',
        size: 'US 10',
        status: 'sold-out'
    },
    {
        id: '13',
        name: 'Jordan 1 Low "Travis x Fragment"',
        price: 1500,
        image: '/products/product-13.jpg',
        size: 'US 9',
        status: 'in-stock'
    },
    {
        id: '14',
        name: 'Adidas Samba OG',
        price: 1500,
        image: '/products/product-14.jpg',
        size: 'US 8.5',
        status: 'in-stock'
    },
    {
        id: '15',
        name: 'Yeezy Slide "Pure"',
        price: 1500,
        image: '/products/product-15.jpg',
        size: 'US 10',
        status: 'in-stock'
    },
    {
        id: '16',
        name: 'Jordan 4 "Bred Reimagined"',
        price: 1500,
        image: '/products/product-16.jpg',
        size: 'US 11',
        status: 'in-stock'
    },
    {
        id: '17',
        name: 'Nike Dunk Low SB "Yuto"',
        price: 1500,
        image: '/products/product-17.jpg',
        size: 'US 9.5',
        status: 'sold-out'
    },
    {
        id: '18',
        name: 'Kobe 6 "Reverse Grinch"',
        price: 1500,
        image: '/products/product-18.jpg',
        size: 'US 10.5',
        status: 'in-stock'
    },
    {
        id: '19',
        name: 'Jordan 3 "White Cement"',
        price: 1500,
        image: '/products/product-19.jpg',
        size: 'US 10',
        status: 'in-stock'
    },
    {
        id: '20',
        name: 'Asics Gel-Kayano 14',
        price: 1500,
        image: '/products/product-20.jpg',
        size: 'US 9',
        status: 'in-stock'
    },
    {
        id: '21',
        name: 'Salomon XT-6',
        price: 1500,
        image: '/products/product-21.jpg',
        size: 'US 10',
        status: 'in-stock'
    }
];

export function getSortedProducts(): Product[] {
    return [...products].sort((a, b) => {
        // Prioritize specific IDs logic kept from user request (though simplified now to just status)
        // If we still want ID 1 and 3 on top within their status groups:
        if (a.id === '1') return -1;
        // if (a.id === '3') return -1; // Removed to let status sort handle it if needed, or keep specific logic

        if (a.status === b.status) return 0;
        return a.status === 'in-stock' ? -1 : 1;
    });
}

export function getProductById(id: string): Product | undefined {
    return products.find(product => product.id === id);
}
