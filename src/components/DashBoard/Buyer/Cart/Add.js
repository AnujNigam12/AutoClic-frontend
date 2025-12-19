'use client';

import { useState } from 'react';
import { RiDeleteBin5Fill } from "react-icons/ri";

const initialItems = [
    {
        id: 1,
        name: 'Premium All-Season Tires',
        part: 'TIRE-AS-2023',
        price: 175.00,
        image: '/assets/DashBoard/Product-List/9e9f0c8a8ff9c421b071a949b5254f756008feda.png',
        quantity: 1,
    },
    {
        id: 2,
        name: 'Premium All-Season Tires',
        part: 'BRK-DISC-PRO',
        price: 125.00,
        image: '/assets/DashBoard/Product-List/6be4f195339237bc4d3a9b66389db7d711505324.jpg',
        quantity: 2,
    },
    {
        id: 3,
        name: 'Premium All-Season Tires',
        part: 'ENG-FILTER-001',
        price: 100.00,
        image: '/assets/DashBoard/Product-List/49c202fce38517da1c4435dfe808fe8dc09ee590.jpg',
        quantity: 1,
    },
];

const Add = () => {
    const [items, setItems] = useState(initialItems);

    const handleQuantityChange = (id, increment) => {
        setItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity: Math.max(item.quantity + increment, 1),
                    }
                    : item
            )
        );
    };

    const handleRemoveItem = (id) => {
        setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    };

    const handleClearCart = () => {
        setItems([]);
    };

    return (
        <div className="max-w-5xl mx-auto my-10">
            <div className="space-y-4">
                {items.map((item) => (
                    <div
                        key={item.id}
                    >
                        <div
                            className='flex text-black items-center p-4 hover:bg-gray-50 transition duration-300'  style={{
    transform: item.id === 1 ? "scale(1.1)" : "scale(1)",
    boxShadow: item.id === 1 ? "4px 3px 4px 4px rgba(0,0,0,0.15)" : "none"
  }}
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-20 h-20 object-cover rounded-full"
                            />
                            <div className="ml-4 flex-1">
                                <h3 className="text-lg font-medium">{item.name}</h3>
                                <p className="text-sm text-gray-500">Part #: {item.part}</p>
                                <span className="text-lg font-semibold">${item.price.toFixed(2)}</span>
                                <div className="flex items-center space-x-2 mx-4 my-2">
                                    <button
                                        onClick={() => handleQuantityChange(item.id, -1)}
                                        className="px-3 border border-[#EB9000] text-[#EB9000] rounded-md text-lg"
                                    >
                                        -
                                    </button>
                                    <span className="text-lg">{item.quantity}</span>
                                    <button
                                        onClick={() => handleQuantityChange(item.id, 1)}
                                        className="px-3 border border-[#EB9000] text-[#EB9000] rounded-md text-lg"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center mt-20 space-x-4">
                                <span className="text-lg font-semibold">${item.price.toFixed(2)}</span>
                                <RiDeleteBin5Fill className='text-red-500 text-xl h-15 w-5' />
                            </div>
                            <button
                                onClick={() => handleRemoveItem(item.id)}
                                className="ml-4 text-red-500 hover:text-red-700"
                            >
                                <i className="fa fa-trash"></i>
                            </button>
                        </div>
                            <hr className="my-8 border border-[#EB9000]" />
                    </div>
                ))}
            </div>

            <div className="flex justify-end items-center mt-8">
                <button
                    onClick={handleClearCart}
                    className="flex gap-2 text-xl px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-600"
                >
                    <RiDeleteBin5Fill className='mt-1' />
                    Clear Cart
                </button>
            </div>
        </div>
    );
};

export default Add;
