import { useEffect, useMemo, useState } from "react";
import { db } from "../data/db";
import type { CartItem, Guitar } from "../types";


export const useCart = (() => {
    
    const initialCart = (() : CartItem [] =>{
        const localStorageCart = localStorage.getItem('cart');
        return localStorageCart ? JSON.parse(localStorageCart) : [];
    })

    const [data] = useState(db); //iterar sobre el state de data
    const [cart, setCart] = useState(initialCart);

    
    const MAX_ITEMS = 5;//variables globales: si se modifica alguna de estas variables, se modifican 
    const MIN_ITEMS = 1; //de manera global por cada funcion que lo este invocando.

    useEffect (() =>{ // se ejecuta cuando el componente esta listo
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])//corchetes -- Arreglo de dependencias

    
    //Primer pase: añadir al carrito mediante   el id de cada uno de ellos
    const addToCart = ((item : Guitar ) => {
        const itemExist = cart.findIndex((guitar) => guitar.id === item.id);
        if (itemExist >= 0){ // existe el carro
            if(cart[itemExist].quantity >= MAX_ITEMS) //boptones sincronizados, para que no superen una cantidad establecida
                return 
                    const updateCart = [...cart]; //hago una copia con el operador spread
                    updateCart[itemExist].quantity++; // realizo los cambios de postincremento
                    setCart(updateCart);//a lo ultimo, lo setteas

        }else{
            const newItem : CartItem = {...item, quantity : 1}
            
            setCart ([...cart, item]);
        }
    });

    //elimar items desde el id para limpiar el carrito
    const removeFromCart = ((id : Guitar['id']) => {
        setCart (prevCart => (prevCart.filter(guitar => guitar.id !== id)))
    });

    //reduciendo cantidades mediante el simbolo menos
    const reduceQuantities = ((id : Guitar['id']) => {
        const updateCart = cart.map(item =>{
            if (item.id === id && item.quantity > MIN_ITEMS){
                return{
                    ...item,
                    quantity: item.quantity - 1
                } //entre llaves porque regresa un objeto
            }
            return item; // y mantiene los demas items para que no afecten.
        });

        setCart(updateCart);
    });

    
    //incrementar el carrito mediante el simbolo de mas
    const increaseQuantity = ((id : Guitar['id']) => {
        const updateCart = cart.map(item => {
            if(item.id === id && item.quantity < MAX_ITEMS){
                return{
                    ...item,
                    quantity: item.quantity + 1
                }
            }
            return item;
        })

        setCart(updateCart)
    });


    const deleteItems = (() => {
        setCart([]);
    });

    //State derivado    
    const isEmpty = useMemo(() => cart.legth === 0, [cart]);
    const cartTotal = useMemo(() => cart.reduce((total, item ) => total + (item.quantity * item.price), 0), [cart]);

    


    return {

        data,
        cart,
        addToCart,
        removeFromCart,
        reduceQuantities,
        increaseQuantity,
        deleteItems,
        isEmpty,
        cartTotal
    }
});